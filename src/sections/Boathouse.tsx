import { Picture } from "../components/Picture.tsx"

const ROOMS = [
  {
    picture: "room-table",
    alt: "A carved wooden relief of the lake, lit by a lamp",
    name: "Pick a place",
    about: "Choose where to start on a carved model of the lake. Then the hour, the month and the weather.",
    shape: "lg:col-span-7"
  },
  {
    picture: "room-boat",
    alt: "The red kayak tied up inside the boathouse, packed for a trip",
    name: "Pack the boat",
    about: "Everything on deck has a weight. A full boat is steadier, a light one is quicker to turn.",
    shape: "lg:col-span-5 lg:mt-[14vw]"
  },
  {
    picture: "room-wall",
    alt: "Pictures of past trips pinned to the boathouse wall",
    name: "Come back to it",
    about: "Each trip leaves a picture on the wall. Look at one and you are there again.",
    shape: "lg:col-span-6 lg:col-start-2 lg:-mt-[5vw]"
  }
] as const

/** Where the game begins and ends: a wooden boathouse instead of a menu. */
export function Boathouse() {
  return (
    <section
      data-section="boathouse"
      aria-labelledby="boathouse-title"
      className="gutter bg-[#130c08] py-[clamp(6rem,14vw,13rem)]"
    >
      <h2 id="boathouse-title" data-arrive className="max-w-[14ch] text-title font-medium">
        The menu is a boathouse
      </h2>
      <ul className="mt-[clamp(3rem,7vw,7rem)] grid gap-x-[clamp(1.5rem,4vw,5rem)] gap-y-16 lg:grid-cols-12">
        {ROOMS.map(({ about, alt, name, picture, shape }) => (
          <li key={picture} data-arrive className={shape}>
            <Picture
              name={picture}
              alt={alt}
              sizes="(min-width: 64rem) 55vw, 92vw"
              className="aspect-[3/2] w-full rounded-[clamp(0.75rem,1.4vw,1.5rem)] object-cover"
            />
            <h3 className="mt-6 text-[clamp(1.6rem,1.2rem+1.4vw,2.5rem)] leading-tight font-semibold">{name}</h3>
            <p className="mt-2 max-w-[40ch] text-lead text-snow/85">{about}</p>
          </li>
        ))}
      </ul>
    </section>
  )
}
