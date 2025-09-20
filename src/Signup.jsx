import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

export default function Signup() {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    fullName: '', email: '', phone: '', aadhaar: '', pan: '', password: ''
  });
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  function validate(values) {
    const next = {};
    if (!values.fullName.trim()) next.fullName = 'Enter your full name';
    if (!values.email.match(/^[^\s@]+@[^\s@]+\.[^\s@]+$/)) next.email = 'Enter a valid email';
    if (!values.phone.match(/^\d{10}$/)) next.phone = 'Enter 10-digit mobile number';
    if (!values.aadhaar.match(/^\d{12}$/)) next.aadhaar = 'Enter 12-digit Aadhaar';
    if (!values.pan.match(/^[A-Z]{5}\d{4}[A-Z]$/i)) next.pan = 'Enter valid PAN (ABCDE1234F)';
    if (values.password.length < 6) next.password = 'Password must be at least 6 characters';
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
    
    setLoading(true);
    setError('');
    
    try {
      // Simulate API call for demo purposes
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Store user data in localStorage for demo
      const userData = {
        ...form,
        id: Date.now(),
        createdAt: new Date().toISOString()
      };
      
      // Save to localStorage
      localStorage.setItem('ysk_bank_user', JSON.stringify(userData));

      setSuccess("Account created successfully! Redirecting to login...");
      setForm({
        fullName: "",
        email: "",
        phone: "",
        aadhaar: "",
        pan: "",
        password: "",
      });
      
      // Navigate to login after successful signup
      setTimeout(() => {
        navigate('/login');
      }, 2000);
    } catch (err) {
      setError('Something went wrong. Please try again.');
    } finally {
      setLoading(false);
    }
  };
  return (
    <div className="auth-page">
      <div className="auth-card" role="form" aria-labelledby="signupTitle">
        <div className="auth-header">
          <div className="auth-logo" aria-hidden>🏦</div>
          <div id="signupTitle" className="auth-title">Create your account</div>
        </div>
        
        {error && <div className="auth-error" role="alert">{error}</div>}
        {success && <div className="auth-success" role="alert">{success}</div>}
        
        <form className="auth-form" onSubmit={handleSubmit} noValidate>
          <div className={errors.fullName ? 'has-error' : ''}>
            <label className="auth-label" htmlFor="fullName">Full Name</label>
            <input className="auth-input" id="fullName" type="text" placeholder="Enter your full name" value={form.fullName} onChange={handleChange} />
            {errors.fullName && <div className="auth-error" role="alert">{errors.fullName}</div>}
          </div>
          <div className={errors.email ? 'has-error' : ''}>
            <label className="auth-label" htmlFor="email">Email address</label>
            <input className="auth-input" id="email" type="email" placeholder="name@example.com" value={form.email} onChange={handleChange} />
            {errors.email && <div className="auth-error" role="alert">{errors.email}</div>}
          </div>
          <div className={errors.phone ? 'has-error' : ''}>
            <label className="auth-label" htmlFor="phone">Phone Number</label>
            <input className="auth-input" id="phone" type="tel" placeholder="Enter your mobile number" value={form.phone} onChange={handleChange} />
            {errors.phone && <div className="auth-error" role="alert">{errors.phone}</div>}
          </div>
          <div className={errors.aadhaar ? 'has-error' : ''}>
            <label className="auth-label" htmlFor="aadhaar">Aadhaar Number</label>
            <input className="auth-input" id="aadhaar" type="text" placeholder="Enter 12-digit Aadhaar number" value={form.aadhaar} onChange={handleChange} />
            {errors.aadhaar && <div className="auth-error" role="alert">{errors.aadhaar}</div>}
          </div>
          <div className={errors.pan ? 'has-error' : ''}>
            <label className="auth-label" htmlFor="pan">PAN Number</label>
            <input className="auth-input" id="pan" type="text" placeholder="Enter PAN number" value={form.pan} onChange={handleChange} />
            {errors.pan && <div className="auth-error" role="alert">{errors.pan}</div>}
          </div>
          <div className={errors.password ? 'has-error' : ''}>
            <label className="auth-label" htmlFor="password">Create Password</label>
            <input className="auth-input" id="password" type="password" placeholder="Create a secure password" value={form.password} onChange={handleChange} />
            {errors.password && <div className="auth-error" role="alert">{errors.password}</div>}
          </div>
          <div className="auth-utility-row">
            <Link className="auth-link auth-small" to="#">Terms & Conditions</Link>
            <Link className="auth-link auth-small" to="#">Privacy Policy</Link>
          </div>
          <button type="submit" className="auth-submit" disabled={loading}>
            {loading ? 'Creating…' : 'Create Account'}
          </button>
        </form>
        <div className="auth-footer auth-small">
          Already have an account? <Link className="auth-link" to="/login">Log in</Link>
        </div>
      </div>
    </div>
  );
}