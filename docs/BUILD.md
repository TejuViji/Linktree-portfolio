# Linktree Clone Build Guide

## Status and source of truth

This guide documents the implementation and verification of the first React version.

- [MVP.md](./MVP.md) defines the product scope and acceptance criteria.
- This guide defines the tools, file organization, implementation conventions, and verification steps.
- Use the checked-in `docs/old-site/` page as the design/content reference. Copied prompt details are not proof that a feature exists. The inspected page has no profile photo, social icon set, or dark-mode control.

## What to build

Build only the MVP:

- The profile name.
- The selected email and school/class details.
- The legacy skills list.
- The old page's link buttons, preserving their labels, destinations, and order.
- The legacy project card, including its project link.
- A working light/dark mode button.
- A responsive layout that looks good on phones as well as laptop screens.

Match the existing page's visual character using `docs/old-site/styles.css` as the reference: warm light background, grid texture, bold outlined cards, colored link buttons, pixel-style headings, and clear hover/focus states. Adapt the layout for phone widths without adding unrelated sections.

Do not add a profile photo or unrelated content. The user confirmed the legacy skills and project content for this version. The inspected source has no social icons; use `react-icons` for the moon/sun indicator on the new theme toggle only, and do not invent social icons based on copied prompts.

## Technical decisions

- **UI:** React with Vite.
- **Language:** Plain JavaScript and JSX; do not use TypeScript.
- **Package manager:** npm, with `package-lock.json` checked in.
- **Icons:** `react-icons` for the moon/sun indicator on the theme toggle; do not add unrequested social icons.
- **Tests:** Vitest 5.x with React Testing Library and jsdom.
- **Runtime:** Use Node.js 22.12 LTS or another Node release supported by Vitest 5. Vitest 5's published engine range includes `^22.12.0`, `^24.0.0`, and `>=26.0.0`.
- **Platform:** Develop and verify in current browsers on macOS and Windows, with both laptop and phone-sized layouts.
- **Backend:** None. No API, database, account system, or server-side code. Vite's local development server is only for local preview; the production build is static files in `dist/`.
- **Theme:** Start in light mode to match the old page. Keep the toggle state for the current page session; cross-visit persistence is not required for the MVP. Apply the theme consistently to the page and expose the current toggle state accessibly (for example, with `aria-pressed`).

## Suggested project structure

Keep UI components and their styles separate. Keep all link records in the single `src/data/links.js` file.

```text
index.html
vite.config.js
package.json
README.md
src/
  main.jsx
  App.jsx
  App.css
  index.css
  components/
    ProfileName.jsx
    ProfileName.css
    ProfileDetails.jsx
    ProfileDetails.css
    SkillsList.jsx
    SkillsList.css
    LinkButtons.jsx
    LinkButtons.css
    LinkButton.jsx
    LinkButton.css
    ThemeToggle.jsx
    ThemeToggle.css
    ProjectCard.jsx
    ProjectCard.css
  data/
    links.js
  test/
    setup.js
  App.test.jsx
```

Responsibilities:

- `main.jsx`: mount the React app and load global CSS.
- `App.jsx`: compose the profile details, skills, link buttons, project card, and theme toggle.
- `ProfileName.jsx`: render the existing profile name and compose its details.
- `ProfileDetails.jsx`: render the selected legacy email and school/class details.
- `SkillsList.jsx`: render the legacy skills list.
- `LinkButtons.jsx`: read the central link data and render the buttons.
- `LinkButton.jsx`: render one accessible link button.
- `ThemeToggle.jsx`: expose the theme control and update the current theme.
- `ProjectCard.jsx`: render the legacy project title, status, description, and project link.
- `links.js`: the only source of all link labels and destinations, including social, email, and project links. Use records with stable IDs, labels, and `href` values. Copy the real values from the old page; do not invent or duplicate them elsewhere.
- CSS files: keep global resets/theme colors in `index.css`, page layout in `App.css`, and component-specific rules in the matching component CSS files.
- `App.test.jsx` and `test/setup.js`: focused automated checks and their shared test setup.

