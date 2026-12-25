/**
 * Every event the site can send, with its properties. This catalogue is the only list: `track` takes nothing else, and
 * the tests check each event's shape.
 *
 * Browser code imports the types only, so Schema never reaches a visitor.
 *
 * @since 0.0.0
 */
import * as Schema from "effect/Schema"

/**
 * Where on the page a button or link stands.
 *
 * @stability unstable
 * @category schemas
 * @since 0.0.0
 */
export const Placement = Schema.Literals(["header", "opening", "film", "night", "footer", "press", "missing"])

/**
 * @stability unstable
 * @category models
 * @since 0.0.0
 */
export type Placement = typeof Placement.Type

/**
 * What a visitor's device runs, as far as a browser says.
 *
 * @stability unstable
 * @category schemas
 * @since 0.0.0
 */
export const System = Schema.Literals(["mac", "windows", "linux", "phone", "other"])

/**
 * @stability unstable
 * @category models
 * @since 0.0.0
 */
export type System = typeof System.Type

/**
 * The parts of the home page, in the order they appear.
 *
 * @stability unstable
 * @category schemas
 * @since 0.0.0
 */
export const Section = Schema.Literals([
  "opening",
  "word",
  "film",
  "paddle",
  "lake",
  "weather",
  "lena",
  "boathouse",
  "ease",
  "questions",
  "evening",
  "night"
])

/**
 * @stability unstable
 * @category models
 * @since 0.0.0
 */
export type Section = typeof Section.Type

/**
 * @stability unstable
 * @category schemas
 * @since 0.0.0
 */
export const Weather = Schema.Literals(["mist", "sun", "rain", "autumn", "last-light"])

/**
 * @stability unstable
 * @category models
 * @since 0.0.0
 */
export type Weather = typeof Weather.Type

const Count = Schema.Int.check(Schema.isGreaterThanOrEqualTo(0))

/**
 * One event. The tag is the name PostHog shows, the other fields are its properties.
 *
 * @stability unstable
 * @category schemas
 * @since 0.0.0
 */
export const SiteEvent = Schema.Union([
  /** Someone pressed Download. `is_online` tells a real download from a press before the file is up. */
  Schema.TaggedStruct("download_pressed", {
    from: Placement,
    system: System,
    version: Schema.String,
    is_online: Schema.Boolean
  }),
  /** Someone without a Mac at hand sent themselves the link. */
  Schema.TaggedStruct("link_shared", { from: Placement, system: System, via: Schema.Literals(["share", "copy"]) }),
  Schema.TaggedStruct("section_viewed", { section: Section, position: Count }),
  Schema.TaggedStruct("film_opened", { from: Placement }),
  Schema.TaggedStruct("film_progressed", { percent: Schema.Literals([25, 50, 75, 100]) }),
  Schema.TaggedStruct("film_closed", { seconds: Count }),
  /** Sent once, when someone leaves the paddle or has taken ten strokes. */
  Schema.TaggedStruct("paddled", { strokes: Count, with: Schema.Literals(["key", "pointer"]) }),
  Schema.TaggedStruct("place_chosen", { place: Schema.String }),
  Schema.TaggedStruct("weather_chosen", { weather: Weather }),
  Schema.TaggedStruct("sound_switched", { is_on: Schema.Boolean, section: Section }),
  Schema.TaggedStruct("question_opened", { question: Schema.String }),
  Schema.TaggedStruct("link_followed", { to: Schema.String, from: Placement })
])

/**
 * @stability unstable
 * @category models
 * @since 0.0.0
 */
export type SiteEvent = typeof SiteEvent.Type
