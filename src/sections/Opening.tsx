import { motion, useScroll, useTransform } from "motion/react"
import { useRef } from "react"
import { DownloadButton } from "../components/DownloadButton.tsx"
import { Film } from "../components/Film.tsx"
import { Picture } from "../components/Picture.tsx"
import { clips } from "../media/Clips.ts"
import { useInView } from "../site/useInView.ts"
import { usePrefersLessMotion } from "../site/usePrefersLessMotion.ts"
import { usePrefersStill } from "../site/usePrefersStill.ts"
import { useUpright } from "../site/useUpright.ts"
import { FilmButton } from "./LaunchFilm.tsx"

/**
 * A warm afternoon on the lake. The title comes up behind the mountains, and scrolling on lets it set again behind the
 * same ones.
 */
export function Opening() {
  const section = useRef<HTMLElement>(null)
  const isUpright = useUpright()
  const isStill = usePrefersStill()
  const isInView = useInView(section)
  const prefersLess = usePrefersLessMotion()

  const { scrollYProgress } = useScroll({ target: section, offset: ["start start", "end start"] })
  const sink = useTransform(scrollYProgress, [0, 0.62], ["0%", prefersLess ? "0%" : "190%"])
  const near = useTransform(scrollYProgress, [0, 1], [1, prefersLess ? 1 : 1.12])
  const words = useTransform(scrollYProgress, [0, 0.28], [1, 0])
  const night = useTransform(scrollYProgress, [0.45, 0.95], [0, 1])

  return (
    <section ref={section} id="top" data-section="opening" className="relative h-[165svh]">
      <div className="sticky top-0 h-svh overflow-hidden bg-night">
        <motion.div style={{ scale: near }} className="absolute inset-0">
          <div className="stage stage-upright">
            <Picture
              name={clips.hero.still}
              alt="A paddler in a red sea kayak on Lake Brienz, on a warm afternoon between green mountains"
              isFirst
              hasUpright
              className="absolute inset-0 size-full object-cover"
            />
            {!isStill && (
              <Film
                film={clips.hero[isUpright ? "tall" : "wide"]}
                isPlaying={isInView}
                loop
                className="absolute inset-0 size-full object-cover"
              />
            )}
            <div className="skyline absolute inset-0 overflow-hidden">
              <motion.div
                style={{ y: sink }}
                className="absolute inset-x-0 top-[15%] text-center upright:top-[20%] not-upright:pr-[15%]"
              >
                <h1 className="rise text-[min(13cqw,19vw)] upright:text-[22.5vw] leading-none font-medium tracking-[-0.035em]">
                  Alpenglow
                </h1>
              </motion.div>
            </div>
          </div>
        </motion.div>

        <div className="shade-under absolute inset-x-0 bottom-0 h-3/5" />
        <motion.div
          style={{ opacity: words }}
          className="gutter absolute inset-x-0 bottom-0 flex flex-wrap items-end justify-between gap-x-12 gap-y-7 upright:top-[35svh] upright:flex-col upright:flex-nowrap upright:items-center upright:text-center pb-[max(2.25rem,env(safe-area-inset-bottom))]"
        >
          <p className="settle max-w-[20ch] text-[clamp(1.75rem,1.1rem+1.9vw,2.9rem)] leading-[1.12] font-medium [animation-delay:1.6s]">
            A quiet kayaking game on a real Swiss lake
          </p>
          <div className="settle flex flex-wrap items-center gap-3 upright:justify-center [animation-delay:1.9s]">
            <DownloadButton from="opening" />
            <FilmButton from="opening" />
          </div>
        </motion.div>
        <motion.div style={{ opacity: night }} className="pointer-events-none absolute inset-0 bg-night" />
      </div>
    </section>
  )
}
