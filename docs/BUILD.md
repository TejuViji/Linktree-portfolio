# Linktree-Style MVP Build Guide

## Status and scope

This guide describes the first implementation phase defined in [MVP.md](./MVP.md), with the broader destination in [APP.md](./APP.md). The first-version app has been implemented in the repository root; the broader portfolio remains later work.

The first version is intentionally small:

- The owner's name, short description, school/class and email details.
- The skills list from the archived page.
- Existing link buttons.
- Three project cards: Biobyte, T-Hub, and Linktree portfolio. Use supplied project details; mark T-Hub in progress and Linktree portfolio completed.
- A colored sticky navigation header with links to Profile, Skills, Links, and Projects.
- An accessible light/dark mode toggle.
- A polished phone layout that also works on laptops.

The full portfolio sections, animations, and a custom cursor remain later work. Do not invent technology lists for projects when they have not been supplied.

## Technical decisions

- **Framework:** React with Vite only. Keep the root `index.html` as the Vite mount document, not a standalone site.
- **Language:** plain JavaScript and JSX; no TypeScript.
- **Package manager:** npm, using the existing `package-lock.json`.
- **Platforms:** current browsers on laptops and phones, on macOS and Windows. Use the same app and commands across platforms.
- **Content:** use the retained profile, school/class, skills, links, and Biobyte project details from the previous portfolio. Use the exact new description and T-Hub/Linktree portfolio details and URLs supplied by the owner; do not invent missing details.
- **Links:** keep every link-button label and destination in `src/data/links.js`. Components read and render this data; do not duplicate URLs in components.
- **Theme:** use a light theme by default and an accessible toggle for dark mode. Theme state only needs to last for the current page session.
- **Visual design:** follow the colorful pixel-art-inspired style of the previous Linktree clone, but refresh its palette. Use a pale blue/lavender background, a white profile/details card, deep navy ink, coral/teal/mint/lilac/golden accents, square outlines, offset shadows, and readable pixel/monospace typography.
- **Project content:** render Biobyte, T-Hub, and Linktree portfolio using the supplied titles, descriptions, statuses, and URLs. T-Hub is in progress and Linktree portfolio is completed. Do not invent technologies for T-Hub or Linktree portfolio.
- **Later features:** About/Experience sections, a collapsible phone menu, contact form, footer/CV work, animations, and a custom cursor are out of scope for the first implementation.

## Target structure for this phase

Keep each component, hook, theme concern, and test in a clear file. This target organization is implemented in the repository root.

```text
index.html
public/
  Tejas-Vijayagopal-Resume.docx  # owner-provided resume for the profile CV box
src/
  App.jsx
  App.css
  main.jsx
  index.css
  App.test.jsx
  components/
    ProfileHeader.jsx
    ProfileHeader.css
    SectionNavigation.jsx
    SectionNavigation.css
    SkillsList.jsx
    SkillsList.css
    LinkButton.jsx
    LinkButton.css
    LinkButtons.jsx
    LinkButtons.css
    ProjectCard.jsx
    ProjectCard.css
    ProjectsSection.jsx
    ProjectsSection.css
    ThemeToggle.jsx
    ThemeToggle.css
  data/
    profile.js                   # profile, education, skills, project copy
    links.js                     # the only source of link labels and URLs
  hooks/
    useTheme.js                  # theme state and toggle behavior
  theme/
    ThemeProvider.jsx
    themes.css                   # light/dark design tokens
  test/
    setup.js
README.md
```

The app now follows this structure. React component filenames use PascalCase. The archived pre-reset snapshot is excluded from Vitest discovery so only active application tests run.

## File responsibilities

- **`index.html`:** contain only the document metadata, React mount element, and Vite module entry.
- **`main.jsx`:** import global CSS, wrap the app in `ThemeProvider`, and mount React.
- **`App.jsx`:** compose profile, skills, link buttons, project card, and theme toggle; avoid putting link data or theme rules here.
- **`ProfileHeader.jsx`:** show the owner's name, short description, school/class detail, and email link in a white card.
- **`SectionNavigation.jsx`:** provide colored anchor links to the profile, skills, links, and projects sections.
- **`SkillsList.jsx`:** render the four archived skills and the three added skills: React, Vite, and CSS.
- **`LinkButtons.jsx`:** read the centralized link list and render one `LinkButton` per record.
- **`LinkButton.jsx`:** render one accessible anchor with the correct label and destination.
- **`ProjectCard.jsx`:** render a project card with supplied details and an optional status.
- **`ProjectsSection.jsx`:** render all three project cards from the project data.
- **`ThemeToggle.jsx`:** provide a clearly named button whose accessible state reflects the active theme.
- **`profile.js`:** hold the name, description, skills, education, and all project copy, including T-Hub's in-progress status.
- **`links.js`:** hold email, social, and all three project URLs. Keep the four social buttons in their original order.
- **`useTheme.js` and `ThemeProvider.jsx`:** keep theme state and switching logic out of presentation components.
- **`themes.css`:** define shared CSS custom properties for both light and dark themes. Use the refreshed palette in light mode and ensure readable contrast in dark mode.
- **`index.css`:** define reset/base typography, visible focus styles, and reduced-motion defaults.
- **`App.css` and component CSS:** style the page and its components responsively, using the archived visual direction without copying the old static HTML.
- **`App.test.jsx`:** cover the MVP behavior described in the testing section.
- **`test/setup.js`:** retain shared Vitest and Testing Library setup.

