import { Link } from 'react-router-dom';
import { ROLES } from '../roles/roles.js';
import { getSessionUser } from '../services/sessionStorageAuth.js';

export default function OwnerDashboardBackLink() {
  const user = getSessionUser();

  if (user?.role !== ROLES.owner) {
    return null;
  }

  return (
    <Link className="secondary-action" to="/owner">
      Back to Owner Dashboard
    </Link>
  );
}
