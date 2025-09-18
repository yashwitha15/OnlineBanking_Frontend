import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Login() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ customerId: '', password: '' });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);

  function validate(values) {
    const next = {};
    if (!values.customerId.trim()) next.customerId = 'Enter Customer ID or Account Number';
    if (!values.password.trim()) next.password = 'Enter your password';
    return next;
  }

  function handleChange(e) {
    const { id, value } = e.target;
    setForm(prev => ({ ...prev, [id]: value }));
    if (errors[id]) setErrors(prev => ({ ...prev, [id]: undefined }));
  }

  async function handleSubmit(e) {
    e.preventDefault();
    const nextErrors = validate(form);
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      return;
    }
    setSubmitting(true);
    // Simulate auth request
    setTimeout(() => {
      setSubmitting(false);
      navigate('/');
    }, 600);
  }

  return (
    <div className="auth-page">
      <div className="auth-card" role="form" aria-labelledby="loginTitle">
        <div className="auth-header">
          <div className="auth-logo" aria-hidden>🏦</div>
          <div id="loginTitle" className="auth-title">Log in to your account</div>
        </div>
        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          <div className={errors.customerId ? 'has-error' : ''}>
            <label className="auth-label" htmlFor="customerId">Customer ID / Account Number</label>
            <input
              className="auth-input"
              id="customerId"
              type="text"
              inputMode="numeric"
              autoComplete="username"
              placeholder="Enter your Customer ID or Account Number"
              value={form.customerId}
              onChange={handleChange}
              aria-invalid={Boolean(errors.customerId)}
              aria-describedby={errors.customerId ? 'cid-error' : undefined}
            />
            {errors.customerId && (
              <div id="cid-error" className="auth-error" role="alert">{errors.customerId}</div>
            )}
          </div>
          <div className={errors.password ? 'has-error' : ''}>
            <label className="auth-label" htmlFor="password">Password</label>
            <input
              className="auth-input"
              id="password"
              type="password"
              autoComplete="current-password"
              placeholder="Your banking password"
              value={form.password}
              onChange={handleChange}
              aria-invalid={Boolean(errors.password)}
              aria-describedby={errors.password ? 'pwd-error' : undefined}
            />
            {errors.password && (
              <div id="pwd-error" className="auth-error" role="alert">{errors.password}</div>
            )}
          </div>
          <div className="auth-utility-row">
            <Link className="auth-link auth-small" to="#">Forgot your password?</Link>
            <Link className="auth-link auth-small" to="#">Request OTP</Link>
          </div>
          <button type="submit" className="auth-submit" disabled={submitting}>
            {submitting ? 'Signing in…' : 'Log In'}
          </button>
        </form>
        <div className="auth-footer auth-small">
          New here? <Link className="auth-link" to="/signup">Create account</Link>
        </div>
      </div>
    </div>
  );
}
