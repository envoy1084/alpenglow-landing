import { type SyntheticEvent, useRef } from "react"
import { track } from "../analytics/Analytics.ts"
import type { Placement } from "../analytics/SiteEvent.ts"
import { Loop } from "../components/Loop.tsx"
import { clips, launchFilm } from "../media/Clips.ts"
import { startFilm } from "../media/startFilm.ts"
import { hush } from "../sound/LakeSound.ts"

const DIALOG = "launch-film"
const STEPS = [25, 50, 75, 100] as const

/** Opens the film from anywhere on the page. */
const openFilm = (from: Placement): void => {
  const dialog = document.getElementById(DIALOG)
  if (!(dialog instanceof HTMLDialogElement)) return
  track({ _tag: "film_opened", from })
  hush(true)
  dialog.showModal()
  const film = dialog.querySelector("video")
  if (film !== null) void startFilm(film)
}

const Play = () => (
  <svg viewBox="0 0 20 20" aria-hidden className="size-[0.8em] fill-current">
    <path d="M4.5 2.6a1 1 0 0 1 1.5-.87l11.4 6.9a1.6 1.6 0 0 1 0 2.74L6 18.27a1 1 0 0 1-1.5-.87z" />
  </svg>
)

export function FilmButton({ from }: { readonly from: Placement }) {
  return (
    <button
      type="button"
      onClick={() => openFilm(from)}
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

/** The film over the whole screen, with the browser's own controls. */
export function FilmDialog() {
  const reached = useRef(0)

  const follow = ({ currentTarget: film }: SyntheticEvent<HTMLVideoElement>) => {
    const percent = 100 * film.currentTime / (film.duration || launchFilm.seconds)
    const step = STEPS[reached.current]
    // The last step comes a moment early: browsers stop short of the end.
    if (step === undefined || percent < Math.min(step, 99)) return
    reached.current += 1
    track({ _tag: "film_progressed", percent: step })
  }

  const close = ({ currentTarget }: SyntheticEvent<HTMLDialogElement>) => {
    const film = currentTarget.querySelector("video")
    if (film === null) return
    film.pause()
    track({ _tag: "film_closed", seconds: Math.round(film.currentTime) })
    hush(false)
  }

  return (
    <dialog
      id={DIALOG}
      onClose={close}
      aria-label="The launch film"
      className="film m-auto h-dvh max-h-none w-screen max-w-none place-items-center bg-transparent open:grid"
    >
      <video
        controls
        playsInline
        preload="none"
        poster={`/media/stills/${launchFilm.poster}-1600.jpg`}
        onTimeUpdate={follow}
        className="max-h-dvh w-full max-w-[calc(100dvh*16/9)] bg-black"
      >
        <source src={launchFilm.av1} type="video/mp4; codecs=&quot;av01.0.09M.08, mp4a.40.2&quot;" />
        <source src={launchFilm.h264} type="video/mp4" />
        <track kind="captions" src="/media/launch.vtt" srcLang="en" label="English" />
      </video>
      <form method="dialog" className="absolute top-4 right-4">
        <button
          type="submit"
          autoFocus
          className="h-11 rounded-full bg-night/70 px-5 text-base font-semibold text-snow backdrop-blur-md transition-colors duration-200 hover:bg-night"
        >
          Close
        </button>
      </form>
    </dialog>
  )
}

export function LaunchFilm() {
  return (
    <section id="film" data-section="film" className="gutter bg-night pb-[clamp(6rem,14vw,13rem)]">
      <button
        type="button"
        onClick={() => openFilm("film")}
        data-arrive
        className="group relative block aspect-video w-full overflow-hidden rounded-[clamp(0.75rem,1.6vw,1.75rem)] text-left"
      >
        <Loop
          clip={clips.gold}
          alt="A paddler faces the sunrise between two mountain ridges"
          className="absolute inset-0 transition-transform duration-[1.6s] ease-water group-hover:scale-[1.035]"
        />
        <span className="absolute inset-0 bg-linear-to-t from-night/75 via-night/10 to-transparent" />
        <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-6 p-[clamp(1.1rem,3vw,3rem)]">
          <span className="text-title font-medium text-balance">One day, in one minute</span>
          <span className="flex shrink-0 items-center gap-3 text-lead font-semibold">
            <span className="grid size-[clamp(3.25rem,6vw,5.5rem)] place-items-center rounded-full bg-snow text-[clamp(1.25rem,2vw,1.9rem)] text-night transition-transform duration-500 ease-water group-hover:scale-108">
              <Play />
            </span>
          </span>
        </span>
        <span className="sr-only">Play the film, one minute and three seconds</span>
      </button>
    </section>
  )
}
