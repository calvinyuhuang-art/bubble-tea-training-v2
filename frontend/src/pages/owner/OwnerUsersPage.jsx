import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ROLES } from '../../roles/roles.js';
import { getSessionUser, storeSessionUser } from '../../services/sessionStorageAuth.js';
import { listUsers, updateUserRole } from '../../services/userApi.js';
import { getUserDisplayName } from '../../utils/userDisplayName.js';

function RoleAction({ user, onRoleChange, disabled }) {
  if (user.role === ROLES.owner) {
    return <span className="owner-muted">Owner role protected</span>;
  }

  const nextRole = user.role === ROLES.trainee ? ROLES.manager : ROLES.trainee;
  const label = user.role === ROLES.trainee ? 'Promote to Manager' : 'Demote to Trainee';

  return (
    <button
      className="secondary-action"
      type="button"
      disabled={disabled}
      onClick={() => onRoleChange(user.username, nextRole)}
    >
      {label}
    </button>
  );
}

export default function OwnerUsersPage() {
  const sessionUser = getSessionUser();
  const [users, setUsers] = useState([]);
  const [status, setStatus] = useState('loading');
  const [message, setMessage] = useState('');
  const [savingUsername, setSavingUsername] = useState('');

  useEffect(() => {
    let isMounted = true;

    async function loadUsers() {
      setStatus('loading');
      setMessage('');

      try {
        const loadedUsers = await listUsers(sessionUser.username);

        if (!isMounted) {
          return;
        }

        setUsers(loadedUsers);
        setStatus('loaded');
      } catch (error) {
        if (!isMounted) {
          return;
        }

        setUsers([]);
        setStatus('error');
        setMessage(error.message || 'Unable to load users.');
      }
    }

    loadUsers();

    return () => {
      isMounted = false;
    };
  }, [sessionUser.username]);

  async function handleRoleChange(username, role) {
    setSavingUsername(username);
    setMessage('');

    try {
      const updatedUser = await updateUserRole({
        actorUsername: sessionUser.username,
        username,
        role,
      });
      setUsers((currentUsers) =>
        currentUsers
          .map((user) => (user.username === username ? updatedUser : user))
          .sort((left, right) => {
            const roleRank = { owner: 1, manager: 2, trainee: 3 };
            return (
              (roleRank[left.role] || 4) - (roleRank[right.role] || 4) ||
              left.username.localeCompare(right.username)
            );
          }),
      );
      if (sessionUser.username === updatedUser.username) {
        storeSessionUser(updatedUser);
      }
      setMessage(`${updatedUser.username} is now ${updatedUser.role}.`);
    } catch (error) {
      setMessage(error.message || 'Unable to update role.');
    } finally {
      setSavingUsername('');
    }
  }

  return (
    <section className="owner-dashboard" aria-labelledby="owner-users-title">
      <header className="owner-header">
        <div>
          <p className="eyebrow">Owner</p>
          <h1 id="owner-users-title">User Role Management</h1>
          <p className="review-note">Promote trainees or demote managers.</p>
        </div>
      </header>

      <div className="page-action-row">
        <Link className="secondary-action" to="/owner">
          Back to Owner Dashboard
        </Link>
      </div>

      {status === 'loading' ? <p>Loading users...</p> : null}
      {message ? <p className="review-note">{message}</p> : null}

      {status === 'loaded' ? (
        <section className="owner-panel" aria-label="Users">
          <div className="owner-user-list">
            {users.map((user) => (
              <article className="owner-user-item" key={user.username}>
                <div>
                  <strong>{getUserDisplayName(user)}</strong>
                  <span>{user.username}</span>
                  <small>{user.email}</small>
                </div>
                <div>
                  <span className="owner-role-label">{user.role}</span>
                  <RoleAction
                    user={user}
                    disabled={savingUsername === user.username}
                    onRoleChange={handleRoleChange}
                  />
                </div>
              </article>
            ))}
          </div>
        </section>
      ) : null}
    </section>
  );
}
