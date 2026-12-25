import { motion, type MotionValue, useMotionValueEvent, useScroll, useTransform } from "motion/react"
import { useEffect, useRef } from "react"
import { Loop } from "../components/Loop.tsx"
import { clips, eveningFrames } from "../media/Clips.ts"
import { openReel } from "../media/FrameReel.ts"
import type { FrameReel } from "../media/FrameReel.ts"
import { useInView } from "../site/useInView.ts"
import { usePrefersStill } from "../site/usePrefersStill.ts"
import { useUpright } from "../site/useUpright.ts"
import { Night } from "./Night.tsx"

const LINES = [
  { text: "The wind drops.", from: 0.04, to: 0.28 },
  { text: "The last light turns rose.", from: 0.34, to: 0.56 },
  { text: "The village lights come on.", from: 0.6, to: 0.8 }
] as const

interface LineProps {
  readonly line: (typeof LINES)[number]
  readonly progress: MotionValue<number>
}

function Line({ line: { from, text, to }, progress }: LineProps) {
  const opacity = useTransform(progress, [from, from + 0.07, to - 0.07, to], [0, 1, 1, 0])
  return (
    <motion.p
      style={{ opacity }}
      className="gutter absolute inset-x-0 top-[16svh] text-center text-title font-medium text-balance"
    >
      {text}
    </motion.p>
  )
}

/**
 * The end of the day. Scrolling moves the sun: four hours pass while the kayak drifts, and the film of the night takes
 * over where they end.
 */
export function Evening() {
  const evening = useRef<HTMLElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const reel = useRef<FrameReel>(undefined)
  const isNear = useInView(evening, "120% 0px")
  const isStill = usePrefersStill()
  const isUpright = useUpright()
  const { scrollYProgress } = useScroll({ target: evening, offset: ["start start", "end end"] })
  const night = useTransform(scrollYProgress, [0.95, 1], [0, 1])

  useEffect(() => {
    if (!isNear || isStill || canvas.current === null) return
    const opened = openReel({ canvas: canvas.current, addresses: eveningFrames(isUpright ? "tall" : "wide") })
    opened.seek(scrollYProgress.get())
    reel.current = opened
    return () => {
      reel.current = undefined
      opened.close()
    }
  }, [isNear, isStill, isUpright, scrollYProgress])

  useMotionValueEvent(scrollYProgress, "change", (at) => reel.current?.seek(at))

  return (
    <div className="relative bg-night">
      <div className="sticky top-0 h-svh overflow-hidden">
        {!isStill && (
          <div className="stage stage-upright">
            <canvas ref={canvas} aria-hidden className="absolute inset-0 size-full object-cover" />
          </div>
        )}
        <motion.div style={{ opacity: isStill ? 1 : night }} className="absolute inset-0">
          <Loop
            clip={clips.night}
            alt="The kayak rests on the lake at night, with village lights on the shore and stars above the mountains"
            className="stage stage-upright"
          />
        </motion.div>
        <div className="absolute inset-0 bg-linear-to-b from-night/45 via-transparent to-night/50" />
        {!isStill && LINES.map((line) => <Line key={line.text} line={line} progress={scrollYProgress} />)}
      </div>
      <div className="relative -mt-[100svh]">
        <section
          ref={evening}
          data-section="evening"
          aria-label="Evening"
          className={isStill ? "h-[40svh]" : "h-[420svh]"}
        />
        <Night />
      </div>
    </div>
  )
}
