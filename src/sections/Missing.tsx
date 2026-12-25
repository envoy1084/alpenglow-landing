import { Link } from "@tanstack/react-router"
import { Picture } from "../components/Picture.tsx"

/** The page for an address that leads nowhere. */
export function Missing() {
  return (
    <main className="relative min-h-svh overflow-hidden">
      <title>Lost in the mist | Alpenglow</title>
      <meta name="robots" content="noindex" />
      <Picture name="weather-mist" alt="" isFirst className="absolute inset-0 size-full object-cover" />
      <div className="absolute inset-0 bg-linear-to-b from-night/70 to-transparent" />
      <div className="gutter relative pt-[14vh]">
        <h1 className="text-title font-medium">Lost in the mist</h1>
        <p className="mt-4 max-w-[34ch] text-lead">There is no page at this address.</p>
        <Link
          to="/"
          className="mt-8 inline-flex h-15 items-center rounded-full bg-snow px-8 text-xl font-bold text-night transition-colors duration-200 hover:bg-white"
        >
          Back to the lake
        </Link>
      </div>
    </main>
  )
}
