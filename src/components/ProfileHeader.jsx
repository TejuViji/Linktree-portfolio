import { emailLink } from '../data/links.js';
import { profile } from '../data/profile.js';
import './ProfileHeader.css';

// Displays the owner's profile details, email, and resume download.
export default function ProfileHeader() {
  return (
    <header className="profile-card" id="profile">
      <h1 className="profile-name">{profile.name}</h1>
      <p className="profile-description">{profile.shortDescription}</p>
      <a className="profile-email" href={emailLink.href}>
        {emailLink.label}
      </a>
      <div className="profile-cv-box">
        <span className="profile-cv-label">My CV</span>
        <a
          className="profile-cv-link"
          href="/Tejas-Vijayagopal-Resume.docx"
          download="Tejas-Vijayagopal-Resume.docx"
        >
          Download my CV <span className="profile-cv-format">DOCX</span>
        </a>
      </div>
    </header>
  );
}
