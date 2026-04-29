import { ROLES } from '../roles/roles.js';
import { getSessionUser } from '../services/sessionStorageAuth.js';

export default function OwnerViewingNotice() {
  const user = getSessionUser();

  if (user?.role !== ROLES.owner) {
    return null;
  }

  return (
    <p className="owner-viewing-notice">Viewing manager tools as owner</p>
  );
}
