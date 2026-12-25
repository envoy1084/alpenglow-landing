import { site } from "./Site.ts"

/** The version of the game that the site offers, and what it needs. */

const VERSION = "1.0.0"

export const release = {
  version: VERSION,
  date: "2026-12-26",
  downloadUrl: `${site.files}/Alpenglow-${VERSION}.dmg`,
  size: "3.2 GB",
  needs: [
    { label: "Mac", value: "Apple silicon (M1 or later)" },
    { label: "System", value: "macOS 15 or later" },
    { label: "Memory", value: "16 GB" },
    { label: "Disk", value: "5 GB free" }
  ]
} as const
