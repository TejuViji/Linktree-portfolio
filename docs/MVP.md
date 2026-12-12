# First-Version MVP

Status: implemented in the repository root. The full portfolio remains later work.

## What we build now

Keep the first release focused on the existing Linktree-style page:

- A colored, sticky header with links that scroll to the Profile, Skills, Links, and Projects sections.
- The owner's confirmed name and one short, real description.
- The archived school/class detail and email link.
- The original skills list.
- The owner's existing link buttons, with their real labels, destinations, and order kept in one link data file.
- Three project cards: Biobyte, T-Hub, and Linktree portfolio. Use the supplied titles, descriptions, and GitHub links; show T-Hub as in progress and Linktree portfolio as completed.
- A distinct, colorful CV mini-box below the email with a download link to the owner's supplied DOCX resume.
- An accessible light/dark mode toggle. Start in light mode to match the old page; toggling changes the whole page and persists only for the current page session.
- A polished phone layout that also works on laptop screens.
- A refreshed pixel-art-inspired style with a pale blue/lavender background, a white profile card, coral and teal accents, bold outlines, offset shadows, and readable text.

Use the React + Vite app, plain JavaScript/JSX, and npm. Keep the existing links centralized in `src/data/links.js`. Do not invent personal content or destinations.

The first version restores Biobyte from the old portfolio and uses the owner-supplied T-Hub and Linktree portfolio information. Technology lists for the latter two projects have not been supplied; do not invent them.

| Project | Content |
| --- | --- |
| Biobyte | Archived title, description, in-progress status, and GitHub link. |
| T-Hub | Owner-provided title, description, GitHub link, and in-progress status. Technologies not provided. |
| Linktree portfolio | Owner-provided title, description, and GitHub link; completed. Technologies not provided. |

## What comes later

After the first version is complete, expand toward the full portfolio assignment:

- A collapsible phone navigation menu for the full assignment.
- About, Skills, Experience and/or Education sections.
- Complete the three existing project cards with owner-confirmed technologies when provided.
- Contact links and a contact form.
- Footer and the owner's real CV PDF.
- Animations and a custom cursor, only if requested.

Do not implement these later sections or optional effects as part of this first-version MVP. The assignment's PDF CV requirement can be completed later if a PDF version is needed.

## How to tell it is done

- The page renders the profile, school/class and email details, skills, all three project cards, and every existing link button with the intended label, destination, and order.
- Colored header links scroll to the Profile, Skills, Links, and Projects sections; the header stays visible while scrolling.
- A distinct CV mini-box appears below the email and downloads the supplied DOCX resume.
- T-Hub is marked in progress; each project card uses its supplied description and GitHub destination.
- Linktree portfolio is marked completed with a green status box.
- The theme button works by mouse, touch, and keyboard, reports its state accessibly, and switches all page surfaces and text between readable light and dark themes.
- The first render uses the light theme. Theme state does not need to persist after the page session.
- At 320 px, 375 px, and common laptop widths, there is no horizontal scrolling, clipping, overlap, or unusably small control.
- Buttons, links, and theme controls have visible keyboard focus and clear accessible names.
- The design is pixel-art inspired but uses the refreshed palette and a white profile card.
- No invented project technologies or details are shown.
- Focused Vitest 5 tests pass, and `npm run build` succeeds.

## Verification checklist

1. Run `npm run dev` and inspect the page in a laptop browser on macOS and Windows.
2. Run `npm run dev -- --host 0.0.0.0` and open Vite's printed network URL on a phone on the same Wi-Fi.
3. Check the email, social, and all three project destinations against `src/data/links.js`, including the original social-link order.
4. Use the colored header links to navigate to each section.
5. Toggle light/dark with mouse and keyboard; check `aria-pressed` or an equivalent state and verify contrast in both themes.
6. Use responsive browser tools at 320 px, 375 px, and laptop width; check that no content overflows.
7. Tab through the page and verify focus is visible.
8. Run `npm run test` and `npm run build`.
