/** The version of the game that the site offers, and what it needs. */

const address = import.meta.env["VITE_DOWNLOAD_URL"]

export const release = {
  version: "1.0.0",
  date: "2026-12-26",
  /** `undefined` until the file is online. The download button then says so. */
  downloadUrl: typeof address === "string" && address.trim() !== "" ? address.trim() : undefined,
  size: "3.2 GB",
  needs: [
    { label: "Mac", value: "Apple silicon (M1 or later)" },
    { label: "System", value: "macOS 15 or later" },
    { label: "Memory", value: "16 GB" },
    { label: "Disk", value: "5 GB free" }
  ]
} as const
