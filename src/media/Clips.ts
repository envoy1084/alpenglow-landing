import { media, site } from "../site/Site.ts"

/** The films of the page. All of them are recorded in the game. */

/** One film in two forms: AV1 for browsers that read it, H.264 for the rest. */
export interface Film {
  readonly av1: string
  readonly h264: string
}

export interface Clip {
  /** The file name of the still that shows before the film, without its size and ending. */
  readonly still: string
  readonly wide: Film
  readonly tall?: Film
}

const film = (name: string): Film => ({
  av1: `${site.files}/films/${name}.av1.mp4`,
  h264: `${site.files}/films/${name}.h264.mp4`
})

const clip = (name: string): Clip => ({ still: name, wide: film(name) })

interface UprightClip extends Clip {
  readonly tall: Film
}

const upright = (name: string): UprightClip => ({ still: name, wide: film(`${name}-wide`), tall: film(`${name}-tall`) })

export const clips = {
  hero: upright("hero"),
  night: upright("night"),
  seat: clip("seat"),
  lena: clip("lena"),
  weather: {
    "mist": clip("weather-mist"),
    "sun": clip("weather-sun"),
    "rain": clip("weather-rain"),
    "autumn": clip("weather-autumn"),
    "last-light": clip("weather-last-light")
  }
} as const

export const launchFilm = { ...film("launch"), seconds: 63, poster: "gold" } as const

/** When a page is taller than it is wide, it gets the upright films. The styles use the same line. */
export const UPRIGHT = "(max-aspect-ratio: 4/5)"

const EVENING_FRAMES = 96

/** The pictures of the evening, from the last sun to the stars. */
export const eveningFrames = (form: "wide" | "tall"): ReadonlyArray<string> =>
  Array.from({ length: EVENING_FRAMES }, (_, index) => media(`evening/${form}-${String(index).padStart(3, "0")}.avif`))
