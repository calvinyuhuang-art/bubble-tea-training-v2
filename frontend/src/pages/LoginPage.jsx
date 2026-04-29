import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { ROLE_HOME_PATHS, ROLE_OPTIONS, ROLES } from '../roles/roles.js';
import { login } from '../services/authApi.js';
import { storeSessionUser } from '../services/sessionStorageAuth.js';

export default function LoginPage() {
  const navigate = useNavigate();
  const location = useLocation();
  const [form, setForm] = useState({
    username: '',
    password: '',
    role: ROLES.trainee,
  });
  const [error, setError] = useState('');

  function updateField(event) {
    const { name, value } = event.target;
    setForm((currentForm) => ({
      ...currentForm,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError('');

    if (!form.username.trim() || !form.password.trim()) {
      setError('Enter a username and password to continue.');
      return;
    }

    try {
      const user = await login({
        username: form.username.trim(),
        password: form.password,
        role: form.role,
      });

      storeSessionUser(user);
      navigate(ROLE_HOME_PATHS[user.role]);
    } catch (loginError) {
      setError(loginError.message || 'Unable to log in.');
    }
  }

  return (
    <section className="login-panel" aria-labelledby="login-title">
      <p className="eyebrow">Local backend login</p>
      <h1 id="login-title">Bubble Tea Training v2</h1>
      <p className="login-copy">
        Sign in with your local training account.
      </p>
      {location.state?.message ? (
        <p className="assignment-message">{location.state.message}</p>
      ) : null}

      <form className="login-form" onSubmit={handleSubmit}>
        <label>
          Username
          <input
            name="username"
            type="text"
            value={form.username}
            onChange={updateField}
            autoComplete="username"
          />
        </label>

        <label>
          Password
          <input
            name="password"
            type="password"
            value={form.password}
            onChange={updateField}
            autoComplete="current-password"
          />
        </label>

        <label>
          Role
          <select name="role" value={form.role} onChange={updateField}>
            {ROLE_OPTIONS.map((role) => (
              <option key={role.value} value={role.value}>
                {role.label}
              </option>
            ))}
          </select>
        </label>

        {error ? <p className="form-error">{error}</p> : null}

        <button type="submit">Log in</button>
      </form>

      <p className="login-copy">
        New trainee? <Link to="/register">Create an account</Link>
      </p>
    </section>
  );
}
