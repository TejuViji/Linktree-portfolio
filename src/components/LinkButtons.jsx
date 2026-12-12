import { links } from '../data/links.js';
import LinkButton from './LinkButton.jsx';
import './LinkButtons.css';

// Renders the configured social links in their original order.
export default function LinkButtons() {
  return (
    <section className="link-section" id="links" aria-labelledby="links-title">
      <h2 className="section-title" id="links-title">
        Socials
      </h2>
      <div className="link-list">
        {links.map(renderLink)}
      </div>
    </section>
  );
}

// Converts one centralized link record into a button.
function renderLink(link) {
  return <LinkButton key={link.id} link={link} />;
}
