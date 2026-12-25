// Plays a film by hand: its frames are pictures, and the page asks for one by its number. A video cannot be moved back
// and forth smoothly by scrolling, single pictures can.

export interface FrameReel {
  /** Moves to a place in the film, from 0 to 1. The picture follows within a few frames. */
  readonly seek: (at: number) => void
  readonly close: () => void
}

interface FrameReelOptions {
  readonly canvas: HTMLCanvasElement
  readonly addresses: ReadonlyArray<string>
}

/** How many decoded pictures stay ready on each side. More would fill a phone's memory. */
const READY = 7
const LANES = 6

/** The order to load frames in: every eighth first, so that even a slow line shows the whole evening early on. */
export const loadingOrder = (count: number): ReadonlyArray<number> => {
  const order = new Set<number>()
  for (const step of [8, 4, 2, 1]) {
    for (let index = 0; index < count; index += step) order.add(index)
  }
  return [...order]
}

/** Which of the loaded frames is closest to the one asked for. */
export const nearestLoaded = (
  isLoaded: (index: number) => boolean,
  wanted: number,
  count: number
): number | undefined => {
  for (let away = 0; away < count; away++) {
    if (wanted - away >= 0 && isLoaded(wanted - away)) return wanted - away
    if (wanted + away < count && isLoaded(wanted + away)) return wanted + away
  }
  return undefined
}

export const openReel = ({ addresses, canvas }: FrameReelOptions): FrameReel => {
  const context = canvas.getContext("2d", { alpha: false })
  const count = addresses.length
  const files = new Map<number, Blob>()
  const pictures = new Map<number, ImageBitmap>()
  const decoding = new Set<number>()
  const stop = new AbortController()
  let [target, position, shown, request] = [0, 0, -1, 0]

  const draw = () => {
    const nearest = nearestLoaded((index) => pictures.has(index), Math.round(position), count)
    const picture = nearest === undefined ? undefined : pictures.get(nearest)
    if (picture === undefined || nearest === undefined || nearest === shown || context === null) return
    if (canvas.width !== picture.width) {
      canvas.width = picture.width
      canvas.height = picture.height
    }
    context.drawImage(picture, 0, 0)
    shown = nearest
  }

  const decode = async (index: number) => {
    const file = files.get(index)
    if (file === undefined || pictures.has(index) || decoding.has(index)) return
    decoding.add(index)
    try {
      const picture = await createImageBitmap(file)
      if (stop.signal.aborted) picture.close()
      else pictures.set(index, picture)
      wake()
    } finally {
      decoding.delete(index)
    }
  }

  const keepReady = () => {
    const middle = Math.round(position)
    for (const [index, picture] of pictures) {
      if (Math.abs(index - middle) <= READY * 2) continue
      picture.close()
      pictures.delete(index)
    }
    for (let away = 0; away <= READY; away++) {
      void decode(middle + away)
      void decode(middle - away)
    }
    // Before its neighbours are loaded, the closest file there is.
    const nearest = nearestLoaded((index) => files.has(index), middle, count)
    if (nearest !== undefined && Math.abs(nearest - middle) <= READY * 2) void decode(nearest)
  }

  const step = () => {
    request = 0
    position += (target - position) * 0.2
    if (Math.abs(target - position) < 0.02) position = target
    keepReady()
    draw()
    if (position !== target) wake()
  }

  const wake = () => {
    if (request === 0 && !stop.signal.aborted) request = requestAnimationFrame(step)
  }

  const waiting = [...loadingOrder(count)]
  const load = async () => {
    for (let index = waiting.shift(); index !== undefined; index = waiting.shift()) {
      const address = addresses[index]
      if (address === undefined) continue
      const answer = await fetch(address, { signal: stop.signal })
      if (!answer.ok) continue
      files.set(index, await answer.blob())
      wake()
    }
  }
  for (let lane = 0; lane < LANES; lane++) {
    void load().catch((error: unknown) => {
      // What has arrived still plays.
      if (!stop.signal.aborted) reportError(error)
    })
  }

  return {
    seek: (at) => {
      target = Math.min(1, Math.max(0, at)) * (count - 1)
      wake()
    },
    close: () => {
      stop.abort()
      cancelAnimationFrame(request)
      for (const picture of pictures.values()) picture.close()
      pictures.clear()
      files.clear()
    }
  }
}
