// The sound of the page: the game's own lake, recorded, and its theme. Nothing loads until a visitor switches it on.

import { media } from "../site/Site.ts"

export type Air = "day" | "rain" | "night"

const FILES = {
  day: media("sound/day.m4a"),
  rain: media("sound/rain.m4a"),
  night: media("sound/night.m4a"),
  theme: media("sound/theme.m4a"),
  paddle: media("sound/paddle.m4a")
} as const

type Track = keyof typeof FILES

interface Voice {
  readonly gain: GainNode
  readonly source: AudioBufferSourceNode
}

interface Mixer {
  readonly context: AudioContext
  readonly master: GainNode
  readonly voices: Map<Track, Voice>
}

const LEVELS: Readonly<Record<Track, number>> = { day: 0.7, rain: 0.8, night: 0.7, theme: 0.55, paddle: 0 }
const AIRS: ReadonlyArray<Air> = ["day", "rain", "night"]

let mixer: Mixer | undefined
let air: Air = "day"

const fade = (gain: GainNode, to: number, seconds: number): void => {
  gain.gain.cancelScheduledValues(gain.context.currentTime)
  gain.gain.setTargetAtTime(to, gain.context.currentTime, seconds / 3)
}

const levelOf = (track: Track): number => AIRS.includes(track as Air) && track !== air ? 0 : LEVELS[track]

const addVoice = async (to: Mixer, track: Track): Promise<void> => {
  const answer = await fetch(FILES[track])
  if (!answer.ok) throw new Error(`${FILES[track]} answered ${answer.status}`)
  const buffer = await to.context.decodeAudioData(await answer.arrayBuffer())
  const source = new AudioBufferSourceNode(to.context, { buffer, loop: true })
  const gain = new GainNode(to.context, { gain: 0 })
  source.connect(gain).connect(to.master)
  source.start()
  to.voices.set(track, { gain, source })
  fade(gain, levelOf(track), 2)
}

/** Switches the sound on. It has to follow from a click, or browsers keep it silent. */
export const soundOn = async (): Promise<void> => {
  if (mixer !== undefined) {
    await mixer.context.resume()
    fade(mixer.master, 1, 0.8)
    return
  }
  const context = new AudioContext({ latencyHint: "playback" })
  const master = new GainNode(context, { gain: 1 })
  master.connect(context.destination)
  const made: Mixer = { context, master, voices: new Map() }
  mixer = made
  await Promise.all((Object.keys(FILES) as Array<Track>).map((track) => addVoice(made, track)))
}

export const soundOff = (): void => {
  if (mixer === undefined) return
  const { context, master } = mixer
  fade(master, 0, 0.6)
  setTimeout(() => {
    if (master.gain.value < 0.02) void context.suspend()
  }, 900)
}

/** Which air the visitor hears, following the part of the page and the weather shown. */
export const setAir = (next: Air): void => {
  air = next
  if (mixer === undefined) return
  for (const track of AIRS) {
    const voice = mixer.voices.get(track)
    if (voice !== undefined) fade(voice.gain, levelOf(track), 2.4)
  }
}

/** How loud the blade in the water is, from 0 at rest to 1 at full stroke. */
export const setPaddle = (level: number): void => {
  const voice = mixer?.voices.get("paddle")
  if (voice !== undefined) fade(voice.gain, level * 0.95, 0.25)
}

/** Lowers everything while a film with its own sound plays. */
export const hush = (isHushed: boolean): void => {
  if (mixer !== undefined) fade(mixer.master, isHushed ? 0 : 1, 0.8)
}
