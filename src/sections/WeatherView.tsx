import { useEffect, useRef, useState } from "react"
import { track } from "../analytics/Analytics.ts"
import type { Weather } from "../analytics/SiteEvent.ts"
import { Film } from "../components/Film.tsx"
import { Picture } from "../components/Picture.tsx"
import { clips } from "../media/Clips.ts"
import { useInView } from "../site/useInView.ts"
import { usePrefersStill } from "../site/usePrefersStill.ts"
import { setAir } from "../sound/LakeSound.ts"

interface Sky {
  readonly id: Weather
  readonly name: string
  readonly about: string
  readonly alt: string
}

const SKIES: ReadonlyArray<Sky> = [
  {
    id: "mist",
    name: "Mist",
    about: "Early, before the wind. The village floats.",
    alt: "The kayak in morning mist"
  },
  {
    id: "sun",
    name: "Sun",
    about: "July at three. The lake is at its greenest.",
    alt: "The kayak on turquoise water in the afternoon sun"
  },
  {
    id: "rain",
    name: "Rain",
    about: "Every drop leaves its ring. You have the lake to yourself.",
    alt: "The kayak in the rain"
  },
  {
    id: "autumn",
    name: "October",
    about: "The trees go mad for two weeks, and hardly anyone is here to see it.",
    alt: "The kayak in front of autumn woods"
  },
  {
    id: "last-light",
    name: "Last light",
    about: "A few minutes, on a clear evening. This is the one in the name.",
    alt: "The kayak in the last light of the day"
  }
]

const FIRST: Weather = "sun"

/** One stroke under five skies. A new sky takes over in the middle of the stroke, so only the weather changes. */
export function WeatherView() {
  const section = useRef<HTMLElement>(null)
  const films = useRef(new Map<Weather, HTMLVideoElement>())
  const [chosen, setChosen] = useState<Weather>(FIRST)
  const [opened, setOpened] = useState<ReadonlyArray<Weather>>([FIRST])
  const [leaving, setLeaving] = useState<Weather>()
  const isInView = useInView(section)
  const isNear = useInView(section, "70% 0px")
  const isStill = usePrefersStill()

  useEffect(() => {
    if (isInView) setAir(chosen === "rain" ? "rain" : "day")
  }, [chosen, isInView])

  /** Puts a film where the one before it is, so that the stroke goes on. */
  const follow = (film: HTMLVideoElement | undefined, before: Weather | undefined) => {
    const last = before === undefined ? undefined : films.current.get(before)
    if (film !== undefined && last !== undefined) film.currentTime = last.currentTime % (film.duration || Infinity)
  }

  const choose = (weather: Weather) => {
    if (weather === chosen) return
    follow(films.current.get(weather), chosen)
    setLeaving(chosen)
    setChosen(weather)
    setOpened((all) => all.includes(weather) ? all : [...all, weather])
    track({ _tag: "weather_chosen", weather })
  }

  return (
    <section
      id="weather"
      ref={section}
      data-section="weather"
      aria-labelledby="weather-title"
      className="relative flex min-h-svh flex-col justify-between overflow-hidden bg-deep"
    >
      {SKIES.map(({ alt, id }) => (
        <div
          key={id}
          aria-hidden={id !== chosen}
          onTransitionEnd={() => {
            if (id === chosen) setLeaving(undefined)
          }}
          className={`absolute inset-0 transition-opacity duration-[1.2s] ease-drift ${
            id === chosen ? "z-1 opacity-100" : "opacity-0"
          }`}
        >
          <Picture
            name={clips.weather[id].still}
            alt={alt}
            className="absolute inset-0 size-full object-cover upright:object-[24%_50%]"
          />
          {!isStill && isNear && opened.includes(id) && (
            <Film
              ref={(film) => {
                if (film === null) films.current.delete(id)
                else films.current.set(id, film)
              }}
              film={clips.weather[id].wide}
              loop
              preload="auto"
              isPlaying={isInView && (id === chosen || id === leaving)}
              onLoadedMetadata={(event) => follow(event.currentTarget, leaving)}
              className="absolute inset-0 size-full object-cover upright:object-[24%_50%]"
            />
          )}
        </div>
      ))}
      <div className="absolute inset-x-0 top-0 z-2 h-1/2 bg-linear-to-b from-night/55 to-transparent" />
      <div className="absolute inset-x-0 bottom-0 z-2 h-1/2 bg-linear-to-t from-night/75 to-transparent" />

      <h2
        id="weather-title"
        data-arrive
        className="gutter relative z-3 pt-[clamp(6rem,15vh,10rem)] text-title font-medium"
      >
        The same stroke,<br />another sky
      </h2>

      <div className="gutter relative z-3 flex flex-wrap items-end justify-between gap-x-12 gap-y-3 pb-[clamp(2rem,5vh,3.5rem)]">
        <fieldset className="flex flex-wrap gap-x-[clamp(1.1rem,2.6vw,2.6rem)]">
          <legend className="sr-only">Weather</legend>
          {SKIES.map(({ id, name }) => (
            <button
              key={id}
              type="button"
              aria-pressed={id === chosen}
              onClick={() => choose(id)}
              className={`py-2 text-[clamp(1.6rem,1rem+2.2vw,3.25rem)] leading-tight font-medium transition-opacity duration-500 ${
                id === chosen ? "opacity-100" : "opacity-60 hover:opacity-90"
              }`}
            >
              {name}
            </button>
          ))}
        </fieldset>
        <p aria-live="polite" className="max-w-[27ch] pb-3 text-lead max-lg:pb-0">
          {SKIES.find(({ id }) => id === chosen)?.about}
        </p>
      </div>
    </section>
  )
}
