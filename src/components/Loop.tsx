import { type ReactNode, useRef, useState } from "react"
import type { Clip } from "../media/Clips.ts"
import { useInView } from "../site/useInView.ts"
import { usePrefersStill } from "../site/usePrefersStill.ts"
import { useUpright } from "../site/useUpright.ts"
import { Film } from "./Film.tsx"
import { Picture } from "./Picture.tsx"

interface LoopProps {
  readonly clip: Clip
  readonly alt: string
  readonly className?: string
  /** Where the film lies in the frame, and which part of it a narrow screen keeps. */
  readonly filmClassName?: string
  readonly children?: ReactNode
}

/** A film without an end, over its own still. It loads when it comes near and rests when it is out of sight. */
export function Loop({ alt, children, className = "", clip, filmClassName = "" }: LoopProps) {
  const frame = useRef<HTMLDivElement>(null)
  const isNear = useInView(frame, "60% 0px")
  const isStill = usePrefersStill()
  const isUpright = useUpright()
  const [isRunning, setIsRunning] = useState(false)

  return (
    <div ref={frame} className={`overflow-hidden ${className}`}>
      <Picture
        name={clip.still}
        alt={alt}
        hasUpright={clip.tall !== undefined}
        className={`absolute inset-0 size-full object-cover ${filmClassName}`}
      />
      {!isStill && (
        <Film
          film={isUpright && clip.tall !== undefined ? clip.tall : clip.wide}
          isPlaying={isNear}
          loop
          onPlaying={() => setIsRunning(true)}
          className={`absolute inset-0 size-full object-cover ${filmClassName} transition-opacity duration-700 ${
            isRunning ? "opacity-100" : "opacity-0"
          }`}
        />
      )}
      {children}
    </div>
  )
}
