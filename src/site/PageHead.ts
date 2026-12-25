import { absolute, site } from "./Site.ts"

interface PageHeadOptions {
  readonly path: string
  readonly title: string
  readonly description: string
}

/** The head of one page: title, description, address, and how it looks when someone shares it. */
export const pageHead = ({ description, path, title }: PageHeadOptions) => ({
  meta: [
    { title },
    { name: "description", content: description },
    { property: "og:type", content: "website" },
    { property: "og:site_name", content: site.name },
    { property: "og:locale", content: site.locale },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:url", content: absolute(path) },
    { property: "og:image", content: absolute("/media/og.jpg") },
    { property: "og:image:width", content: "1200" },
    { property: "og:image:height", content: "630" },
    {
      property: "og:image:alt",
      content: "A paddler in a kayak faces the sunrise on Lake Brienz, under the word Alpenglow"
    },
    { name: "twitter:card", content: "summary_large_image" }
  ],
  links: [{ rel: "canonical", href: absolute(path) }]
})
