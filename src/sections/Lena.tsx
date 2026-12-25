import { Loop } from "../components/Loop.tsx"
import { clips } from "../media/Clips.ts"

/** The person who shows the lake. She was here first, and she talks. */
export function Lena() {
  return (
    <section data-section="lena" aria-labelledby="lena-title" className="relative bg-deep">
      <Loop
        clip={clips.lena}
        alt="Lena paddles her yellow kayak beside you in the late afternoon"
        className="relative flex min-h-svh flex-col justify-end"
        filmClassName="upright:h-[72svh] upright:object-[64%_50%]"
      >
        <div className="absolute inset-0 bg-linear-to-t from-night/85 via-night/15 to-transparent upright:bottom-auto upright:h-[calc(72svh+1px)] upright:from-deep upright:from-5% upright:via-transparent upright:via-55%" />
        <div className="absolute inset-x-0 top-0 h-40 bg-linear-to-b from-night/60 to-transparent" />
        <div className="gutter relative grid gap-x-16 gap-y-8 pt-[45svh] upright:pt-[60svh] pb-[clamp(2.5rem,8vh,6rem)] lg:grid-cols-[1.7fr_1fr] lg:items-end">
          <blockquote
            id="lena-title"
            data-arrive
            className="max-w-[19ch] text-[clamp(2.25rem,1.2rem+3.8vw,5.25rem)] leading-[1.04] font-medium tracking-[-0.02em] text-balance"
          >
            “Can I ask you something? When did you last do nothing for an hour?”
          </blockquote>
          <p data-arrive className="max-w-[40ch] text-lead [--arrive:1]">
            Lena grew up here. Follow her yellow boat for a day and she tells you about the lake: the girl who rowed
            tourists across it, the waterfall that stopped, the one fisherman who is left. Or send her home and go
            alone.
          </p>
        </div>
      </Loop>
    </section>
  )
}
