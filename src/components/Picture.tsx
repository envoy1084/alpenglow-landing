import { UPRIGHT } from "../media/Clips.ts"
import { media } from "../site/Site.ts"

interface PictureProps {
  /** The name of the picture in `media/stills`. */
  readonly name: string
  readonly alt: string
  readonly sizes?: string
  /** Load at once: only for the first picture of a page. */
  readonly isFirst?: boolean
  /** There is an upright version, `name-tall`, next to `name-wide`. */
  readonly hasUpright?: boolean
  readonly className?: string
}

const WIDTHS = [960, 1600, 2560] as const
/** The films of the weather are recorded at 1920, so their stills end at 1600. */
const WEATHER_WIDTHS = [960, 1600] as const
const UPRIGHT_WIDTHS = [540, 1080] as const

const sources = (name: string, widths: ReadonlyArray<number>) =>
  widths.map((width) => `${media(`stills/${name}-${width}.avif`)} ${width}w`).join(", ")

/** A still from the game in the sizes screens need. */
export function Picture(
  { alt, className, hasUpright = false, isFirst = false, name, sizes = "100vw" }: PictureProps
) {
  const wide = hasUpright ? `${name}-wide` : name
  return (
    // The wrapper takes no part in the layout, so a picture can lie behind the content of a flex box.
    <picture className="contents [&>source]:hidden">
      {hasUpright && <source media={UPRIGHT} srcSet={sources(`${name}-tall`, UPRIGHT_WIDTHS)} sizes={sizes} />}
      <source
        type="image/avif"
        srcSet={sources(wide, name.startsWith("weather-") ? WEATHER_WIDTHS : WIDTHS)}
        sizes={sizes}
      />
      <img
        src={media(`stills/${wide}-1600.jpg`)}
        alt={alt}
        width={1600}
        height={900}
        className={className}
        loading={isFirst ? "eager" : "lazy"}
        fetchPriority={isFirst ? "high" : "auto"}
        decoding="async"
        draggable={false}
      />
    </picture>
  )
}
