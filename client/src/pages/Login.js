import React, { useState, useContext } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { AuthContext } from '../context/AuthContext';
import '../styles/auth.css';

export const Login = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login(formData.email, formData.password);
      navigate('/dashboard');
    } catch (err) {
      setError(err.message || 'Login failed');
    }
  };

  const demoUsers = [
    { email: 'emily.johnson@hospital.com', role: 'Doctor' },
    { email: 'rachel.davis@pharmacy.com', role: 'Pharmacist' },
    { email: 'john.doe@email.com', role: 'Patient' }
  ];

  return (
    <>
      <div className="auth-container">
      <div className="top-header">
        <div className="header-left">
          <h1 className="header-title">Mater Dei EHR</h1>
        </div>
        <div className="header-right">
          <span>System Status:</span>
          <span className="status-indicator"></span>
          <span>Secure & Online</span>
        </div>
      </div>
        <div className="auth-box">
        <h1>Mater Dei EHR System</h1>
        <h2>Login</h2>
        
        {error && <div className="error-message">{error}</div>}
        
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Username or Email:</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              placeholder="Enter your email"
            />
          </div>
          
          <div className="form-group">
            <label>Security Password:</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              placeholder="Enter password"
            />
          </div>

          <button type="submit" className="btn btn-primary">Secure Login</button>
        </form>

        {/* <div className="demo-section">
          <p>Demo Credentials:</p>
          <ul>
            {demoUsers.map((user, i) => (
              <li key={i}>
                <strong>{user.role}:</strong> {user.email} (Password: password123)
              </li>
            ))}
          </ul>
        </div> */}

        <p>Don't have an account? <Link to="/register">Register here</Link></p>
      </div>
      </div>
    </>
  );
};
