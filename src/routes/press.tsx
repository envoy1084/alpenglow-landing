import { createFileRoute } from "@tanstack/react-router"
import { track } from "../analytics/Analytics.ts"
import { Picture } from "../components/Picture.tsx"
import { launchFilm } from "../media/Clips.ts"
import { Sheet, SheetPart } from "../sections/Sheet.tsx"
import { pageHead } from "../site/PageHead.ts"
import { release } from "../site/Release.ts"
import { site } from "../site/Site.ts"

export const Route = createFileRoute("/press")({
  head: () =>
    pageHead({
      path: "/press",
      title: "Press | Alpenglow",
      description: "Facts, pictures and the film of Alpenglow, a free kayaking game for the Mac on Lake Brienz."
    }),
  component: Press
})

const FACTS = [
  ["Name", site.name],
  ["What it is", "A kayaking game on Lake Brienz in Switzerland"],
  ["Platform", "Mac with Apple silicon, macOS 15 or later"],
  ["Price", "Free, not for sale"],
  ["Version", `${release.version}, December 2026`],
  ["Made by", site.author.name],
  ["Engine", "Its own, written in Swift and Metal"],
  ["Data", "Terrain, lake bed, woods and buildings from swisstopo"]
] as const

const PICTURES = [
  { name: "hero-wide", alt: "The kayak on a warm afternoon below the cliffs of Iseltwald" },
  { name: "gold", alt: "The kayak faces the sunrise between two ridges" },
  { name: "place-iseltwald", alt: "The kayak passes the steamer at Iseltwald" },
  { name: "lena", alt: "Lena in her yellow kayak" },
  { name: "weather-rain", alt: "The kayak in the rain" },
  { name: "night-wide", alt: "The kayak under the stars, with village lights on the shore" }
] as const

const follow = (to: string) => () => track({ _tag: "link_followed", to, from: "press" })

function Press() {
  return (
    <Sheet
      title="Press"
      lead="You may use everything on this page in articles, videos and streams. Please name the game, and write “Survey data © swisstopo” with pictures of the landscape."
    >
      <SheetPart title="Facts">
        <dl>
          {FACTS.map(([label, value]) => (
            <div key={label} className="grid grid-cols-[8rem_1fr] gap-4 border-b border-ink/15 py-2.5 first:pt-0">
              <dt className="text-ink/75">{label}</dt>
              <dd className="font-semibold">{value}</dd>
            </div>
          ))}
        </dl>
      </SheetPart>
      <SheetPart title="In short">
        <p>
          Alpenglow is a quiet kayaking game on Lake Brienz in the Swiss Alps. You paddle a sea kayak from first light
          to the stars, with Lena, who knows the lake and its stories, or alone. The mountains, the lake bed, the woods
          and the houses stand where the Swiss survey measured them, and the water moves with every stroke.
        </p>
      </SheetPart>
      <SheetPart title="The film">
        <p>
          <a
            href={launchFilm.h264}
            download="Alpenglow-film.mp4"
            onClick={follow(launchFilm.h264)}
            className="font-semibold underline underline-offset-4"
          >
            Download the film
          </a>, one minute, 1920 × 1080. The music was written for it.
        </p>
      </SheetPart>
      <section aria-labelledby="pictures" className="border-t border-ink/20 pt-6">
        <h2 id="pictures" className="text-[clamp(1.4rem,1.2rem+0.9vw,2rem)] leading-tight font-semibold">Pictures</h2>
        <ul className="mt-6 grid gap-[clamp(0.75rem,1.5vw,1.5rem)] sm:grid-cols-2">
          {PICTURES.map(({ alt, name }) => {
            const file = `/media/stills/${name}-1600.jpg`
            return (
              <li key={name}>
                <a href={file} download={`Alpenglow-${name}.jpg`} onClick={follow(file)} className="group block">
                  <Picture
                    name={name}
                    alt={alt}
                    sizes="(min-width: 40rem) 46vw, 92vw"
                    className="aspect-video w-full rounded-xl object-cover"
                  />
                  <span className="mt-2 block font-semibold underline-offset-4 group-hover:underline">{alt}</span>
                </a>
              </li>
            )
          })}
        </ul>
      </section>
    </Sheet>
  )
}
