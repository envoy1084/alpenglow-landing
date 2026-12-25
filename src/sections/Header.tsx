import { useRef } from "react"
import { DownloadButton } from "../components/DownloadButton.tsx"
import { SoundSwitch } from "../components/SoundSwitch.tsx"
import { clockText, hours } from "../site/DayClock.ts"
import { useDay } from "../site/useDay.ts"

const LINKS = [
  { to: "#film", text: "Film" },
  { to: "#lake", text: "The lake" },
  { to: "#weather", text: "Weather" },
  { to: "#questions", text: "Questions" }
] as const

/** Stays above the page. Its clock tells how far into the day the visitor has scrolled. */
export function Header() {
  const clock = useRef<HTMLSpanElement>(null)
  const { isBright, section } = useDay(clock)

  return (
    <header
      className={`gutter fixed inset-x-0 top-0 z-40 grid h-18 grid-cols-[1fr_auto_1fr] items-center transition-colors duration-500 ${
        isBright ? "text-ink" : "text-snow"
      }`}
    >
      <div
        aria-hidden
        className={`absolute inset-x-0 top-0 -bottom-5 -z-10 [mask-image:linear-gradient(to_bottom,black_40%,transparent)] backdrop-blur-lg transition-opacity duration-500 ${
          section === "opening" ? "opacity-0" : "opacity-100"
        }`}
      />
      <a href="#top" className="flex items-baseline gap-3 justify-self-start text-xl font-bold">
        Alpenglow
        <span ref={clock} aria-hidden className="text-base font-semibold tabular-nums opacity-75 max-sm:hidden">
          {clockText(hours.opening)}
        </span>
      </a>
      <nav aria-label="Page" className="flex gap-7 text-base font-semibold max-lg:hidden">
        {LINKS.map(({ text, to }) => (
          <a key={to} href={to} className="py-2 transition-opacity duration-200 hover:opacity-70">{text}</a>
        ))}
      </nav>
      <div className="col-start-3 flex items-center gap-2 justify-self-end">
        <SoundSwitch section={section} />
        <DownloadButton from="header" size="small" />
      </div>
    </header>
  )
}
