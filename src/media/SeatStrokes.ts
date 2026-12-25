/** When each stroke of the film from the seat begins, in seconds. Written together with the film. */
const STARTS: ReadonlyArray<number> = [0.05, 1.35, 2.65, 3.97, 5.25, 6.55]

/** How many strokes begin between two moments of the film. The film may have started over in between. */
export const strokesBetween = (from: number, to: number): number => {
  if (to >= from) return STARTS.filter((start) => start > from && start <= to).length
  return STARTS.filter((start) => start > from || start <= to).length
}
