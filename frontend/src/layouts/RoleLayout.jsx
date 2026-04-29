import { Link, Outlet, useNavigate } from 'react-router-dom';
import { clearSessionUser } from '../services/sessionStorageAuth.js';

export default function RoleLayout() {
  const navigate = useNavigate();

  function handleLogout() {
    clearSessionUser();
    navigate('/');
  }

  return (
    <main className="role-shell">
      <header className="role-header">
        <span>Bubble Tea Training v2</span>
        <div className="role-header-actions">
          <Link to="/account">Account</Link>
          <button type="button" onClick={handleLogout}>
            Log out
          </button>
        </div>
      </header>
      <Outlet />
    </main>
  );
}
