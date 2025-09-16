import React from 'react';

export default function Login() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', background: '#f5f6fa' }}>
      <h2 style={{ color: '#1976d2', marginBottom: 24 }}>Login to Bharat Bank</h2>
      <form style={{ background: '#fff', padding: 32, borderRadius: 16, boxShadow: '0 2px 8px #e3e3e3', minWidth: 320 }}>
        <div style={{ marginBottom: 16 }}>
          <label htmlFor="username" style={{ display: 'block', marginBottom: 8 }}>Username</label>
          <input id="username" type="text" style={{ width: '100%', padding: 8, borderRadius: 8, border: '1px solid #ccc' }} />
        </div>
        <div style={{ marginBottom: 24 }}>
          <label htmlFor="password" style={{ display: 'block', marginBottom: 8 }}>Password</label>
          <input id="password" type="password" style={{ width: '100%', padding: 8, borderRadius: 8, border: '1px solid #ccc' }} />
        </div>
        <button type="submit" style={{ background: '#1976d2', color: '#fff', border: 'none', borderRadius: 8, padding: '10px 24px', fontWeight: 600, fontSize: 16, cursor: 'pointer' }}>Login</button>
      </form>
      <p style={{ marginTop: 16 }}>
        Don't have an account? <a href="/signup" style={{ color: '#d32f2f', textDecoration: 'none', fontWeight: 600 }}>Sign Up</a>
      </p>
    </div>
  );
}
