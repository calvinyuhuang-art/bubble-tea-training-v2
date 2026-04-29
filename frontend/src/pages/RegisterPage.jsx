import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { register } from '../services/authApi.js';

export default function RegisterPage() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    username: '',
    firstName: '',
    lastName: '',
    email: '',
    password: '',
  });
  const [status, setStatus] = useState('idle');
  const [message, setMessage] = useState('');

  function updateField(event) {
    const { name, value } = event.target;
    setForm((currentForm) => ({
      ...currentForm,
      [name]: value,
    }));
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setStatus('loading');
    setMessage('');

    try {
      await register(form);
      navigate('/', {
        state: {
          message: 'Registration complete. Sign in with your new trainee account.',
        },
      });
    } catch (error) {
      setStatus('error');
      setMessage(error.message || 'Unable to register.');
    }
  }

  return (
    <section className="login-panel" aria-labelledby="register-title">
      <p className="eyebrow">Registration</p>
      <h1 id="register-title">Create Trainee Account</h1>
      <p className="login-copy">New accounts start as trainees.</p>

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
          First name
          <input
            name="firstName"
            type="text"
            value={form.firstName}
            onChange={updateField}
            autoComplete="given-name"
          />
        </label>
        <label>
          Last name
          <input
            name="lastName"
            type="text"
            value={form.lastName}
            onChange={updateField}
            autoComplete="family-name"
          />
        </label>
        <label>
          Email
          <input
            name="email"
            type="email"
            value={form.email}
            onChange={updateField}
            autoComplete="email"
          />
        </label>
        <label>
          Password
          <input
            name="password"
            type="password"
            value={form.password}
            onChange={updateField}
            autoComplete="new-password"
          />
        </label>

        {message ? <p className="form-error">{message}</p> : null}

        <button type="submit" disabled={status === 'loading'}>
          {status === 'loading' ? 'Creating Account...' : 'Create Account'}
        </button>
      </form>

      <p className="login-copy">
        Already registered? <Link to="/">Return to login</Link>
      </p>
    </section>
  );
}
