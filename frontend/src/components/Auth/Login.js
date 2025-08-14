// frontend/src/components/Auth/Login.js
import React, { useState } from 'react';
import axios from 'axios';

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000';

function Login({ onLoggedIn, switchToRegister }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [err, setErr] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErr('');
    try {
      const res = await axios.post(`${API_BASE}/api/auth/login`, { username, password });
      localStorage.setItem('token', res.data.token);
      onLoggedIn(res.data);
    } catch (e) {
      setErr(e.response?.data?.message || 'Login failed');
    }
  };

  return (
    <div className="auth-card">
      <h2>Login</h2>
      {err && <div className="auth-error">{err}</div>}
      <form onSubmit={handleSubmit} className="auth-form">
        <input value={username} onChange={(e)=>setUsername(e.target.value)} placeholder="Username" required />
        <input type="password" value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="Password" required />
        <button type="submit">Login</button>
      </form>
      <div className="auth-switch">
        No account? <button onClick={switchToRegister} className="link-btn">Register</button>
      </div>
    </div>
  );
}

export default Login;
