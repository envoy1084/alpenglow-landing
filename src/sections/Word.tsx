import { motion, type MotionValue, useScroll, useTransform } from "motion/react"
import { useRef } from "react"
import { usePrefersLessMotion } from "../site/usePrefersLessMotion.ts"

const MEANING =
  "Alpenglow is the rose light on the peaks, just before the sun comes up and just after it has gone. The game gives you a sea kayak and the day in between."

const WORDS = MEANING.split(" ").map((word, index) => ({ id: `${index}-${word}`, index, word }))

const SLATE = "#5d6f8b"
const ROSE = "#ff9d74"
const SNOW = "#fbf6ee"

interface LitWordProps {
  readonly word: string
  readonly index: number
  readonly light: MotionValue<number>
}

/** One word of the sentence. The light reaches it after the words before it, first rose and then white. */
function LitWord({ index, light, word }: LitWordProps) {
  const start = index / WORDS.length
  const color = useTransform(light, [start * 0.8, start * 0.8 + 0.09, start * 0.8 + 0.2], [SLATE, ROSE, SNOW])
  return <motion.span style={{ color }}>{word}{" "}</motion.span>
}

/** What the name means. Light crosses the sentence as it crosses the peaks. */
export function Word() {
  const text = useRef<HTMLParagraphElement>(null)
  const isPlain = usePrefersLessMotion()
  const { scrollYProgress } = useScroll({ target: text, offset: ["start 0.85", "end 0.45"] })
  return (
    <section data-section="word" className="gutter bg-night py-[clamp(7rem,20vw,17rem)]">
      <p
        ref={text}
        className="mx-auto max-w-[21em] text-[clamp(2rem,0.9rem+3.7vw,4.75rem)] leading-[1.13] font-medium tracking-[-0.018em]"
      >
        <span className="sr-only">{MEANING}</span>
        <span aria-hidden>
          {isPlain
            ? MEANING
            : WORDS.map(({ id, index, word }) => (
              <LitWord
                key={id}
                word={word}
                index={index}
                light={scrollYProgress}
              />
            ))}
        </span>
      </p>
    </section>
  )
}
