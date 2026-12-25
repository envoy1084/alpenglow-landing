import { type KeyboardEvent, type PointerEvent, useRef } from "react"
import { Film } from "../components/Film.tsx"
import { Picture } from "../components/Picture.tsx"
import { clips } from "../media/Clips.ts"
import { useInView } from "../site/useInView.ts"
import { usePaddle } from "../site/usePaddle.ts"

const ENOUGH = 10

const praise = (strokes: number): string => {
  if (strokes === 0) return ""
  if (strokes < ENOUGH) return strokes === 1 ? "One stroke" : `${strokes} strokes`
  return `${strokes} strokes. That’s really all it is.`
}

/** The seat of the kayak. The visitor holds W, or a finger, and paddles. */
export function Paddle() {
  const section = useRef<HTMLElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const isInView = useInView(section, "-25% 0px")
  const isNear = useInView(section, "80% 0px")
  const { isPaddling, press, release, strokes } = usePaddle(video, isInView)

  const hold = (event: PointerEvent<HTMLButtonElement>) => {
    if (event.pointerType === "mouse" && event.button !== 0) return
    event.currentTarget.setPointerCapture(event.pointerId)
    press()
  }
  const holdKey = (event: KeyboardEvent) => {
    if (event.key !== " " && event.key !== "Enter") return
    event.preventDefault()
    if (!event.repeat) press()
  }

  return (
    <section
      ref={section}
      data-section="paddle"
      aria-labelledby="paddle-title"
      className="relative flex min-h-svh flex-col justify-between overflow-hidden bg-deep"
    >
      <Picture
        name={clips.seat.still}
        alt="The red bow of a kayak seen from the seat, with Iseltwald ahead"
        className="absolute inset-0 size-full object-cover"
      />
      {isNear && (
        <Film
          ref={video}
          film={clips.seat.wide}
          preload="auto"
          loop
          className="absolute inset-0 size-full object-cover"
        />
      )}
      <div className="absolute inset-x-0 top-0 h-1/2 bg-linear-to-b from-night/60 to-transparent upright:from-night/80 upright:via-night/45" />
      <div className="absolute inset-x-0 bottom-0 h-1/3 bg-linear-to-t from-night/60 to-transparent" />

      <div className="gutter relative pt-[clamp(6rem,15vh,10rem)]">
        <h2 id="paddle-title" data-arrive className="max-w-[12ch] text-title font-medium">Every stroke moves water</h2>
        <p data-arrive className="mt-6 max-w-[34ch] text-lead [--arrive:1]">
          The hull floats, leans and drifts in the wind. Pull harder and it runs further. Pull on one side and it turns.
        </p>
      </div>

      <div className="gutter relative flex flex-wrap items-center gap-x-6 gap-y-3 pb-[clamp(2.5rem,7vh,5rem)]">
        <button
          type="button"
          onPointerDown={hold}
          // Safari takes the focus away from a button that is clicked, and losing it lets the paddle go.
          onMouseDown={(event) => event.preventDefault()}
          onPointerUp={release}
          onPointerCancel={release}
          onLostPointerCapture={release}
          onKeyDown={holdKey}
          onKeyUp={release}
          onBlur={release}
          onContextMenu={(event) => event.preventDefault()}
          className={`flex h-18 touch-none items-center gap-4 rounded-full pr-8 pl-3 text-xl font-bold select-none transition-[background-color,color,scale] duration-300 ${
            isPaddling ? "scale-[0.97] bg-glow text-night" : "bg-snow text-night"
          }`}
        >
          <kbd
            className={`grid size-12 place-items-center rounded-full font-sans text-2xl transition-colors duration-300 ${
              isPaddling ? "bg-night text-glow" : "bg-night text-snow"
            }`}
          >
            <span className="pointer-coarse:hidden">W</span>
            <svg viewBox="0 0 24 24" aria-hidden className="hidden size-6 pointer-coarse:block">
              <path
                d="M4 20 20 4M2.5 21.5c-.8-2.6.4-5.3 2.6-6.4l3.8 3.8c-1.100 2.200-3.800 3.400-6.400 2.600ZM21.500 2.500c.8 2.600-.4 5.300-2.600 6.400L15.100 5.100c1.100-2.200 3.800-3.400 6.400-2.600Z"
                className="fill-none stroke-current stroke-[1.8]"
              />
            </svg>
          </kbd>
          <span className="pointer-coarse:hidden">Hold to paddle</span>
          <span className="hidden pointer-coarse:inline">Press and hold to paddle</span>
        </button>
        <output className="text-lead font-semibold tabular-nums">{praise(strokes)}</output>
      </div>
    </section>
  )
}
