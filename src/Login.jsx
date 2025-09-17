import React from 'react';

export default function Login() {
  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <div className="auth-logo">🏦</div>
          <div className="auth-title">Log in to your account</div>
        </div>
        <form className="auth-form">
          <div>
            <label className="auth-label" htmlFor="customerId">Customer ID / Account Number</label>
            <input className="auth-input" id="customerId" type="text" placeholder="Enter your Customer ID or Account Number" />
          </div>
          <div>
            <label className="auth-label" htmlFor="password">Password</label>
            <input className="auth-input" id="password" type="password" placeholder="Your banking password" />
          </div>
          <div className="auth-utility-row">
            <a className="auth-link auth-small" href="#">Forgot your password?</a>
            <a className="auth-link auth-small" href="#">Request OTP</a>
          </div>
          <button type="submit" className="auth-submit">Log In</button>
        </form>
        <div className="auth-footer auth-small">
          New here? <a className="auth-link" href="/signup">Create account</a>
        </div>
      </div>
    </div>
  );
}
