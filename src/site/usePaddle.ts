import { type RefObject, useCallback, useEffect, useRef, useState } from "react"
import { track } from "../analytics/Analytics.ts"
import { strokesBetween } from "../media/SeatStrokes.ts"
import { startFilm } from "../media/startFilm.ts"
import { setPaddle } from "../sound/LakeSound.ts"

interface Paddle {
  readonly strokes: number
  readonly isPaddling: boolean
  readonly press: () => void
  readonly release: () => void
}

const REPORT_AT = 10
/** Browsers do not play slower than this. */
const SLOWEST = 0.1

/**
 * Runs a film of paddling while W or a pointer is held. The boat needs a moment to get going and glides on for a while
 * after the last stroke.
 */
export const usePaddle = (video: RefObject<HTMLVideoElement | null>, isInView: boolean): Paddle => {
  const [strokes, setStrokes] = useState(0)
  const [isPaddling, setIsPaddling] = useState(false)
  const held = useRef(false)
  const count = useRef(0)
  const isReported = useRef(false)
  const device = useRef<"key" | "pointer">("pointer")

  const press = useCallback(() => {
    held.current = true
    setIsPaddling(true)
  }, [])

  const release = useCallback(() => {
    held.current = false
    setIsPaddling(false)
  }, [])

  const report = useCallback(() => {
    if (isReported.current || count.current === 0) return
    isReported.current = true
    track({ _tag: "paddled", strokes: count.current, with: device.current })
  }, [])

  useEffect(() => {
    if (!isInView) return
    const film = video.current
    if (film === null) return
    let [pace, last, then, request] = [0, film.currentTime, performance.now(), 0]

    const step = (now: number) => {
      const seconds = Math.min(0.1, (now - then) / 1000)
      then = now
      pace += ((held.current ? 1 : 0) - pace) * (1 - Math.exp(-seconds / (held.current ? 0.35 : 0.9)))
      if (held.current || pace > SLOWEST) {
        film.playbackRate = Math.max(SLOWEST, Math.min(1, pace))
        if (film.paused) void startFilm(film)
      } else if (!film.paused) film.pause()

      const made = strokesBetween(last, film.currentTime)
      last = film.currentTime
      if (made > 0 && held.current) {
        count.current += made
        setStrokes(count.current)
        if (count.current >= REPORT_AT) report()
      }
      setPaddle(pace)
      request = requestAnimationFrame(step)
    }
    request = requestAnimationFrame(step)

    const isPaddleKey = (event: KeyboardEvent) =>
      event.code === "KeyW" && !event.metaKey && !event.ctrlKey && !event.altKey
    const down = (event: KeyboardEvent) => {
      if (!isPaddleKey(event) || event.repeat) return
      device.current = "key"
      press()
    }
    const up = (event: KeyboardEvent) => {
      if (event.code === "KeyW") release()
    }
    addEventListener("keydown", down)
    addEventListener("keyup", up)
    addEventListener("blur", release)
    return () => {
      cancelAnimationFrame(request)
      removeEventListener("keydown", down)
      removeEventListener("keyup", up)
      removeEventListener("blur", release)
      release()
      film.pause()
      setPaddle(0)
      report()
    }
  }, [isInView, press, release, report, video])

  return { strokes, isPaddling, press, release }
}
