import React, { useState } from 'react';
import UserRegistration from '../components/UserRegistration';
import UserLogin from '../components/UserLogin';
import UserList from '../components/UserList';
import './UserManagement.css';

const UserManagement = ({ onLogin }) => {
  const [activeTab, setActiveTab] = useState('login');
  const [refreshList, setRefreshList] = useState(0);

  const handleRegistrationSuccess = (user) => {
    setRefreshList(prev => prev + 1);
    onLogin(user);
  };

  const handleLoginSuccess = (user) => {
    onLogin(user);
  };

  const handleUserSelect = (user) => {
    localStorage.setItem('user', JSON.stringify(user));
    onLogin(user);
  };

  return (
    <div className="user-management-page">
      <div className="page-header">
        <h1>👥 User Management</h1>
        <p>Login, register, or select an existing user</p>
      </div>

      <div className="auth-container">
        <div className="auth-tabs">
          <button
            className={`tab-btn ${activeTab === 'login' ? 'active' : ''}`}
            onClick={() => setActiveTab('login')}
          >
            Login
          </button>
          <button
            className={`tab-btn ${activeTab === 'register' ? 'active' : ''}`}
            onClick={() => setActiveTab('register')}
          >
            Register
          </button>
        </div>

        <div className="auth-content">
          {activeTab === 'login' ? (
            <UserLogin onLoginSuccess={handleLoginSuccess} />
          ) : (
            <UserRegistration onRegistrationSuccess={handleRegistrationSuccess} />
          )}
        </div>
      </div>

      <div className="users-section">
        <UserList key={refreshList} onUserSelect={handleUserSelect} />
      </div>
    </div>
  );
};

export default UserManagement;
