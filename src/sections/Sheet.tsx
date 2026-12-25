import { Link } from "@tanstack/react-router"
import type { ReactNode } from "react"
import { Footer } from "./Footer.tsx"

interface SheetProps {
  readonly title: string
  readonly lead: ReactNode
  readonly children: ReactNode
}

/** A page of text: press, credits and privacy. */
export function Sheet({ children, lead, title }: SheetProps) {
  return (
    <div className="flex min-h-svh flex-col bg-mist text-ink">
      <header className="gutter flex h-18 items-center">
        <Link to="/" className="text-xl font-bold">Alpenglow</Link>
      </header>
      <main className="gutter grow pt-[clamp(3rem,9vw,8rem)] pb-[clamp(5rem,10vw,9rem)]">
        <h1 className="text-title font-medium">{title}</h1>
        <div className="mt-6 max-w-[48ch] text-lead">{lead}</div>
        <div className="mt-[clamp(3rem,6vw,5.5rem)] grid gap-y-14">{children}</div>
      </main>
      <Footer from="footer" />
    </div>
  )
}

export function SheetPart({ children, title }: { readonly title: string; readonly children: ReactNode }) {
  return (
    <section className="grid gap-x-16 gap-y-4 border-t border-ink/20 pt-6 lg:grid-cols-[1fr_2.2fr]">
      <h2 className="text-[clamp(1.4rem,1.2rem+0.9vw,2rem)] leading-tight font-semibold">{title}</h2>
      <div className="grid max-w-[68ch] gap-4">{children}</div>
    </section>
  )
}
