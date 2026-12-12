# Tejas Vijayagopal - Linktree

A responsive Linktree-style page built with React and Vite. It restores the archived profile name, school/class details, email, skills, social links, and Biobyte project, and adds the supplied T-Hub and Linktree portfolio details. It includes a colorful section-navigation header, accessible light/dark mode toggle, and a phone-friendly layout, with a refreshed pixel-art-inspired palette.

The Projects section includes Biobyte, T-Hub (in progress), and Linktree portfolio (completed) with the descriptions and GitHub links provided. Technology lists can be added when supplied. Download the supplied resume from the CV box below the email in the profile card.

## Requirements

- Node.js `^22.12.0`, `^24.0.0`, or `>=26.0.0`.
- npm, included with Node.js.

## Install and run

Install the project's dependencies:

```sh
npm install
```

Start the local development server:

```sh
npm run dev
```

Open the local URL printed by Vite in your browser.

To open the page on a phone connected to the same Wi-Fi network as your computer:

```sh
npm run dev -- --host 0.0.0.0
```

Open the network URL printed by Vite on the phone. On Windows, use PowerShell; on macOS, use Terminal. Allow the development server through the computer's firewall for the private network if needed.

## Tests and production build

Run the Vitest suite:

```sh
npm run test
```

Create a static production build:

```sh
npm run build
```

The production files are written to `dist/`. Preview that build locally with:

```sh
npm run preview
```

## Updating profile and links

The profile name and short description are in [`src/data/profile.js`](./src/data/profile.js). All active link labels and destinations are centralized in [`src/data/links.js`](./src/data/links.js).

The first-version scope and future work are documented in [`docs/MVP.md`](./docs/MVP.md), with implementation and verification instructions in [`docs/BUILD.md`](./docs/BUILD.md).
