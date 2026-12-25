/** Why a film may stay still without anything being wrong: the browser saves power, or the film was stopped again. */
const EXPECTED: ReadonlyArray<string> = ["AbortError", "NotAllowedError"]

/** Starts a film. When the browser does not want to, its still stays. */
export const startFilm = async (film: HTMLVideoElement): Promise<void> => {
  try {
    await film.play()
  } catch (error) {
    if (error instanceof DOMException && EXPECTED.includes(error.name)) return
    reportError(error)
  }
}
