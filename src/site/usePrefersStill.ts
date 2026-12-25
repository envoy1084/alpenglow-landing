import { useSyncExternalStore } from "react"
import { usePrefersLessMotion } from "./usePrefersLessMotion.ts"

const savesData = (): boolean => {
  const connection: unknown = Reflect.get(navigator, "connection")
  return typeof connection === "object" && connection !== null && Reflect.get(connection, "saveData") === true
}

const stays = () => () => {}

/** Whether films should stay still: the visitor asks for less movement, or for less data. */
export const usePrefersStill = (): boolean => {
  const prefersLess = usePrefersLessMotion()
  const isSaving = useSyncExternalStore(stays, savesData, () => false)
  return prefersLess || isSaving
}
