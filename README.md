# Shourya Suthar · Portfolio

A static portfolio built with Astro, TypeScript and React. The project list renders to HTML at build time. The shared header uses a small scroll listener. No API keys, database or sign-in are required.

## Run locally

Use Node 24 and npm. From the repository root, run the following commands.

```sh
npm ci
npm run dev
```

Open the URL printed by Astro. The home page shows the first two entries, the archive at `/projects/` includes every published entry, and each project has its own `/work/<slug>/` page.

## Publish another project

1. Open [src/projects.ts](src/projects.ts). Duplicate an existing object at the end of the `projects` array. The `starters` at the bottom show the optional fields for an app, library or experiment. They stay off the site until you add a completed object to `projects`.
2. Choose a unique, lowercase, hyphenated `slug`. Set the title, category, status, tools and one-sentence summary. Write a short lead and add the technical decisions to `notes`. A change of slug changes the public URL.
3. Add a public `live` or `source` URL when available. Omit unavailable links. Never publish a private repository URL. Edit `profile` at the top of the file for GitHub and Instagram.
4. Place optimized, public-safe WebP files in [public/prints](public/prints). Set `cover.src` to a path like `/prints/new-project.webp`, enter the image’s real pixel width and height, and supply alt text and a caption. The overview crops the center to 8∶5 and the case study keeps the original ratio. The optional `detail` image uses the same fields.
5. Run the checks below. Commit the project data and images together. The shared [Project component](src/components/Project.tsx) and [case-study template](src/pages/work/%5Bslug%5D.astro) generate the new views automatically.

Keep UpGrind and Windows 12 Web first to preserve the two featured slots. To change the printed chart, its caption, the intro, Working Notes or About copy, edit [src/pages/index.astro](src/pages/index.astro). The hero chart uses `upgrind.webp`. Replace it with the same dimensions, or update its width and height in that page. The navigation and footer live in [Shell](src/components/Shell.astro). Color, spacing and radius variables are at the start of [site.css](src/styles/site.css). Each mounted print subtracts its padding from its outer radius for the inner crop.

## Check and preview

```sh
npm run lint
npm run check
npm run build
npx playwright install chromium
npm test
npm run preview
```

Playwright starts the production preview automatically for tests. It exercises the archive and both case studies, scroll and keyboard behavior, reduced motion, frame geometry, navigation and axe checks. Set `CHROMIUM_PATH` to use an installed Chromium binary, or `BASE_URL` to run against a deployed site. Check screenshots at 1440, 768, 390 and 320 pixels after changing typography or imagery.

## Deploy on Vercel

Import this GitHub repository into one Vercel project with the Astro preset, repository root, build command `npm run build` and output folder `dist`. No environment variables are required. Once linked, push a branch for a preview. Merge into `main` to publish. Open the production domain in a signed-out browser and check the home page, archive and both demo links.

## Image sources

The [public UpGrind site](https://upgrind.vercel.app/) supplies its homepage capture, weekly focus example and completed-session example. The numbers illustrate the interface. The Windows image comes from a staged local run of the [public web simulation](https://github.com/immobilesmile70/Windows-12-web). All four images are served locally. DM Sans and Caveat are self-hosted through Fontsource.
