/** The places on the chart, where a trip can begin or lead. */

export interface Place {
  readonly id: string
  readonly name: string
  /** The place on the chart, from 0 to 1 across and down. */
  readonly at: readonly [across: number, down: number]
  /** The name of its picture in `/media/stills`. */
  readonly picture: string
  readonly alt: string
  readonly about: string
  /** What Lena says about it in the game. */
  readonly lena: string
}

const CHART = { width: 1600, height: 820 } as const

const onChart = (x: number, y: number): readonly [number, number] => [x / CHART.width, y / CHART.height]

export const places: ReadonlyArray<Place> = [
  {
    id: "boenigen",
    name: "Bönigen",
    at: onChart(171, 458),
    picture: "place-boenigen",
    alt: "A kayak off Bönigen at the western end of the lake",
    about: "The western end of the lake, with the whole length of it behind you.",
    lena: "When the peaks look near enough to lick, that’s when you go home."
  },
  {
    id: "iseltwald",
    name: "Iseltwald",
    at: onChart(677, 495),
    picture: "place-iseltwald",
    alt: "A red kayak off Iseltwald, with the white steamer Lötschberg at the pier",
    about: "The village on the south shore, where the steamer stops and your day begins.",
    lena: "For ages there wasn’t even a road. If you wanted anything, it came over the water."
  },
  {
    id: "snail-island",
    name: "Schnäggeninseli",
    at: onChart(761, 493),
    picture: "place-island",
    alt: "A kayak on the way to the small wooded island off Iseltwald",
    about: "Snail Island, a few strokes from the village.",
    lena: "Nobody can tell me why it’s called Snail Island. I’ve asked everyone."
  },
  {
    id: "wooded-bank",
    name: "The wooded bank",
    at: onChart(800, 530),
    picture: "place-bank",
    alt: "A red kayak on turquoise water under a limestone wall, with Iseltwald behind it",
    about: "Quiet water between the island and the forest, under the limestone.",
    lena: "You know there’s a fish under you that lives nowhere else in the world?"
  },
  {
    id: "giessbach",
    name: "Giessbach",
    at: onChart(1141, 510),
    picture: "place-giessbach",
    alt: "A kayak below the Giessbach falls",
    about: "The falls, and the grand hotel in the woods above them.",
    lena: "Shh. Listen first. Then look."
  }
]
