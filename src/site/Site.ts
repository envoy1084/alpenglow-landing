/** What the site says about itself: one address, one name, one description, used by every page and by the build. */

export const site = {
  url: "https://alpenglow.envoy1084.xyz",
  name: "Alpenglow",
  title: "Alpenglow: a kayaking game for the Mac, on a real Swiss lake",
  description:
    "Paddle a sea kayak across Lake Brienz, from first light to the stars. A quiet, free game for the Mac, built from Swiss survey data.",
  locale: "en_GB",
  /** The bucket with everything that is not text or code: the game, its films, pictures and sounds. */
  files: "https://cdn.envoy1084.xyz/alpenglow",
  source: "https://github.com/envoy1084/alpenglow",
  author: { name: "Vedant Chainani", url: "https://envoy1084.xyz" }
} as const

/** The address of a picture or sound in the bucket. */
export const media = (path: string): string => `${site.files}/media/${path}`

/** The full address of a path on this site, as canonical links and structured data need it. */
export const absolute = (path: string): string => new URL(path, site.url).href
