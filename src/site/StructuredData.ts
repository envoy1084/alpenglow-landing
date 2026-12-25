/** What search engines read about the game: one graph in the vocabulary of schema.org. */
import { launchFilm } from "../media/Clips.ts"
import { questions } from "./Questions.ts"
import { release } from "./Release.ts"
import { absolute, site } from "./Site.ts"

const author = { "@type": "Person", "@id": `${site.author.url}/#person`, name: site.author.name, url: site.author.url }

export const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": absolute("/#site"),
      url: absolute("/"),
      name: site.name,
      description: site.description,
      inLanguage: "en",
      publisher: { "@id": author["@id"] }
    },
    author,
    {
      "@type": ["VideoGame", "SoftwareApplication"],
      "@id": absolute("/#game"),
      name: site.name,
      url: absolute("/"),
      description: site.description,
      image: [absolute("/media/og.jpg"), absolute("/media/stills/hero-wide-1600.jpg")],
      genre: ["Kayaking", "Simulation", "Exploration"],
      gamePlatform: "macOS",
      operatingSystem: "macOS 15 or later",
      processorRequirements: "Apple silicon",
      memoryRequirements: "16 GB",
      storageRequirements: "5 GB",
      applicationCategory: "GameApplication",
      playMode: "SinglePlayer",
      softwareVersion: release.version,
      datePublished: release.date,
      fileSize: release.size,
      inLanguage: "en",
      isAccessibleForFree: true,
      ...(release.downloadUrl === undefined ? {} : { downloadUrl: release.downloadUrl }),
      author: { "@id": author["@id"] },
      contentLocation: {
        "@type": "Place",
        name: "Lake Brienz, Bernese Oberland, Switzerland",
        geo: { "@type": "GeoCoordinates", latitude: 46.7286, longitude: 7.9672 }
      },
      offers: { "@type": "Offer", price: "0", priceCurrency: "EUR", availability: "https://schema.org/InStock" },
      trailer: { "@id": absolute("/#film") }
    },
    {
      "@type": "VideoObject",
      "@id": absolute("/#film"),
      name: "Alpenglow: one day on Lake Brienz in one minute",
      description:
        "Boathouse doors open at dawn, a kayak crosses the lake through mist, sun and rain, and the stars come out. Everything is recorded in the game.",
      thumbnailUrl: absolute(`/media/stills/${launchFilm.poster}-1600.jpg`),
      contentUrl: absolute(launchFilm.h264),
      uploadDate: `${release.date}T12:00:00+01:00`,
      duration: "PT1M3S"
    },
    {
      "@type": "FAQPage",
      "@id": absolute("/#questions"),
      mainEntity: questions.map(({ answer, question }) => ({
        "@type": "Question",
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer }
      }))
    }
  ]
}
