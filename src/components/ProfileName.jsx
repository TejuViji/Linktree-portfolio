import './ProfileName.css';
import ProfileDetails from './ProfileDetails.jsx';

// Displays the profile name and its selected legacy details.
export default function ProfileName() {
  return (
    <header className="profile-card">
      <h1 className="profile-name">Tejas Vijayagopal</h1>
      <ProfileDetails />
    </header>
  );
}
