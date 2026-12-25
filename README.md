# alpenglow-landing

The website of [Alpenglow](https://github.com/envoy1084/alpenglow), a quiet kayaking game for the Mac on a real Swiss lake.

The page is one day on the lake. It opens on a warm afternoon, winds back to the morning and ends under the stars, and everything on it is recorded in the game.

## Run it

You need Node 22.19 or later and pnpm.

```sh
pnpm install
pnpm dev      # http://localhost:3000
pnpm check    # format, lint, types, tests and a build
pnpm start    # the finished build
```

`pnpm build` writes plain files to `dist/client`. The site needs no server.

## Settings

Copy `.env.example` to `.env`. Every value is optional and is built into the page.

| Variable                                | What it does                                          |
| --------------------------------------- | ----------------------------------------------------- |
| `VITE_POSTHOG_KEY`, `VITE_POSTHOG_HOST` | Turn analytics on. Without both, PostHog never loads. |
| `VITE_GOOGLE_SITE_VERIFICATION`         | The code of Search Console.                           |

## Analytics

[`SiteEvent.ts`](src/analytics/SiteEvent.ts) lists every event with its properties, as an Effect Schema. `track` accepts nothing else, so a wrong event is a type error. PostHog runs without cookies: switch on **cookieless mode** in the project's settings, or it drops the events. Nothing is sent in development, or when a browser asks for privacy.

## Where things are

| Path           | What it holds                                                        |
| -------------- | -------------------------------------------------------------------- |
| `src/routes`   | The pages                                                            |
| `src/sections` | The parts of the home page, in order of the day                      |
| `src/site`     | Facts about the game and the site, structured data, scroll and clock |
| `src/media`    | The films, and the evening that follows the scroll                   |
| `src/sound`    | The sound of the lake, off until someone switches it on              |

## Deploy

Vercel builds every push to `main`. [`vercel.json`](vercel.json) holds its settings.

The game, films, pictures and sounds are not in git. They live in an R2 bucket, at the address `files` in [`Site.ts`](src/site/Site.ts). The page reads sounds and the frames of the evening with `fetch`, so the bucket's CORS policy must name the site and `http://localhost:3000`.

```sh
rclone copy films r2-portfolio:portfolio/alpenglow/films --s3-no-check-bucket --header-upload "Cache-Control: public, max-age=604800" -P
rclone copy media r2-portfolio:portfolio/alpenglow/media --s3-no-check-bucket --header-upload "Cache-Control: public, max-age=604800" -P
```

Give a changed file a new name, or purge its address in Cloudflare.

## Credits

Survey data © swisstopo. All sources are on the [credits page](https://alpenglow.envoy1084.xyz/credits). The typeface is [Ysabeau](https://github.com/CatharsisFonts/Ysabeau), under the SIL Open Font License.
