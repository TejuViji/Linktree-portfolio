# Linktree Clone MVP

## Status

The first React version is implemented. This document defines its scope and completion criteria.

## Build now

Create a React page that keeps the selected content from the legacy site:

- Profile name, email link, and school/class line.
- Skills list.
- Existing social link buttons, preserving their labels, destinations, and order.
- Existing project card with its title, status, description, and project link.
- A dark mode button that switches the page between light and dark appearances.
- A responsive layout that looks good and works well on phones.

A profile photo is not needed. Keep new sections and unrelated content out of this version.

## Later

After the MVP is complete, consider adding:

- Animations and richer motion.
- A changing/custom cursor.
- A QR code.

These are explicitly outside this version.

## How to tell it is done

- The page is implemented in React and displays the profile details, skills, social links, and project content listed above.
- All social, email, and project links have the correct labels and destinations; every URL is maintained in `src/data/links.js`.
- The dark mode button visibly switches the page's color theme, and text and controls remain readable in both themes.
- At a 320-pixel-wide phone viewport, content fits without horizontal scrolling, clipping, or overlapping; link buttons are easy to tap.
- The page remains usable with keyboard navigation and shows a visible focus indicator.
- No photo, animation, custom cursor, QR code, or unrequested content is required for this MVP.

## Scope note

The inspected `docs/old-site/` source contains the profile details, skills, social buttons, and project card, but no dark mode control or profile photo. The user confirmed that the legacy email/school details, skills, and project content should be included.
