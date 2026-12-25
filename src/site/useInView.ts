import { type RefObject, useEffect, useState } from "react"

/** Whether an element is on the screen, or within `margin` of it. */
export const useInView = (ref: RefObject<Element | null>, margin = "0px"): boolean => {
  const [isInView, setIsInView] = useState(false)
  useEffect(() => {
    const element = ref.current
    if (element === null) return
    const observer = new IntersectionObserver(([entry]) => setIsInView(entry?.isIntersecting === true), {
      rootMargin: margin
    })
    observer.observe(element)
    return () => observer.disconnect()
  }, [ref, margin])
  return isInView
}
