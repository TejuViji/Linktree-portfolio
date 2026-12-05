# Linktree Portfolio

A responsive Linktree-style page built with React and Vite. The MVP includes the profile name, selected legacy email and school details, skills, social link buttons, project card, and a light/dark mode toggle. It does not use a backend.

## Requirements

- Node.js 22.12 LTS or another version supported by Vitest 5 (`^22.12.0`, `^24.0.0`, or `>=26.0.0`).
- npm (included with Node.js).

## Install and run

Install dependencies:

```sh
npm install
```

Start the local development preview:

```sh
npm run dev
```

Open the local URL printed by Vite in your browser.

To open the page on a phone connected to the same Wi-Fi network as your computer:

```sh
npm run dev -- --host 0.0.0.0
```

Open the network URL printed by Vite on the phone.

## Tests and production build

Run the Vitest suite:

```sh
npm run test
```

Create a static production build:

```sh
npm run build
```

The output is in `dist/`. No backend or server-side code is required. To preview the build locally, run:

```sh
npm run preview
```

## Updating links

All social, email, and project link labels and destinations are in [`src/data/links.js`](./src/data/links.js). Update them there; the page renders its links from that one file.

The page's visual reference and implementation notes are in [`docs/BUILD.md`](./docs/BUILD.md), and the MVP acceptance criteria are in [`docs/MVP.md`](./docs/MVP.md).