If implementation reveals a need for a small shared helper or asset, add it only where it supports an MVP requirement; keep the link data centralized.

## Code and comment conventions

- Put each React component in its own file.
- Add a short comment immediately above every function describing what it does. This includes components, event handlers, helpers, and test callbacks.
- Add short comments at important integration points, such as applying the theme and mapping centralized link data into buttons.
- Keep comments explanatory and brief; do not add line-by-line narration.
- Use semantic HTML, accessible names for controls, visible keyboard focus, and appropriate link destinations.

## Setup and run commands

Create the Vite React app at the repository root, retaining the existing `docs/` folder and `LICENSE`. Replace the starter `README.md` with the project-specific run guide described below.

```sh
npm create vite@latest . -- --template react
npm install
npm install react-icons
npm install -D vitest@^5 @testing-library/react @testing-library/user-event @testing-library/jest-dom jsdom
npm run dev
```

The commands work in macOS Terminal and Windows PowerShell when Node.js/npm are installed. If the Vite scaffolder reports that the directory is not empty, continue without deleting existing project documentation or the license.

Configure Vitest to use the jsdom environment and the shared test setup file. Add these npm scripts:

- `dev`: start Vite for local development.
- `build`: create the static production build.
- `preview`: preview the production build locally.
- `test`: run the Vitest suite once (`vitest run`).
- `test:watch`: run Vitest in watch mode.

## README requirements

The repository-root `README.md` must tell a new contributor:

1. What the Linktree clone is and which features are in the MVP.
2. The Node.js/npm prerequisites (including the supported Node version for Vitest 5).
3. How to install dependencies with `npm install`.
4. How to start the local page with `npm run dev` and open the printed local URL. For a physical phone on the same Wi-Fi, include the `npm run dev -- --host 0.0.0.0` command and use Vite's printed network URL.
5. How to run tests with `npm run test` and build with `npm run build`.
6. That the app has no backend and the production output is static in `dist/`.
7. Where the centralized social, email, and project link data lives (`src/data/links.js`).

## Tests and feature checks

### Automated tests

Add a few focused tests that verify behavior, not styling implementation details:

- The profile details, skills, social links, and project content render; every link has the expected label and `href`.
- Activating the theme button changes the active theme and its accessible pressed/state indication.
- Both theme states keep the rendered controls and link text present.

Use Vitest 5, React Testing Library, `user-event`, `jest-dom`, and jsdom. Run the tests with:

```sh
npm run test
```

### Manual checks

1. Run `npm run dev`; confirm the page opens in a laptop browser on macOS and Windows. For an actual phone check, run `npm run dev -- --host 0.0.0.0`, connect the phone to the same Wi-Fi, and open Vite's network URL.
2. Compare the page with `docs/old-site/`: confirm the selected profile details, skills, link labels/destinations/order, project content, and visual character are retained. Confirm no photo or unrequested social icons were added.
3. Activate every social, email, and project link and confirm it opens its intended destination.
4. Toggle dark mode on and off; confirm the whole page changes theme and text, buttons, and focus states remain readable.
5. Use browser responsive tools at 320 px, 375 px, and 768 px widths. Confirm there is no horizontal scrolling, clipping, overlap, or unusably small link button.
6. Tab through the controls and links; confirm a visible focus indicator and that the theme button works from the keyboard.
7. Run `npm run test` and `npm run build`; both must complete successfully.
8. Optionally run `npm run preview` and verify the built static page loads without a backend.

## Completion

The build is complete when all criteria in [MVP.md](./MVP.md) pass, the automated tests and production build succeed, and the README contains the run instructions above.

## Later work (not part of this build)

Do not implement animations, extra motion, a changing/custom cursor, or a QR code in this version. Revisit these only after the MVP is complete.
