import { describe, expect, it } from 'vitest';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import App from './App.jsx';
import { emailLink, links, projectLink } from './data/links.js';

// Groups the core profile, link, and theme behaviors.
describe('Linktree MVP', () => {
  // Verifies the profile and every centralized link render correctly.
  it('renders the profile name and configured link destinations', () => {
    render(<App />);

    expect(
      screen.getByRole('heading', { name: 'Tejas Vijayagopal' }),
    ).toBeInTheDocument();
    expect(screen.getByText('Hillsborough High School: Class of 2028')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: emailLink.label })).toHaveAttribute(
      'href',
      emailLink.href,
    );

    const socialLinks = within(
      screen.getByRole('region', { name: 'Socials' }),
    ).getAllByRole('link');
    expect(socialLinks).toHaveLength(links.length);

    // Checks every rendered anchor against the single source of link data.
    links.forEach((link) => {
      expect(
        within(screen.getByRole('region', { name: 'Socials' })).getByRole(
          'link',
          { name: link.label },
        ),
      ).toHaveAttribute('href', link.href);
    });

    expect(
      screen.getByRole('link', { name: projectLink.label }),
    ).toHaveAttribute('href', projectLink.href);
    expect(
      screen.getByText('A biology educational website with interactive simulations.'),
    ).toBeInTheDocument();
    expect(screen.getByText('In progress')).toBeInTheDocument();

    const skillItems = within(screen.getByRole('list')).getAllByRole('listitem');
    expect(skillItems).toHaveLength(4);
    for (const skill of [
      'Python',
      'Flask',
      'HTML',
      'AI-development experiences',
    ]) {
      expect(screen.getByText(skill)).toBeInTheDocument();
    }
  });

  // Verifies the toggle changes the theme and exposes its pressed state.
  it('switches between light and dark themes', async () => {
    const user = userEvent.setup();
    render(<App />);

    const app = screen.getByRole('main');
    const toggle = screen.getByRole('button', { name: 'Dark mode' });

    expect(app).toHaveAttribute('data-theme', 'light');
    expect(toggle).toHaveAttribute('aria-pressed', 'false');

    await user.click(toggle);
    expect(app).toHaveAttribute('data-theme', 'dark');
    expect(toggle).toHaveAttribute('aria-pressed', 'true');

    await user.click(toggle);
    expect(app).toHaveAttribute('data-theme', 'light');
    expect(toggle).toHaveAttribute('aria-pressed', 'false');
  });

  // Confirms that theme changes do not remove the profile or its links.
  it('keeps the profile and links available in both themes', async () => {
    const user = userEvent.setup();
    render(<App />);

    await user.click(screen.getByRole('button', { name: 'Dark mode' }));

    expect(
      screen.getByRole('heading', { name: 'Tejas Vijayagopal' }),
    ).toBeInTheDocument();
    expect(screen.getAllByRole('link')).toHaveLength(links.length + 2);
  });
});
