# Portfolio App

## Status

This document records the eventual portfolio direction and its phased scope. The first Linktree-style release is implemented; the broader portfolio destination is defined here for a later phase and the current MVP is documented in [MVP.md](./MVP.md).

## Purpose

Create a personal portfolio website that presents the owner's real story, skills, projects, education or experience, and contact options. The site should be clear enough that its author can explain how it works.

## Release phases

### First version

Restore the content from the existing Linktree-style page: the owner's name and short description, school/class and email details, skills list, social link buttons, and Biobyte project. Include the owner-supplied T-Hub and Linktree portfolio details, a colored sticky header with anchor links to the current sections, an accessible light/dark mode toggle, and a layout that works well on phones. Refresh the colors while keeping a colorful pixel-art-inspired style. Do not start the full portfolio sections in this phase.

The first version displays Biobyte, T-Hub, and Linktree portfolio. The owner supplied T-Hub's and Linktree portfolio's titles, descriptions, and GitHub URLs; T-Hub is in progress and Linktree portfolio is completed. The colored header scrolls to Profile, Skills, Links, and Projects. Do not invent technology lists that have not been supplied.

### Later portfolio

The assignment's complete portfolio requirements below are the later destination, not the first release. Add those sections after the first version is complete and the owner is ready to expand it.

## Assignment rules

- Build the website with React and Vite only. Do not use Next.js, a site builder, or a separate plain-HTML website.
- Use an AI coding assistant as part of the development process.
- Use real personal information; do not put sample projects or placeholder copy in the finished site.
- Keep the implementation understandable and explainable.

## Full portfolio requirements (later phase)

- **Header:** links to the page sections and a menu button on phone-sized screens. The menu must be keyboard accessible and expose its expanded state.
- **Hero:** the owner's real name, one concise real introduction, and a prominent contact or CV action.
- **About:** a short first-person introduction based on information supplied or confirmed by the owner.
- **Skills:** real skills, not invented claims.
- **Projects:** at least three real projects. Each needs a title, short description, technologies, and relevant links.
- **Experience and/or education:** include verified entries only.
- **Contact:** email, LinkedIn, and GitHub links, plus a contact form. Do not show a false success message; the form's delivery method must be selected and configured before claiming that a message was sent.
- **CV:** the first version links to the owner's supplied DOCX resume at `public/Tejas-Vijayagopal-Resume.docx`. The assignment requests a visitor-accessible PDF, so replace/export this asset to PDF if that format is required.
- **Footer:** include a simple closing area and relevant personal links.

All section navigation, project links, social links, and calls to action should work. Use semantic HTML, visible keyboard focus, readable contrast, and a layout that works on narrow phones and larger screens.

## Visual direction

Create a colorful, pixel-art-inspired portfolio, taking cues from the previous Linktree clone without copying its exact palette. The refreshed version uses a pale blue/lavender background, a white profile/details card, deep navy ink, and coral, teal, mint, lilac, and golden accents. Keep bold square outlines, offset shadows, a subtle grid, and pixel-style headings paired with readable monospaced body text. The first version uses this style in both light and dark themes.

Keep the visual style lively but make the required information easy to scan. Use responsive layouts, visible focus states, and respect reduced-motion preferences. Design choices are open within this direction; do not add optional features at the expense of the required sections.

## Verified content to review

The first version uses these previously retained details from the existing website:

- Name: Tejas Vijayagopal.
- Education: Hillsborough High School, class of 2028.
- Skills listed: Python, Flask, HTML, and AI-development experiences.
- Existing project: Biobyte, described as a biology education website with interactive simulations; its GitHub link is maintained in `src/data/links.js`.
- The email address, GitHub profile, YouTube, Instagram, and Discord links are maintained in `src/data/links.js`.

The first version uses the retained Biobyte and profile/link details from the previous page, and includes the owner-provided T-Hub and Linktree portfolio descriptions and URLs. Project technologies for T-Hub and Linktree portfolio have not been supplied. No LinkedIn URL was provided. Do not invent missing details.

## Technical direction

- Use the existing React + Vite project and its current JavaScript/JSX toolchain.
- Build the portfolio UI in React components; keep Vite's root `index.html` only as the application mount document.
- Keep styles and content organized with the existing `src/` structure where practical.
- Keep all user link destinations centralized in `src/data/links.js`.
- The first version includes a light/dark theme switch; default to light to match the old page.
- Keep the owner's resume under `public/` so Vite serves it as a static asset; the first-version profile card links to the supplied DOCX.
- No backend or contact-form delivery service has been selected. Do not imply the form is operational until a real submission path is implemented and tested.

## First-version completion criteria

- The page restores the profile name, description, school/class and email details, original skills, social links, and Biobyte project from the archived portfolio, and renders the supplied T-Hub and Linktree portfolio details.
- The colored header links to each current section and scrolls to the matching content.
- All email, social, and project destinations are maintained in one link data file.
- An accessible theme toggle changes the whole page between readable light and dark appearances.
- The layout and controls work on phones and larger screens, without horizontal scrolling or clipped content.
- The colorful pixel-art-inspired appearance uses a refreshed palette and a white profile/details card.
- Focused tests and the production build pass.

## Later-phase completion criteria

- Add a collapsible phone menu, About, Skills, at least three real projects, Experience and/or Education, Contact links and form, Footer, and a PDF version of the CV if needed for the assignment.
- Add owner-confirmed technologies to project cards when supplied.
- Add optional animations and a custom cursor only when requested after the core portfolio is complete.