## Implementation sequence

1. Use the owner's supplied short-description sentence and preserve the existing profile facts and verified link labels/destinations.
2. Add colored anchor navigation and matching section IDs so each header link scrolls to its target.
3. Refactor the current app into the target structure while keeping its Vite entry point and npm scripts working.
4. Implement the white profile/details card, preserved skills, social link buttons, and all three project cards with owner-supplied content.
5. Add the light/dark theme provider, refreshed CSS tokens, and accessible toggle; default to light.
6. Apply the mobile-first layout and updated pixel-art visual cues.
7. Add focused tests and update the README with accurate MVP instructions.
8. Run the tests and production build, then complete the manual checks below.

## Comments and code style

- Use plain JavaScript/JSX and follow the existing project formatting.
- Put each component and hook in its own file.
- Add a short comment immediately above every function explaining its purpose. This includes React components, hooks, event handlers, helpers, and test callbacks.
- Add concise comments at important integration points, such as mounting React, wrapping the app in the theme provider, mapping centralized link data into buttons, and applying theme attributes.
- Comments should explain intent, not narrate obvious syntax.
- Use semantic HTML, accessible names, keyboard support, and visible focus indicators.

## Dependencies and commands

The existing project already includes React, Vite, Vitest 5, React Testing Library, `user-event`, `jest-dom`, and jsdom. Reuse the current dependencies and scripts; do not add packages unless implementation demonstrates a specific need.

Use a Node.js release supported by the project: `^22.12.0`, `^24.0.0`, or `>=26.0.0`. npm is included with Node.js.

From the project root:

```sh
npm install
npm run dev
npm run test
npm run build
```

To preview on a phone connected to the same Wi-Fi as the development computer:

```sh
npm run dev -- --host 0.0.0.0
```

Open the network URL printed by Vite on the phone. On macOS and Windows, run the commands in Terminal or PowerShell. Ensure the computer firewall permits the development server on the private network.

## README requirements

Update the root `README.md` when implementing the MVP. Explain:

1. That this is a React + Vite Linktree-style MVP with the preserved profile, skills, link buttons, three projects, dark mode, and responsive phone layout.
2. That the colored header links to the profile, skills, links, and projects sections.
3. Node.js/npm prerequisites.
4. `npm install` and `npm run dev`, including how to open Vite's local URL.
5. The `npm run dev -- --host 0.0.0.0` phone-preview command and how to use Vite's network URL.
6. How to run `npm run test` and `npm run build`.
7. That T-Hub and Linktree portfolio use the details supplied by the owner, their technology lists are not yet provided, and the supplied DOCX resume is downloadable from the profile card.
8. Where profile, skills, and project copy and all link destinations are maintained (`src/data/profile.js` and `src/data/links.js`).

## Automated tests

Use Vitest version 5, React Testing Library, `user-event`, `jest-dom`, and jsdom. Add a few focused tests that verify behavior, not CSS implementation details:

- The profile name, school/class detail, email, skills, and Biobyte project render from the retained portfolio content.
- Each navigation link targets its matching page section.
- Every configured link button renders with its expected label and `href`, and the links stay in configured order.
- All three project cards render their supplied descriptions and configured project URLs; T-Hub displays its in-progress status and Linktree portfolio displays its completed status.
- Clicking the theme toggle changes the whole app between light and dark and updates its accessible state; toggling back restores light mode.
- Profile content and all links remain available in either theme.

Run the suite with:

```sh
npm run test
```

## Manual feature checks

1. **Laptop browsers:** on macOS and Windows, run `npm run dev`, open Vite's local URL, and confirm the page renders.
2. **Phone access:** run Vite with `--host 0.0.0.0`, open its printed network URL on a phone using the same Wi-Fi, and confirm the page loads.
3. **Profile card:** confirm the white card contains the name, short description, school/class, and email link.
4. **Navigation:** activate each colored header link and confirm it scrolls to Profile, Skills, Links, or Projects; confirm the header remains visible while scrolling.
5. **Skills/projects:** confirm all seven skills and all three project titles, descriptions, and links render. Confirm T-Hub is marked in progress, Linktree portfolio is marked completed, and no unprovided technologies are invented.
6. **Links:** compare every button's label, destination, and order with `src/data/links.js`; activate each link and verify its intended destination.
7. **Dark mode:** use the toggle by mouse, touch, and keyboard. Confirm the entire page changes, the accessible state changes, and text, buttons, and focus states remain readable.
8. **Phone layout:** inspect at 320 px and 375 px widths, then at laptop width. Confirm no horizontal scrolling, clipping, overlap, or controls that are too small to use.
9. **Keyboard/accessibility:** tab through the controls and links; confirm each has a meaningful accessible name and a visible focus indicator.
10. **Regression:** run `npm run test` and `npm run build`; both must pass.

## Later work

Only after this MVP is complete and the user asks, expand toward the full portfolio requirements in [APP.md](./APP.md). Add project technologies only after the owner supplies them. Animations and a custom cursor are also later optional ideas.
