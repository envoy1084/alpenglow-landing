import { DownloadButton } from "../components/DownloadButton.tsx"
import { release } from "../site/Release.ts"
import { Footer } from "./Footer.tsx"
import { FilmButton } from "./LaunchFilm.tsx"

const STEPS = [
  "Open the disk and drag Alpenglow to Applications.",
  "Open it. macOS says it cannot check the app. Choose Done.",
  "Go to System Settings, Privacy & Security. Scroll down and choose Open Anyway."
] as const

/** The last part: the game itself. It lies over the film of the night. */
export function Night() {
  return (
    <section id="download" data-section="night" aria-labelledby="download-title" className="relative">
      <div className="gutter flex min-h-svh flex-col items-center pt-[clamp(6rem,15svh,11rem)] pb-[45svh] text-center">
        <h2
          id="download-title"
          data-arrive
          className="max-w-[12ch] text-[clamp(3.25rem,1.4rem+7.6vw,9.5rem)] leading-[0.94] font-medium tracking-[-0.03em]"
        >
          Stay out a little longer
        </h2>
        <div data-arrive className="mt-8 flex flex-wrap justify-center gap-3 [--arrive:1]">
          <DownloadButton from="night" />
          <FilmButton from="night" />
        </div>
        <p data-arrive className="mt-5 text-lead [--arrive:2]">
          Free. Version {release.version}, {release.size}
        </p>
      </div>
      <div className="bg-linear-to-b from-transparent to-night to-[14rem]">
        <div className="gutter grid gap-x-16 gap-y-14 pt-[14rem] pb-24 lg:grid-cols-2">
          <div data-arrive>
            <h3 className="text-[clamp(1.6rem,1.2rem+1.4vw,2.5rem)] font-semibold">Your Mac needs</h3>
            <dl className="mt-6">
              {release.needs.map(({ label, value }) => (
                <div key={label} className="flex justify-between gap-6 border-t border-snow/20 py-4 text-lead">
                  <dt className="text-snow/75">{label}</dt>
                  <dd className="text-right font-semibold">{value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div data-arrive className="[--arrive:1]">
            <h3 className="text-[clamp(1.6rem,1.2rem+1.4vw,2.5rem)] font-semibold">The first time you open it</h3>
            <ol className="mt-6">
              {STEPS.map((step, index) => (
                <li key={step} className="flex gap-5 border-t border-snow/20 py-4 text-lead">
                  <span aria-hidden className="w-4 shrink-0 font-semibold text-glow tabular-nums">{index + 1}</span>
                  {step}
                </li>
              ))}
            </ol>
          </div>
        </div>
        <Footer from="footer" />
      </div>
    </section>
  )
}
