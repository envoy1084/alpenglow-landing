import { useState } from "react"
import { track } from "../analytics/Analytics.ts"
import type { Section } from "../analytics/SiteEvent.ts"
import { soundOff, soundOn } from "../sound/LakeSound.ts"

const BARS = [0.45, 1, 0.65, 0.85] as const

/** Lets a visitor hear the lake. It starts silent. */
export function SoundSwitch({ section }: { readonly section: Section }) {
  const [isOn, setIsOn] = useState(false)

  const flip = () => {
    const next = !isOn
    setIsOn(next)
    track({ _tag: "sound_switched", is_on: next, section })
    if (next) void soundOn().catch(() => setIsOn(false))
    else soundOff()
  }

  return (
    <button
      type="button"
      aria-pressed={isOn}
      onClick={flip}
      className="flex h-10 items-center gap-2.5 rounded-full px-3 text-base font-semibold transition-opacity duration-200 hover:opacity-70"
    >
      <span aria-hidden className="flex h-4 items-center gap-[3px]">
        {BARS.map((height, index) => (
          <span
            key={height}
            style={{ height: `${height * 100}%`, transitionDelay: `${index * 40}ms` }}
            className={`w-[2px] rounded-full bg-current transition-transform duration-500 ease-water ${
              isOn ? "scale-y-100" : "scale-y-[0.18]"
            }`}
          />
        ))}
      </span>
      <span className="max-sm:sr-only">Sound</span>
    </button>
  )
}
