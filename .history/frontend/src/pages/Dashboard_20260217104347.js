import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-card">
        <div className="dashboard-header">
          <h1>🎉 Welcome to Dashboard</h1>
          <p>You have successfully logged in</p>
        </div>

        {user && (
          <div className="user-info">
            <div className="user-info-row">
              <span className="user-info-label">👤 Name</span>
              <span className="user-info-value">{user.name}</span>
            </div>
            <div className="user-info-row">
              <span className="user-info-label">📧 Email</span>
              <span className="user-info-value">{user.email}</span>
            </div>
            <div className="user-info-row">
              <span className="user-info-label">🆔 User ID</span>
              <span className="user-info-value">{user.id}</span>
            </div>
            <div className="user-info-row">
              <span className="user-info-label">🔒 Status</span>
              <span className="user-info-value" style={{ color: '#27ae60' }}>Authenticated</span>
            </div>
          </div>
        )}

        <div style={{
          background: '#ecf0f1',
          padding: '15px',
          borderRadius: '8px',
          marginTop: '20px',
          textAlign: 'center',
          color: '#333'
        }}>
          <p style={{ margin: 0, fontSize: '0.9rem' }}>
            ✅ JWT Authentication Successfully Implemented
          </p>
        </div>

        <div className="button-group">
          <button
            className="btn btn-primary"
            onClick={handleLogout}
          >
            🚪 Logout
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
