# Daniel Oppong-Boah's portfolio

A static portfolio built with React, TypeScript, Vite, Tailwind CSS, and shadcn/ui.

## Run locally

With Node.js 24 and npm installed:

```sh
npm ci
npm run dev
```

Open the URL printed by Vite. To check the production build, run `npm run build` followed by `npm run preview`.

## Update content

Edit [`src/content/portfolio.ts`](src/content/portfolio.ts) to update projects, experience, education, skills, and contact details. Add entries to a project's optional `links` array with a `label` and `url` for each demo or repository. The links appear in the project details.

## Continuous integration

The **Portfolio CI** workflow runs on branch pushes and pull requests into `main`. It installs dependencies from the lockfile, type-checks and builds the app, then runs Chromium against the production build under a test subdirectory. The smoke tests cover the home portrait, project details, direct section links, and mobile contact navigation.

To run the same checks locally:

```sh
npm ci
npm run build
npx playwright install --with-deps --only-shell chromium
npm run test:smoke
```

## Deployment artifact

Open a successful **Actions → Portfolio CI** run and download **portfolio-dist** from **Artifacts**. Extract the archive and upload its contents to your static host, with `index.html` alongside `assets/`. The app uses relative asset URLs and hash links so you can serve the same files at a domain root or in a subdirectory.
