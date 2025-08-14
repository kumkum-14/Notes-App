// frontend/src/components/Auth/Register.js
import React, { useState } from 'react';
import axios from 'axios';

const API_BASE = process.env.REACT_APP_API_URL || 'http://localhost:5000';

function Register({ switchToLogin }) {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [ok, setOk] = useState('');
  const [err, setErr] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErr('');
    setOk('');
    try {
      await axios.post(`${API_BASE}/api/auth/register`, { username, password });
      setOk('Account created! You can log in now.');
    } catch (e) {
      setErr(e.response?.data?.message || 'Registration failed');
    }
  };

  return (
    <div className="auth-card">
      <h2>Register</h2>
      {ok && <div className="auth-success">{ok}</div>}
      {err && <div className="auth-error">{err}</div>}
      <form onSubmit={handleSubmit} className="auth-form">
        <input value={username} onChange={(e)=>setUsername(e.target.value)} placeholder="Username" required />
        <input type="password" value={password} onChange={(e)=>setPassword(e.target.value)} placeholder="Password" required />
        <button type="submit">Create Account</button>
      </form>
      <div className="auth-switch">
        Already have an account? <button onClick={switchToLogin} className="link-btn">Login</button>
      </div>
    </div>
  );
}

export default Register;
