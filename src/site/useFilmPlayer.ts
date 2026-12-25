import { type RefObject, useCallback, useEffect, useRef, useState } from "react"
import { track } from "../analytics/Analytics.ts"
import { launchFilm } from "../media/Clips.ts"
import { startFilm } from "../media/startFilm.ts"
import { hush } from "../sound/LakeSound.ts"
import { useInView } from "./useInView.ts"

const STEPS = [25, 50, 75, 100] as const
const REST_AFTER = 2600
/** Seconds that an arrow key goes. */
const LEAP = 5

export interface FilmPlayer {
  /** From the press on Play until the film has ended. */
  readonly isStarted: boolean
  readonly isPlaying: boolean
  /** The film has a picture to show, so its still can go. */
  readonly hasPicture: boolean
  readonly isWaiting: boolean
  readonly isMuted: boolean
  readonly isFull: boolean
  readonly hasCaptions: boolean
  readonly caption: string
  /** Nobody has moved for a while, so the controls can go. */
  readonly isResting: boolean
  readonly wake: () => void
  readonly toggle: () => void
  readonly seek: (seconds: number) => void
  readonly toggleMuted: () => void
  readonly toggleCaptions: () => void
  readonly toggleFull: () => void
}

const enterFull = (frame: HTMLElement, film: HTMLVideoElement): void => {
  if (typeof frame.requestFullscreen === "function") {
    void frame.requestFullscreen()
    return
  }
  // The iPhone lets only a film fill the screen, with its own controls.
  const enter: unknown = Reflect.get(film, "webkitEnterFullscreen")
  if (typeof enter === "function") Reflect.apply(enter, film, [])
}

/** Hidden words are read but not shown: the page writes them itself, clear of the controls. */
const setMode = (words: TextTrack, mode: TextTrackMode): void => {
  words.mode = mode
}

/** Follows a film and steers it. The element itself holds the truth, so anything on the page may start it. */
export const useFilmPlayer = (
  frameRef: RefObject<HTMLElement | null>,
  videoRef: RefObject<HTMLVideoElement | null>
): FilmPlayer => {
  const [isStarted, setIsStarted] = useState(false)
  const [isPlaying, setIsPlaying] = useState(false)
  const [hasPicture, setHasPicture] = useState(false)
  const [isWaiting, setIsWaiting] = useState(false)
  const [isMuted, setIsMuted] = useState(false)
  const [isFull, setIsFull] = useState(false)
  const [hasCaptions, setHasCaptions] = useState(false)
  const [caption, setCaption] = useState("")
  const [isAwake, setIsAwake] = useState(false)
  const rest = useRef(0)
  const isInView = useInView(frameRef)

  const wake = useCallback(() => {
    setIsAwake(true)
    window.clearTimeout(rest.current)
    rest.current = window.setTimeout(() => setIsAwake(false), REST_AFTER)
  }, [])

  useEffect(() => {
    const film = videoRef.current
    if (film === null) return
    let reached = 0
    const heard = new AbortController()
    const on = (name: keyof HTMLMediaElementEventMap, act: () => void) =>
      film.addEventListener(name, act, { signal: heard.signal })

    on("play", () => {
      setIsStarted(true)
      setIsPlaying(true)
      hush(true)
      wake()
    })
    on("playing", () => {
      setHasPicture(true)
      setIsWaiting(false)
    })
    on("waiting", () => setIsWaiting(true))
    on("pause", () => {
      setIsPlaying(false)
      setIsWaiting(false)
      hush(false)
    })
    on("ended", () => {
      setIsStarted(false)
      setHasPicture(false)
      if (document.fullscreenElement !== null) void document.exitFullscreen()
    })
    on("volumechange", () => setIsMuted(film.muted))
    on("timeupdate", () => {
      const percent = 100 * film.currentTime / (film.duration || launchFilm.seconds)
      const step = STEPS[reached]
      // The last step comes a moment early: browsers stop short of the end.
      if (step === undefined || percent < Math.min(step, 99)) return
      reached += 1
      track({ _tag: "film_progressed", percent: step })
    })
    document.addEventListener("fullscreenchange", () => setIsFull(document.fullscreenElement !== null), {
      signal: heard.signal
    })
    return () => {
      heard.abort()
      window.clearTimeout(rest.current)
      hush(false)
    }
  }, [videoRef, wake])

  // Sound without its picture would puzzle whoever has scrolled on.
  useEffect(() => {
    if (!isInView) videoRef.current?.pause()
  }, [isInView, videoRef])

  useEffect(() => {
    const words = videoRef.current?.textTracks[0]
    if (words === undefined) return
    setMode(words, hasCaptions ? "hidden" : "disabled")
    if (!hasCaptions) return
    const read = () => {
      const cue = words.activeCues?.[0]
      setCaption(cue instanceof VTTCue ? cue.text : "")
    }
    read()
    words.addEventListener("cuechange", read)
    return () => {
      words.removeEventListener("cuechange", read)
      setCaption("")
    }
  }, [hasCaptions, videoRef])

  const toggle = useCallback(() => {
    const film = videoRef.current
    if (film === null) return
    if (film.paused) void startFilm(film)
    else film.pause()
  }, [videoRef])

  const seek = useCallback((seconds: number) => {
    const film = videoRef.current
    if (film === null) return
    film.currentTime = Math.max(0, Math.min(film.duration || launchFilm.seconds, seconds))
    wake()
  }, [videoRef, wake])

  const toggleMuted = useCallback(() => {
    if (videoRef.current !== null) videoRef.current.muted = !videoRef.current.muted
  }, [videoRef])

  const toggleCaptions = useCallback(() => setHasCaptions((has) => !has), [])

  const toggleFull = useCallback(() => {
    if (document.fullscreenElement !== null) void document.exitFullscreen()
    else if (frameRef.current !== null && videoRef.current !== null) enterFull(frameRef.current, videoRef.current)
  }, [frameRef, videoRef])

  useEffect(() => {
    const player = frameRef.current
    if (player === null || !isStarted) return
    const heard = new AbortController()
    const steer = (event: KeyboardEvent) => {
      if (event.metaKey || event.ctrlKey || event.altKey) return
      const now = videoRef.current?.currentTime ?? 0
      const act = {
        ArrowLeft: () => seek(now - LEAP),
        ArrowRight: () => seek(now + LEAP),
        k: toggle,
        m: toggleMuted,
        c: toggleCaptions,
        f: toggleFull
      }[event.key]
      if (act === undefined) return
      event.preventDefault()
      wake()
      act()
    }
    player.addEventListener("keydown", steer, { signal: heard.signal })
    player.addEventListener("pointermove", (event) => {
      if (event.pointerType === "mouse") wake()
    }, { signal: heard.signal })
    return () => heard.abort()
  }, [frameRef, isStarted, seek, toggle, toggleCaptions, toggleFull, toggleMuted, videoRef, wake])

  return {
    isStarted,
    isPlaying,
    hasPicture,
    isWaiting,
    isMuted,
    isFull,
    hasCaptions,
    caption,
    isResting: isPlaying && !isAwake,
    wake,
    toggle,
    seek,
    toggleMuted,
    toggleCaptions,
    toggleFull
  }
}
