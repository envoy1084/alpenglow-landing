import { createFileRoute } from "@tanstack/react-router"
import { Boathouse } from "../sections/Boathouse.tsx"
import { Ease } from "../sections/Ease.tsx"
import { Evening } from "../sections/Evening.tsx"
import { Header } from "../sections/Header.tsx"
import { Lake } from "../sections/Lake.tsx"
import { LaunchFilm } from "../sections/LaunchFilm.tsx"
import { Lena } from "../sections/Lena.tsx"
import { Opening } from "../sections/Opening.tsx"
import { Paddle } from "../sections/Paddle.tsx"
import { QuestionList } from "../sections/QuestionList.tsx"
import { WeatherView } from "../sections/WeatherView.tsx"
import { Word } from "../sections/Word.tsx"
import { pageHead } from "../site/PageHead.ts"
import { site } from "../site/Site.ts"
import { structuredData } from "../site/StructuredData.ts"
import { useArrivals } from "../site/useArrivals.ts"

export const Route = createFileRoute("/")({
  head: () => {
    const { links, meta } = pageHead({ path: "/", title: site.title, description: site.description })
    return {
      meta,
      links: [
        ...links,
        { rel: "preconnect", href: new URL(site.files).origin },
        {
          rel: "preload",
          as: "image",
          type: "image/avif",
          media: "(min-aspect-ratio: 4/5)",
          imageSrcSet:
            "/media/stills/hero-wide-960.avif 960w, /media/stills/hero-wide-1600.avif 1600w, /media/stills/hero-wide-2560.avif 2560w",
          imageSizes: "100vw",
          fetchPriority: "high"
        }
      ],
      scripts: [{ type: "application/ld+json", children: JSON.stringify(structuredData) }]
    }
  },
  component: Home
})

function Home() {
  useArrivals()
  return (
    <>
      <a href="#download" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50">
        Skip to the download
      </a>
      <Header />
      <main>
        <Opening />
        <Word />
        <LaunchFilm />
        <Paddle />
        <Lake />
        <WeatherView />
        <Lena />
        <Boathouse />
        <Ease />
        <QuestionList />
        <Evening />
      </main>
    </>
  )
}
