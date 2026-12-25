import { createFileRoute } from "@tanstack/react-router"
import { Sheet, SheetPart } from "../sections/Sheet.tsx"
import { pageHead } from "../site/PageHead.ts"
import { site } from "../site/Site.ts"

export const Route = createFileRoute("/privacy")({
  head: () =>
    pageHead({
      path: "/privacy",
      title: "Privacy | Alpenglow",
      description: "The game collects nothing. This site counts visits without cookies and without knowing who you are."
    }),
  component: Privacy
})

function Privacy() {
  return (
    <Sheet
      title="Privacy"
      lead="The game collects nothing. This site counts what people press, without cookies and without knowing who they are."
    >
      <SheetPart title="The game">
        <p>
          Alpenglow never connects to the internet. It has no accounts, no ads and no analytics. Your trips and settings
          stay in a folder on your Mac, and photos go to your Pictures.
        </p>
      </SheetPart>
      <SheetPart title="This site">
        <p>
          PostHog counts page views, loading times, errors and a short list of actions: which part of the page was seen,
          whether the film ran, which weather was chosen, whether Download was pressed. It runs without cookies and
          stores nothing on your device.
        </p>
        <p>
          PostHog receives your IP address and browser type with each event. It uses them to count visitors for one day
          and to estimate the country. If your browser sends Do Not Track or Global Privacy Control, nothing is sent at
          all.
        </p>
        <p>
          Vercel delivers the pages, and Cloudflare the films and the download. Both see the requests your browser makes
          for them.
        </p>
      </SheetPart>
      <SheetPart title="Questions">
        <p>
          Open an issue in the{" "}
          <a href={site.source} className="font-semibold underline underline-offset-4">game’s repository</a>.
        </p>
        <p>Last changed on 26 December 2026.</p>
      </SheetPart>
    </Sheet>
  )
}
