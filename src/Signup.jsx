import React from 'react';

export default function Signup() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', background: '#f5f6fa' }}>
      <h2 style={{ color: '#d32f2f', marginBottom: 24 }}>Sign Up for Bharat Bank</h2>
      <form style={{ background: '#fff', padding: 32, borderRadius: 16, boxShadow: '0 2px 8px #e3e3e3', minWidth: 320 }}>
        <div style={{ marginBottom: 16 }}>
          <label htmlFor="username" style={{ display: 'block', marginBottom: 8 }}>Username</label>
          <input id="username" type="text" style={{ width: '100%', padding: 8, borderRadius: 8, border: '1px solid #ccc' }} />
        </div>
        <div style={{ marginBottom: 16 }}>
          <label htmlFor="email" style={{ display: 'block', marginBottom: 8 }}>Email</label>
          <input id="email" type="email" style={{ width: '100%', padding: 8, borderRadius: 8, border: '1px solid #ccc' }} />
        </div>
        <div style={{ marginBottom: 24 }}>
          <label htmlFor="password" style={{ display: 'block', marginBottom: 8 }}>Password</label>
          <input id="password" type="password" style={{ width: '100%', padding: 8, borderRadius: 8, border: '1px solid #ccc' }} />
        </div>
        <button type="submit" style={{ background: '#d32f2f', color: '#fff', border: 'none', borderRadius: 8, padding: '10px 24px', fontWeight: 600, fontSize: 16, cursor: 'pointer' }}>Sign Up</button>
      </form>
      <p style={{ marginTop: 16 }}>
        Already have an account? <a href="/login" style={{ color: '#1976d2', textDecoration: 'none', fontWeight: 600 }}>Login</a>
      </p>
    </div>
  );
}
