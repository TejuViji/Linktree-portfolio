import './LinkButton.css';

// Displays one configured destination as a keyboard-accessible link button.
export default function LinkButton({ link }) {
  return (
    <a className="link-button" href={link.href}>
      {link.label}
    </a>
  );
}
