import { emailLink } from '../data/links.js';
import './ProfileDetails.css';

// Shows the email and school details selected from the legacy page.
export default function ProfileDetails() {
  return (
    <div className="profile-details">
      <p>
        <a href={emailLink.href}>{emailLink.label}</a>
      </p>
      <p>Hillsborough High School: Class of 2028</p>
    </div>
  );
}
