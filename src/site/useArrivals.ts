import { useEffect } from "react"

/** Lets everything marked `data-arrive` come in once, when it is first seen. */
export const useArrivals = (): void => {
  useEffect(() => {
    const observer = new IntersectionObserver((entries) => {
      for (const { isIntersecting, target } of entries) {
        if (!isIntersecting) continue
        target.setAttribute("data-arrive", "in")
        observer.unobserve(target)
      }
    }, { rootMargin: "0px 0px -12% 0px" })
    for (const element of document.querySelectorAll("[data-arrive]")) observer.observe(element)
    return () => observer.disconnect()
  }, [])
}
