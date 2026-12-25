import { type ComponentProps, useEffect, useImperativeHandle, useRef } from "react"
import type { Film as FilmFiles } from "../media/Clips.ts"
import { startFilm } from "../media/startFilm.ts"

interface FilmProps extends Omit<ComponentProps<"video">, "src"> {
  readonly film: FilmFiles
  /** Leave it out when something else starts and stops the film. */
  readonly isPlaying?: boolean
}

/** A silent film of the page. It loads when it first plays, unless `preload` says otherwise. */
export function Film(props: FilmProps) {
  // A new film needs a new element: browsers keep the old source otherwise.
  return <FilmElement key={props.film.av1} {...props} />
}

function FilmElement({ film, isPlaying, ref, ...rest }: FilmProps) {
  const element = useRef<HTMLVideoElement>(null)
  useImperativeHandle<HTMLVideoElement | null, HTMLVideoElement | null>(ref, () => element.current)

  useEffect(() => {
    if (isPlaying === undefined || element.current === null) return
    if (isPlaying) void startFilm(element.current)
    else element.current.pause()
  }, [isPlaying])

  return (
    <video ref={element} muted playsInline preload="none" disablePictureInPicture tabIndex={-1} aria-hidden {...rest}>
      <source src={film.av1} type="video/mp4; codecs=&quot;av01.0.12M.10&quot;" />
      <source src={film.h264} type="video/mp4" />
    </video>
  )
}
