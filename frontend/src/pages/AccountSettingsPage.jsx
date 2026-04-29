import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { ROLE_HOME_PATHS } from '../roles/roles.js';
import {
  changeUserPassword,
  updateUserEmail,
} from '../services/userApi.js';
import {
  getSessionUser,
  storeSessionUser,
} from '../services/sessionStorageAuth.js';
import { getUserDisplayName } from '../utils/userDisplayName.js';

function isValidSimpleEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

export default function AccountSettingsPage() {
  const navigate = useNavigate();
  const sessionUser = getSessionUser();
  const [email, setEmail] = useState(sessionUser?.email || '');
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: '',
    newPassword: '',
  });
  const [emailMessage, setEmailMessage] = useState('');
  const [passwordMessage, setPasswordMessage] = useState('');
  const [emailStatus, setEmailStatus] = useState('idle');
  const [passwordStatus, setPasswordStatus] = useState('idle');

  async function handleEmailSubmit(event) {
    event.preventDefault();
    setEmailStatus('loading');
    setEmailMessage('');

    const nextEmail = email.trim();

    if (!nextEmail) {
      setEmailStatus('error');
      setEmailMessage('Email is required.');
      return;
    }

    if (!isValidSimpleEmail(nextEmail)) {
      setEmailStatus('error');
      setEmailMessage('Enter a valid email address.');
      return;
    }

    try {
      const updatedUser = await updateUserEmail({
        actorUsername: sessionUser.username,
        username: sessionUser.username,
        email: nextEmail,
      });
      storeSessionUser(updatedUser);
      setEmail(updatedUser.email || nextEmail);
      setEmailStatus('loaded');
      setEmailMessage('Email updated.');
    } catch (error) {
      setEmailStatus('error');
      setEmailMessage(error.message || 'Unable to update email.');
    }
  }

  async function handlePasswordSubmit(event) {
    event.preventDefault();
    setPasswordStatus('loading');
    setPasswordMessage('');

    try {
      await changeUserPassword({
        actorUsername: sessionUser.username,
        username: sessionUser.username,
        ...passwordForm,
      });
      setPasswordForm({ currentPassword: '', newPassword: '' });
      setPasswordStatus('loaded');
      setPasswordMessage('Password changed.');
    } catch (error) {
      setPasswordStatus('error');
      setPasswordMessage(error.message || 'Unable to change password.');
    }
  }

  return (
    <section className="profile-page" aria-labelledby="account-title">
      <header className="profile-header">
        <div>
          <p className="eyebrow">Account</p>
          <h1 id="account-title">{getUserDisplayName(sessionUser)}</h1>
          <p className="profile-viewing-label">{sessionUser.username}</p>
        </div>
      </header>

      <div className="page-action-row">
        <button
          className="secondary-action"
          type="button"
          onClick={() => navigate(ROLE_HOME_PATHS[sessionUser.role])}
        >
          Back to Dashboard
        </button>
      </div>

      <section className="profile-section" aria-labelledby="email-title">
        <h2 id="email-title">Email</h2>
        <form className="login-form account-form" onSubmit={handleEmailSubmit}>
          <label>
            Email
            <input
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              autoComplete="email"
            />
          </label>
          <button type="submit" disabled={emailStatus === 'loading'}>
            {emailStatus === 'loading' ? 'Saving...' : 'Update Email'}
          </button>
        </form>
        {emailMessage ? <p className="review-note">{emailMessage}</p> : null}
      </section>

      <section className="profile-section" aria-labelledby="password-title">
        <h2 id="password-title">Password</h2>
        <form className="login-form account-form" onSubmit={handlePasswordSubmit}>
          <label>
            Current password
            <input
              type="password"
              value={passwordForm.currentPassword}
              onChange={(event) =>
                setPasswordForm((currentForm) => ({
                  ...currentForm,
                  currentPassword: event.target.value,
                }))
              }
              autoComplete="current-password"
            />
          </label>
          <label>
            New password
            <input
              type="password"
              value={passwordForm.newPassword}
              onChange={(event) =>
                setPasswordForm((currentForm) => ({
                  ...currentForm,
                  newPassword: event.target.value,
                }))
              }
              autoComplete="new-password"
            />
          </label>
          <button type="submit" disabled={passwordStatus === 'loading'}>
            {passwordStatus === 'loading' ? 'Saving...' : 'Change Password'}
          </button>
        </form>
        {passwordMessage ? <p className="review-note">{passwordMessage}</p> : null}
      </section>
    </section>
  );
}
