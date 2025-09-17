import React from 'react';

export default function Signup() {
  return (
    <div className="auth-page">
      <div className="auth-card">
        <div className="auth-header">
          <div className="auth-logo">🏦</div>
          <div className="auth-title">Create your account</div>
        </div>
        <form className="auth-form">
          <div>
            <label className="auth-label" htmlFor="fullName">Full Name</label>
            <input className="auth-input" id="fullName" type="text" placeholder="Enter your full name" />
          </div>
          <div>
            <label className="auth-label" htmlFor="email">Email address</label>
            <input className="auth-input" id="email" type="email" placeholder="name@example.com" />
          </div>
          <div>
            <label className="auth-label" htmlFor="phone">Phone Number</label>
            <input className="auth-input" id="phone" type="tel" placeholder="Enter your mobile number" />
          </div>
          <div>
            <label className="auth-label" htmlFor="aadhaar">Aadhaar Number</label>
            <input className="auth-input" id="aadhaar" type="text" placeholder="Enter 12-digit Aadhaar number" />
          </div>
          <div>
            <label className="auth-label" htmlFor="pan">PAN Number</label>
            <input className="auth-input" id="pan" type="text" placeholder="Enter PAN number" />
          </div>
          <div>
            <label className="auth-label" htmlFor="password">Create Password</label>
            <input className="auth-input" id="password" type="password" placeholder="Create a secure password" />
          </div>
          <div className="auth-utility-row">
            <a className="auth-link auth-small" href="#">Terms & Conditions</a>
            <a className="auth-link auth-small" href="#">Privacy Policy</a>
          </div>
          <button type="submit" className="auth-submit">Create Account</button>
        </form>
        <div className="auth-footer auth-small">
          Already have an account? <a className="auth-link" href="/login">Log in</a>
        </div>
      </div>
    </div>
  );
}
