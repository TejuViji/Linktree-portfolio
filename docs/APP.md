# Linktree Portfolio App

## Status

The first React version is implemented.
The first-release scope is defined in [MVP.md](./MVP.md); use it as the source of truth for what is in and out of the MVP.
Implementation decisions and verification instructions are in [BUILD.md](./BUILD.md).

## Purpose

Rebuild the class 5 Linktree-style page as a React application, improve the experience, and retain the useful behavior of the original page.

## Product goals

- Present the profile name, selected legacy profile details, skills, social links, and project card in a clear page.
- Preserve the profile and project link labels and destinations.
- Make the page work well on mobile and desktop.
- Provide a usable light/dark theme control.
- Keep the initial rebuild focused; defer optional visual effects.

## Existing page and source notes

The user wants the rebuild to retain the page's profile details and link buttons and to add a dark mode button. A profile photo is not needed.

The files inspected in `docs/old-site/` do not currently show all of those features:

- `index.html` has a profile/introduction area, skills, social-link buttons, and a project card.
- The inspected HTML does not include a dark mode button; add this feature in the React rebuild.
- `main.js` is empty.
- `styles.css` defines a responsive retro/pixel-art appearance, hover effects, visible keyboard focus, and reduced-motion handling.

No photo needs to be sourced or added. The user confirmed that the MVP should include the legacy email/school details, skills list, and project card in addition to the name and social buttons.

## Functional requirements

### Profile

- Show the display name; a profile photo is not required.
- Show the legacy email link and school/class line selected by the user.

### Link buttons

- Preserve the original link labels, destinations, and ordering.
- Keep links clearly identifiable and usable by keyboard, touch, and pointer.
- Do not invent or replace destinations.

### Dark mode

- Provide a visible, operable theme toggle.
- Switching themes must update the page's appearance, not just the button label.
- Make the control accessible to keyboard and assistive-technology users, and communicate the current theme.
- The dark mode button is a confirmed requirement for the React rebuild. Theme defaults and persistence are specified in [BUILD.md](./BUILD.md).

### Existing page content

- Include the legacy skills list and project card as confirmed MVP content.

## Design and experience

- Improve the presentation while retaining the page's personal Linktree/portfolio purpose.
- Match the old page's visual character, using its current retro/pixel-art styling as the reference.
- Ensure layouts adapt to narrow and wide screens.
- Preserve clear focus indicators and respect reduced-motion preferences.
- Avoid making animation or cursor effects necessary to use the page.

## Later ideas (not part of the initial rebuild)

The user is interested in these enhancements for a later phase:

- More expressive animations.
- Smooth transitions.
- A changing/custom cursor.
- A QR code.

These are ideas, not requirements for the first implementation. Revisit them after the React page and its baseline behavior are complete.

## Decisions still open

- Exact styling details within the old page's visual direction.
- Which optional enhancements to prioritize after the baseline rebuild.

## Suggested implementation order

1. Implement the MVP scope in [MVP.md](./MVP.md).
2. Verify each MVP completion criterion, including the 320-pixel phone layout.
3. Consider the later enhancement ideas as a separate phase.
