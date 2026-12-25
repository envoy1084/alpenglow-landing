import { useState } from "react"
import { track } from "../analytics/Analytics.ts"
import { Picture } from "../components/Picture.tsx"
import { type Place, places } from "../site/Places.ts"
import { media } from "../site/Site.ts"

const FIRST = places[1] ?? places[0]

/** The lake from above, as the survey measured it, and five places to look at. */
export function Lake() {
  const [chosen, setChosen] = useState<Place | undefined>(FIRST)

  const choose = (place: Place) => {
    if (place.id === chosen?.id) return
    setChosen(place)
    track({ _tag: "place_chosen", place: place.id })
  }

  return (
    <section
      id="lake"
      data-section="lake"
      data-tone="bright"
      aria-labelledby="lake-title"
      className="overflow-hidden bg-mist pt-[clamp(6rem,14vw,12rem)] pb-[clamp(6rem,12vw,11rem)] text-ink"
    >
      <div className="gutter grid gap-x-12 gap-y-6 lg:grid-cols-[1.25fr_1fr] lg:items-end">
        <h2 id="lake-title" data-arrive className="max-w-[13ch] text-title font-medium">
          The mountains stand where they stand
        </h2>
        <p data-arrive className="max-w-[42ch] text-lead [--arrive:1]">
          This is Lake Brienz in the Bernese Oberland. Its peaks, lake bed, woods and houses come from the Swiss survey.
          One metre there is one metre here.
        </p>
      </div>

      <div className="relative mt-[clamp(1.5rem,4vw,4rem)] max-sm:overflow-x-auto max-sm:pb-2 strip">
        <div className="relative w-full max-sm:w-[190vw]">
          <img
            src={media("lake-chart.svg")}
            alt="A contour chart of Lake Brienz and the mountains around it"
            width={1600}
            height={820}
            loading="lazy"
            className="block w-full"
          />
          {/* A shortcut for pointers. The list under the chart holds the same places for the keyboard and screen readers. */}
          <ul aria-hidden>
            {places.map((place) => (
              <li
                key={place.id}
                className="absolute"
                style={{ left: `${place.at[0] * 100}%`, top: `${place.at[1] * 100}%` }}
              >
                <button
                  type="button"
                  tabIndex={-1}
                  onClick={() => choose(place)}
                  className="absolute grid size-11 -translate-1/2 place-items-center rounded-full"
                >
                  <span
                    className={`relative block rounded-full text-ember transition-[width,height,background-color] duration-500 ease-water ${
                      place.id === chosen?.id ? "ripple size-4.5 bg-ember" : "size-3 bg-ink"
                    }`}
                  />
                  {place.id === chosen?.id && (
                    <span className="settle absolute bottom-full rounded-full bg-ink px-3.5 py-1 text-base font-semibold whitespace-nowrap text-snow">
                      {place.name}
                    </span>
                  )}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="gutter relative mt-6 lg:-mt-[11vw]">
        <ul className="strip -mx-3 flex gap-1 overflow-x-auto">
          {places.map((place) => (
            <li key={place.id}>
              <button
                type="button"
                aria-pressed={place.id === chosen?.id}
                onClick={() => choose(place)}
                className={`rounded-full px-4 py-2.5 text-lead font-semibold whitespace-nowrap transition-colors duration-300 ${
                  place.id === chosen?.id ? "bg-ink text-snow" : "hover:bg-ink/8"
                }`}
              >
                {place.name}
              </button>
            </li>
          ))}
        </ul>
        {chosen !== undefined && (
          <div className="mt-8 grid gap-x-12 gap-y-7 lg:grid-cols-[1.9fr_1fr] lg:items-end">
            <div className="relative aspect-video overflow-hidden rounded-[clamp(0.75rem,1.4vw,1.5rem)] bg-lake">
              <div key={chosen.id} className="unveil absolute inset-0">
                <Picture
                  name={chosen.picture}
                  alt={chosen.alt}
                  sizes="(min-width: 64rem) 62vw, 92vw"
                  className="size-full object-cover"
                />
              </div>
            </div>
            <div key={chosen.id} aria-live="polite" className="settle max-w-[34ch]">
              <p className="text-lead">{chosen.about}</p>
              <blockquote className="mt-6 text-[clamp(1.6rem,1.2rem+1.5vw,2.5rem)] leading-[1.15] font-medium text-balance">
                “{chosen.lena}”
              </blockquote>
              <p className="mt-4 font-semibold">Lena</p>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
