import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { validateEmail, validatePassword, getEmailError, getPasswordError } from '../utils/validation';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const { login, loading, error } = useAuth();
  const navigate = useNavigate();

  const validateForm = () => {
    const newErrors = {};

    if (!email) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!password) {
      newErrors.password = 'Password is required';
    } else if (!validatePassword(password)) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitted(true);

    if (!validateForm()) {
      return;
    }

    const result = await login(email, password);
    console.log('Login result:', result);
    if (result.success) {
      console.log('Login successful, navigating to dashboard');
      setTimeout(() => {
        navigate('/dashboard');
      }, 1000);
    }
  };

  const handleEmailChange = (e) => {
    const value = e.target.value;
    setEmail(value);
    if (submitted) {
      setErrors(prev => ({
        ...prev,
        email: getEmailError(value)
      }));
    }
  };

  const handlePasswordChange = (e) => {
    const value = e.target.value;
    setPassword(value);
    if (submitted) {
      setErrors(prev => ({
        ...prev,
        password: getPasswordError(value)
      }));
    }
  };

  return (
    <div className="login-container">
      <div className="login-banner">
        <h1>🔐 ZephyraTech</h1>
        <p>Secure Login System</p>
        <p style={{ marginTop: '30px', fontSize: '0.95rem', opacity: 0.8 }}>
          Experience modern authentication with JWT-based security
        </p>
      </div>

      <form className="login-form" onSubmit={handleSubmit}>
        <h2>Welcome Back</h2>
        <p className="subtitle">Sign in to your account</p>

        {error && <div className="api-error">❌ {error}</div>}

        <div className="form-group">
          <label htmlFor="email">Email Address</label>
          <input
            id="email"
            type="email"
            placeholder="you@example.com"
            value={email}
            onChange={handleEmailChange}
            disabled={loading}
            className={errors.email ? 'input-error' : ''}
          />
          {errors.email && <div className="error-message">⚠️ {errors.email}</div>}
        </div>

        <div className="form-group">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            type="password"
            placeholder="••••••••"
            value={password}
            onChange={handlePasswordChange}
            disabled={loading}
            className={errors.password ? 'input-error' : ''}
          />
          {errors.password && <div className="error-message">⚠️ {errors.password}</div>}
        </div>

        <button
          type="submit"
          className="btn btn-primary"
          disabled={loading}
        >
          {loading ? (
            <>
              <span className="loading"></span> Signing in...
            </>
          ) : (
            'Sign In'
          )}
        </button>

        <div className="demo-credentials">
          <strong>Demo Credentials:</strong>
          <div style={{ marginTop: '8px' }}>
            📧 <code>user@example.com</code><br />
            🔑 <code>password123</code>
          </div>
          <div style={{ marginTop: '8px' }}>
            📧 <code>admin@example.com</code><br />
            🔑 <code>admin123</code>
          </div>
        </div>
      </form>
    </div>
  );
};

export default Login;
