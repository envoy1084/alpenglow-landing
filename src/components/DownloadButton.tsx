import { useState } from "react"
import { track } from "../analytics/Analytics.ts"
import type { Placement } from "../analytics/SiteEvent.ts"
import { release } from "../site/Release.ts"
import { site } from "../site/Site.ts"
import { thisSystem } from "../site/System.ts"

interface DownloadButtonProps {
  readonly from: Placement
  readonly size?: "small" | "large"
}

const SHAPES = {
  small: "h-10 px-4.5 text-base",
  large: "h-15 px-8 text-xl max-sm:h-14 max-sm:px-6 max-sm:text-lg"
} as const

/**
 * The way to the game. On a phone it sends the link to a Mac instead, because three gigabytes for another device help
 * nobody.
 */
export function DownloadButton({ from, size = "large" }: DownloadButtonProps) {
  const [note, setNote] = useState("")
  const isOnline = release.downloadUrl !== undefined

  const press = async (event: { preventDefault: () => void }) => {
    const system = thisSystem()
    track({ _tag: "download_pressed", from, system, version: release.version, is_online: isOnline })
    if (system === "mac" && isOnline) {
      setNote("Your download has started. It is 3.2 GB, so give it a few minutes.")
      return
    }
    event.preventDefault()
    if (system === "mac") {
      setNote("The download opens in a few days. Thank you for waiting.")
      return
    }
    const canShare = system === "phone" && "share" in navigator
    try {
      if (canShare) await navigator.share({ title: site.name, url: site.url })
      else await navigator.clipboard.writeText(site.url)
      track({ _tag: "link_shared", from, system, via: canShare ? "share" : "copy" })
      setNote(
        canShare ? "Open the link on your Mac." : "Alpenglow needs a Mac. The link is copied, so you can open it there."
      )
    } catch {
      // The visitor closed the share sheet, or the browser keeps the clipboard shut.
      setNote(`Alpenglow needs a Mac. Open ${new URL(site.url).host} there.`)
    }
  }

  return (
    <span className="relative inline-flex">
      <a
        href={release.downloadUrl ?? "/#download"}
        onClick={press}
        className={`inline-flex items-center justify-center rounded-full bg-snow font-bold whitespace-nowrap text-night transition-[background-color,scale] duration-200 hover:bg-white active:scale-[0.97] ${
          SHAPES[size]
        }`}
      >
        {size === "small" ? "Download" : "Download for Mac"}
      </a>
      <output
        className={`absolute top-full z-10 mt-3 w-max max-w-[min(20rem,80vw)] rounded-2xl bg-night px-4 py-3 text-base leading-snug text-snow shadow-2xl transition-opacity duration-300 empty:hidden ${
          size === "small" ? "right-0" : "left-0"
        }`}
      >
        {note}
      </output>
    </span>
  )
}
