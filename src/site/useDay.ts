import { type RefObject, useEffect, useState } from "react"
import { track } from "../analytics/Analytics.ts"
import type { Section } from "../analytics/SiteEvent.ts"
import { setAir } from "../sound/LakeSound.ts"
import { clockText, hourAt, type HourMark, hours } from "./DayClock.ts"

interface Day {
  readonly section: Section
  /** The part under the header is bright, so the header needs dark ink. */
  readonly isBright: boolean
}

const sectionsOnPage = (): Array<HTMLElement> => [...document.querySelectorAll<HTMLElement>("[data-section]")]

const isSection = (name: string | undefined): name is Section => name !== undefined && name in hours

/**
 * Follows the scroll through the day: writes the hour into `clock`, says which part is under the header and which is in
 * the middle of the screen, and reports each part once.
 */
export const useDay = (clock: RefObject<HTMLElement | null>): Day => {
  const [day, setDay] = useState<Day>({ section: "opening", isBright: false })

  useEffect(() => {
    const seen = new Set<Section>()
    let marks: Array<HourMark & { readonly section: Section; readonly bottom: number; readonly isBright: boolean }> = []
    let request = 0
    let shown = ""

    const measure = () => {
      marks = sectionsOnPage().flatMap((element) => {
        const section = element.dataset["section"]
        if (!isSection(section)) return []
        const { bottom, top } = element.getBoundingClientRect()
        return [{
          section,
          hour: hours[section],
          top: top + scrollY,
          bottom: bottom + scrollY,
          isBright: element.dataset["tone"] === "bright"
        }]
      })
      follow()
    }

    const follow = () => {
      request = 0
      const text = clockText(hourAt(marks, scrollY))
      if (text !== shown && clock.current !== null) {
        clock.current.textContent = text
        shown = text
      }
      const middle = marks.findLast((mark) => mark.top <= scrollY + innerHeight * 0.55)
      const under = marks.findLast((mark) => mark.top <= scrollY + 36)
      if (middle === undefined) return
      const next: Day = { section: middle.section, isBright: under?.isBright ?? false }
      setDay((last) => last.section === next.section && last.isBright === next.isBright ? last : next)
      if (!seen.has(middle.section)) {
        seen.add(middle.section)
        track({ _tag: "section_viewed", section: middle.section, position: marks.indexOf(middle) })
      }
    }

    const onScroll = () => {
      if (request === 0) request = requestAnimationFrame(follow)
    }

    measure()
    const observer = new ResizeObserver(measure)
    observer.observe(document.body)
    addEventListener("scroll", onScroll, { passive: true })
    return () => {
      observer.disconnect()
      removeEventListener("scroll", onScroll)
      cancelAnimationFrame(request)
    }
  }, [clock])

  useEffect(() => {
    if (day.section === "evening" || day.section === "night") setAir("night")
    // The weather part sets its own air.
    else if (day.section !== "weather") setAir("day")
  }, [day.section])

  return day
}
