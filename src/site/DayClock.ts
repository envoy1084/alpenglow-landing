/**
 * The page is one day on the lake. Each part of it has an hour, and the clock in the header runs from one to the next. It
 * opens on a warm afternoon. The first scroll winds the day back to the morning, and from there it goes on to the night.
 */
import type { Section } from "../analytics/SiteEvent.ts"

export const hours: Readonly<Record<Section, number>> = {
  opening: 19.5,
  word: 5.9,
  film: 6.6,
  paddle: 9.2,
  lake: 11.5,
  weather: 14.0,
  lena: 16.6,
  boathouse: 17.9,
  ease: 18.6,
  questions: 19.2,
  evening: 19.7,
  night: 23.3
}

/** Hours as a clock shows them: 5.3 is 05:18. */
export const clockText = (hour: number): string => {
  const minutes = Math.round(hour * 60) % (24 * 60)
  return `${String(Math.floor(minutes / 60)).padStart(2, "0")}:${String(minutes % 60).padStart(2, "0")}`
}

/** A place on the page and the hour it stands for. */
export interface HourMark {
  readonly top: number
  readonly hour: number
}

/** The hour at a scroll position, between the marks around it. Marks run from the top of the page down. */
export const hourAt = (marks: ReadonlyArray<HourMark>, position: number): number => {
  const next = marks.findIndex((mark) => mark.top > position)
  const last = marks[marks.length - 1]
  if (last === undefined) return hours.opening
  if (next === -1) return last.hour
  const [from, to] = [marks[next - 1], marks[next]]
  if (from === undefined || to === undefined) return marks[0]?.hour ?? hours.opening
  return from.hour + (to.hour - from.hour) * (position - from.top) / (to.top - from.top)
}
