import { Link } from "@tanstack/react-router"
import { track } from "../analytics/Analytics.ts"
import type { Placement } from "../analytics/SiteEvent.ts"
import { site } from "../site/Site.ts"

const PAGES = [
  { to: "/press", text: "Press" },
  { to: "/credits", text: "Credits" },
  { to: "/privacy", text: "Privacy" }
] as const

const LINK = "py-2 font-semibold underline-offset-4 hover:underline"

export function Footer({ from }: { readonly from: Placement }) {
  return (
    <footer className="gutter flex flex-wrap items-baseline justify-between gap-x-10 gap-y-3 border-t border-current/15 py-8 text-base">
      <p>
        Made by{" "}
        <a
          href={site.author.url}
          onClick={() => track({ _tag: "link_followed", to: site.author.url, from })}
          className={LINK}
        >
          {site.author.name}
        </a>. Survey data © swisstopo.
      </p>
      <nav aria-label="More" className="flex flex-wrap gap-x-7">
        {PAGES.map(({ text, to }) => <Link key={to} to={to} className={LINK}>{text}</Link>)}
        <a
          href={site.source}
          onClick={() => track({ _tag: "link_followed", to: site.source, from })}
          className={LINK}
        >
          Source code
        </a>
      </nav>
    </footer>
  )
}
