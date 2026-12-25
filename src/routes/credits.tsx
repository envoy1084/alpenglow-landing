import { createFileRoute } from "@tanstack/react-router"
import { Sheet, SheetPart } from "../sections/Sheet.tsx"
import { pageHead } from "../site/PageHead.ts"
import { site } from "../site/Site.ts"

export const Route = createFileRoute("/credits")({
  head: () =>
    pageHead({
      path: "/credits",
      title: "Credits | Alpenglow",
      description: "Where the lake, the mountains, the sounds and the materials of Alpenglow come from."
    }),
  component: Credits
})

function Credits() {
  return (
    <Sheet
      title="Credits"
      lead="Alpenglow stands on open data and on work that people gave away. Everything you see on this site is recorded in the game."
    >
      <SheetPart title="The lake and the mountains">
        <p>© swisstopo, Federal Office of Topography, Open Government Data.</p>
        <p>
          swissALTI3D, swissBATHY3D, swissSURFACE3D, swissBUILDINGS3D, swissTLM3D, SWISSIMAGE and swissNAMES3D. The
          chart on this site is drawn from the same data.
        </p>
        <p>
          Forest mix rate of the National Forest Inventory (WSL), Federal Office for the Environment FOEN, Open
          Government Data.
        </p>
      </SheetPart>
      <SheetPart title="Distant mountains">
        <p>
          swissALTIRegio. Bundesamt für Landestopografie swisstopo; Tarquini S., I. Isola, M. Favalli, A. Battistini, G.
          Dotta (2023). TINITALY, a digital elevation model of Italy with a 10 meters cell size (Version 1.1). Istituto
          Nazionale di Geofisica e Vulcanologia (INGV). https://doi.org/10.13127/tinitaly/1.1; DGM Österreich,
          geoland.at; DGM1, Bayerische Vermessungsverwaltung – www.geodaten.bayern.de; DGM1, Baden-Württemberg: LGL,
          www.lgl-bw.de, dl-de/by-2-0; RGEAlti, Institut National de l’information géographique et forestière, données
          originales téléchargées sur https://geoservices.ign.fr/rgealti#telechargement5m, mise à jour du juillet 2023
        </p>
      </SheetPart>
      <SheetPart title="Everything else">
        <p>
          Many rocks, barks and materials are CC0 scans from{" "}
          <a href="https://polyhaven.com" className="font-semibold underline underline-offset-4">Poly Haven</a>. Bird
          calls come from iNaturalist and Freesound. The game lists every author under Credits, and so does{" "}
          <a
            href={`${site.source}/blob/main/App/Resources/Data/Credits.json`}
            className="font-semibold underline underline-offset-4"
          >
            the list in its repository
          </a>.
        </p>
        <p>The typeface is Ysabeau by Christian Thalmann, under the SIL Open Font License.</p>
        <p>Lena and the paddler are invented people.</p>
      </SheetPart>
    </Sheet>
  )
}
