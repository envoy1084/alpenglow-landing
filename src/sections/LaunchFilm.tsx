import { type PointerEvent, useRef } from "react"
import { track } from "../analytics/Analytics.ts"
import type { Placement } from "../analytics/SiteEvent.ts"
import { Picture } from "../components/Picture.tsx"
import { launchFilm } from "../media/Clips.ts"
import { startFilm } from "../media/startFilm.ts"
import { useFilmPlayer } from "../site/useFilmPlayer.ts"
import { FilmControls } from "./FilmControls.tsx"

const FILM = "launch-film"
/** Further away than this many screens, the page jumps to the film: scrolling there would take longer than its start. */
const NEAR = 5

/** Brings the film to the middle of the screen and starts it, from anywhere on the page. */
const playFilm = (from: Placement): void => {
  const film = document.getElementById(FILM)
  if (!(film instanceof HTMLVideoElement)) return
  const isFar = Math.abs(film.getBoundingClientRect().top) > NEAR * innerHeight
  const prefersLess = window.matchMedia("(prefers-reduced-motion: reduce)").matches
  film.scrollIntoView({ block: "center", behavior: isFar || prefersLess ? "instant" : "smooth" })
  track({ _tag: "film_started", from })
  void startFilm(film)
}

const Play = () => (
  <svg viewBox="0 0 20 20" aria-hidden className="size-[0.8em] fill-current">
    <path d="M4.5 2.6a1 1 0 0 1 1.5-.87l11.4 6.9a1.6 1.6 0 0 1 0 2.74L6 18.27a1 1 0 0 1-1.500-.87z" />
  </svg>
)

export function FilmButton({ from }: { readonly from: Placement }) {
  return (
    <button
      type="button"
      onClick={() => playFilm(from)}
      className="inline-flex h-15 items-center gap-3 rounded-full bg-night/35 px-7 text-xl font-semibold text-snow backdrop-blur-md transition-[background-color,scale] duration-200 hover:bg-night/55 active:scale-[0.97] max-sm:h-14 max-sm:px-5 max-sm:text-lg"
    >
      <Play />
      <span>
        <span className="max-sm:hidden">Watch the film</span>
        <span className="sm:hidden">Film</span>
      </span>
    </button>
  )
}

/** The launch film, played where it stands. It waits for a click. */
export function LaunchFilm() {
  const frame = useRef<HTMLElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const player = useFilmPlayer(frame, video)
  const onlyWakes = useRef(false)

  // The first touch on a playing film brings the controls back, the next one stops it. A mouse has them back by moving.
  const press = (event: PointerEvent) => {
    onlyWakes.current = event.pointerType !== "mouse" && player.isResting
    player.wake()
  }
  const click = () => {
    if (onlyWakes.current) onlyWakes.current = false
    else if (player.isStarted) player.toggle()
    else playFilm("film")
  }

  return (
    <section id="film" data-section="film" className="gutter bg-night pb-[clamp(6rem,14vw,13rem)]">
      <div data-arrive>
        <figure
          ref={frame}
          aria-label="The launch film"
          // Safari gives the focus to this frame when one of its buttons is clicked, so the keys go on working.
          tabIndex={-1}
          className={`group relative aspect-video w-full overflow-hidden bg-black outline-none ${
            player.isFull ? "" : "rounded-[clamp(0.75rem,1.6vw,1.75rem)]"
          } ${player.isResting ? "cursor-none" : ""}`}
        >
          <video ref={video} id={FILM} playsInline preload="none" className="absolute inset-0 size-full object-contain">
            <source src={launchFilm.av1} type="video/mp4; codecs=&quot;av01.0.09M.08, mp4a.40.2&quot;" />
            <source src={launchFilm.h264} type="video/mp4" />
            <track kind="captions" src="/media/launch.vtt" srcLang="en" label="English" />
          </video>
          <Picture
            name={launchFilm.poster}
            alt="A paddler faces the sunrise between two mountain ridges"
            className={`absolute inset-0 size-full object-cover transition-[opacity,scale] duration-[0.9s,1.6s] ease-water ${
              player.hasPicture ? "opacity-0" : "group-hover:scale-[1.035]"
            }`}
          />
          <button
            type="button"
            aria-label={player.isStarted
              ? (player.isPlaying ? "Pause the film" : "Go on with the film")
              : "Play the film, one minute and three seconds"}
            onPointerDown={press}
            onClick={click}
            className="absolute inset-0 rounded-[inherit] -outline-offset-4 [cursor:inherit]"
          />

          <div
            className={`pointer-events-none absolute inset-0 flex items-end justify-between gap-6 bg-linear-to-t from-night/75 via-night/10 to-transparent p-[clamp(1.1rem,3vw,3rem)] transition-opacity duration-700 ${
              player.isStarted ? "opacity-0" : "opacity-100"
            }`}
          >
            <h2 className="text-title font-medium text-balance">One day, in one minute</h2>
            <span className="grid size-[clamp(3.25rem,6vw,5.5rem)] shrink-0 place-items-center rounded-full bg-snow text-[clamp(1.25rem,2vw,1.9rem)] text-night transition-transform duration-500 ease-water group-hover:scale-108">
              <Play />
            </span>
          </div>

          {player.isWaiting && (
            <span
              aria-hidden
              className="settle pointer-events-none absolute top-1/2 left-1/2 -mt-6 -ml-6 size-12 animate-spin rounded-full border-2 border-snow/25 border-t-snow"
            />
          )}
          {player.isStarted && <FilmControls player={player} video={video} />}
          {player.caption !== "" && (
            <p
              className={`pointer-events-none absolute inset-x-4 text-center text-lead font-semibold transition-[bottom] duration-500 ease-water ${
                player.isResting ? "bottom-[6%]" : "bottom-26"
              }`}
            >
              <span className="rounded-lg bg-night/75 box-decoration-clone px-3 py-1">{player.caption}</span>
            </p>
          )}
        </figure>
      </div>
    </section>
  )
}
