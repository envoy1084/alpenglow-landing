const EASES = [
  { what: "Learn it in five minutes", how: "Lena shows you, right outside the doors." },
  { what: "Stay dry", how: "Switch off turning over, or learn to roll back up." },
  { what: "One hand is enough", how: "There are layouts for the left and the right." },
  { what: "Change any key", how: "Controllers work too, and every button can move." },
  { what: "Read what you cannot hear", how: "Subtitles for Lena, and sounds in words." },
  { what: "Calm the picture", how: "Less movement, stronger contrast, colour filters." }
] as const

/** What makes the game easy to be with. */
export function Ease() {
  return (
    <section
      data-section="ease"
      data-tone="bright"
      aria-labelledby="ease-title"
      className="gutter bg-[#f7dcc7] pt-[clamp(6rem,14vw,12rem)] pb-[clamp(3rem,7vw,6rem)] text-[#3a1d1a]"
    >
      <h2 id="ease-title" data-arrive className="max-w-[13ch] text-title font-medium">
        There is nothing to win here
      </h2>
      <dl className="mt-[clamp(3rem,6vw,6rem)] grid gap-x-16 md:grid-cols-2">
        {EASES.map(({ how, what }) => (
          <div key={what} data-arrive className="border-t border-current/20 py-6">
            <dt className="text-[clamp(1.5rem,1.2rem+1.1vw,2.125rem)] leading-tight font-semibold">{what}</dt>
            <dd className="mt-1.5 text-lead">{how}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
