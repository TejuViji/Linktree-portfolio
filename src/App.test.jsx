import { describe, expect, it } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App.jsx';
import { emailLink, links, projectLinks } from './data/links.js';
import { profile, projects, skills } from './data/profile.js';
import { ThemeProvider } from './theme/ThemeProvider.jsx';

// Groups the profile, link-button, and theme behaviors in the MVP.
describe('Linktree MVP', () => {
  // Verifies the profile, email, and ordered social links render from their data.
  it('renders the profile and configured links in order', () => {
    renderApp();

    expect(screen.getByRole('heading', { level: 1, name: profile.name })).toBeInTheDocument();
    expect(screen.getByText(profile.shortDescription)).toBeInTheDocument();
    expect(screen.getByRole('link', { name: emailLink.label })).toHaveAttribute(
      'href',
      emailLink.href,
    );
    const cvLink = screen.getByRole('link', { name: /download my cv/i });
    expect(cvLink).toHaveAttribute('href', '/Tejas-Vijayagopal-Resume.docx');
    expect(cvLink).toHaveAttribute('download', 'Tejas-Vijayagopal-Resume.docx');

    const sectionNavigation = within(
      screen.getByRole('navigation', { name: 'Section navigation' }),
    );
    const sectionAnchors = [
      ['Profile', '#profile'],
      ['Skills', '#skills'],
      ['Links', '#links'],
      ['Projects', '#projects'],
    ];
    for (const [label, href] of sectionAnchors) {
      expect(sectionNavigation.getByRole('link', { name: label })).toHaveAttribute(
        'href',
        href,
      );
      expect(document.querySelector(href)).toBeInTheDocument();
    }

    const renderedLinks = within(
      screen.getByRole('region', { name: 'Socials' }),
    ).getAllByRole('link');
    expect(renderedLinks).toHaveLength(links.length);

    for (let index = 0; index < links.length; index += 1) {
      expect(renderedLinks[index]).toHaveTextContent(links[index].label);
      expect(renderedLinks[index]).toHaveAttribute('href', links[index].href);
    }

    const skillItems = within(
      screen.getByRole('region', { name: 'My Skills' }),
    ).getAllByRole('listitem');
    expect(skillItems).toHaveLength(skills.length);
    for (let index = 0; index < skills.length; index += 1) {
      expect(skillItems[index]).toHaveTextContent(skills[index]);
    }

    const projectSection = within(
      screen.getByRole('region', { name: 'Projects' }),
    );
    const projectCards = projectSection.getAllByRole('article');
    expect(projectCards).toHaveLength(projects.length);
    expect(
      projectSection.getByRole('link', { name: 'Biobyte' }),
    ).toHaveAttribute('href', projectLinks.biobyte.href);
    expect(
      projectSection.getByRole('link', { name: 'T-Hub' }),
    ).toHaveAttribute(
      'href',
      'https://github.com/TejuViji/T-Hub---New-Tab-Extension',
    );
    expect(
      projectSection.getByRole('link', { name: 'Linktree portfolio' }),
    ).toHaveAttribute(
      'href',
      'https://github.com/TejuViji/Linktree-portfolio',
    );
    expect(
      projectSection.getByText(
        'A W.I.P new tab chrome extension that would have a variety of features, such as switching between preferred search engines at will, an AI wrapper, a to-do list/task bar, brain dump, pomodoro timer, mini games etc. all on a cool interface!',
      ),
    ).toBeInTheDocument();
    expect(
      projectSection.getByText('A simple linktree portfolio for me.'),
    ).toBeInTheDocument();
    expect(within(projectCards[1]).getByText('In progress')).toBeInTheDocument();
    expect(
      within(projectCards[0]).getByText('In progress'),
    ).toBeInTheDocument();
    expect(
      within(projectCards[2]).getByText('Completed'),
    ).toHaveClass('project-status--completed');
  });

  // Verifies the toggle changes the theme and announces its current action.
  it('switches between light and dark themes accessibly', async () => {
    const user = userEvent.setup();
    renderApp();

    const app = screen.getByRole('main');
    const toggle = screen.getByRole('button', { name: 'Switch to dark mode' });

    expect(app).toHaveAttribute('data-theme', 'light');
    expect(toggle).toHaveAttribute('aria-pressed', 'false');

    await user.click(toggle);
    expect(app).toHaveAttribute('data-theme', 'dark');
    expect(toggle).toHaveAttribute('aria-pressed', 'true');
    expect(toggle).toHaveAccessibleName('Switch to light mode');

    await user.click(toggle);
    expect(app).toHaveAttribute('data-theme', 'light');
    expect(toggle).toHaveAttribute('aria-pressed', 'false');
  });

  // Confirms that switching themes leaves the profile and all links available.
  it('keeps profile content and links available in dark mode', async () => {
    const user = userEvent.setup();
    renderApp();

    await user.click(
      screen.getByRole('button', { name: 'Switch to dark mode' }),
    );

    expect(screen.getByRole('heading', { name: profile.name })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: emailLink.label })).toBeInTheDocument();
    expect(screen.getAllByRole('link')).toHaveLength(links.length + 9);
    expect(screen.getByRole('heading', { name: 'Biobyte' })).toBeInTheDocument();
    expect(
      within(screen.getByRole('region', { name: 'My Skills' })).getAllByRole(
        'listitem',
      ),
    ).toHaveLength(skills.length);
  });
});

// Renders the app with its required theme context.
function renderApp() {
  return render(
    <ThemeProvider>
      <App />
    </ThemeProvider>,
  );
}
