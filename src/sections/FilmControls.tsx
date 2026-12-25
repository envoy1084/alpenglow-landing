import { type ReactNode, type RefObject, useEffect, useRef } from "react"
import { launchFilm } from "../media/Clips.ts"
import type { FilmPlayer } from "../site/useFilmPlayer.ts"

const clock = (seconds: number): string =>
  `${Math.floor(seconds / 60)}:${String(Math.floor(seconds % 60)).padStart(2, "0")}`

const LENGTH = clock(launchFilm.seconds)

interface ControlProps {
  readonly label: string
  readonly isPressed?: boolean
  readonly onPress: () => void
  readonly children: ReactNode
}

function Control({ children, isPressed, label, onPress }: ControlProps) {
  return (
    <button
      type="button"
      aria-label={label}
      aria-pressed={isPressed}
      onClick={onPress}
      className={`grid size-11 place-items-center rounded-full transition-[background-color,color,scale] duration-200 hover:bg-snow/15 active:scale-[0.94] ${
        isPressed === true ? "text-glow" : "text-snow"
      }`}
    >
      <svg
        viewBox="0 0 24 24"
        aria-hidden
        className="size-6 fill-none stroke-current stroke-[1.8] [stroke-linecap:round] [stroke-linejoin:round]"
      >
        {children}
      </svg>
    </button>
  )
}

interface FilmControlsProps {
  readonly video: RefObject<HTMLVideoElement | null>
  readonly player: FilmPlayer
}

/** The line of the film and what a visitor can do with it. They leave when nobody moves, and come back at a touch. */
export function FilmControls({ player, video }: FilmControlsProps) {
  const line = useRef<HTMLInputElement>(null)
  const time = useRef<HTMLSpanElement>(null)

  // Written past React: the line moves with every frame.
  useEffect(() => {
    let request = 0
    const follow = () => {
      const film = video.current
      if (film !== null && line.current !== null && time.current !== null) {
        const now = clock(film.currentTime)
        line.current.value = String(film.currentTime)
        line.current.style.setProperty("--played", `${100 * film.currentTime / launchFilm.seconds}%`)
        if (time.current.textContent !== now) {
          time.current.textContent = now
          line.current.setAttribute("aria-valuetext", `${now} of ${LENGTH}`)
        }
      }
      request = requestAnimationFrame(follow)
    }
    follow()
    return () => cancelAnimationFrame(request)
  }, [video])

  return (
    <div
      className={`absolute inset-x-0 bottom-0 bg-linear-to-t from-night/80 to-transparent px-[clamp(0.6rem,2vw,2rem)] pt-16 pb-[clamp(0.4rem,1.2vw,1.25rem)] transition-opacity duration-500 has-focus-visible:opacity-100 ${
        player.isResting ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <input
        ref={line}
        type="range"
        min={0}
        max={launchFilm.seconds}
        step="any"
        defaultValue={0}
        aria-label="Place in the film"
        onInput={(event) => player.seek(event.currentTarget.valueAsNumber)}
        className="film-line mx-2 block w-[calc(100%-1rem)]"
      />
      <div className="flex items-center gap-1">
        <Control label={player.isPlaying ? "Pause" : "Play"} onPress={player.toggle}>
          {player.isPlaying ?
            <path d="M8.500 5v14M15.500 5v14" className="stroke-[2.6]" /> :
            <path d="M7.500 5.200v13.600L18.500 12z" className="fill-current" />}
        </Control>
        <p className="mr-auto pl-1 text-base font-semibold tabular-nums">
          <span ref={time}>0:00</span>
          <span className="opacity-70">{" / "}{LENGTH}</span>
        </p>
        <Control label="Captions" isPressed={player.hasCaptions} onPress={player.toggleCaptions}>
          <rect x="3" y="5.500" width="18" height="13" rx="3" />
          <path d="M6.800 14.800h5.400M15.200 14.800h2M6.800 11.200h2M11.800 11.200h5.400" />
        </Control>
        <Control label={player.isMuted ? "Sound on" : "Sound off"} onPress={player.toggleMuted}>
          <path d="M4 9.800v4.400h3l4.200 3.600V6.200L7 9.800z" className="fill-current" />
          {player.isMuted ?
            <path d="m15.500 9.700 4.600 4.600M20.100 9.700l-4.600 4.600" /> :
            <path d="M14.800 9.300a4 4 0 0 1 0 5.400M17.500 6.800a7.500 7.500 0 0 1 0 10.400" />}
        </Control>
        <Control label={player.isFull ? "Leave full screen" : "Full screen"} onPress={player.toggleFull}>
          {player.isFull ?
            <path d="M9.500 4.500v5h-5M14.500 4.500v5h5M9.500 19.500v-5h-5M14.500 19.500v-5h5" /> :
            <path d="M4.500 9.500v-5h5M19.500 9.500v-5h-5M4.500 14.500v5h5M19.500 14.500v5h-5" />}
        </Control>
      </div>
    </div>
  )
}
