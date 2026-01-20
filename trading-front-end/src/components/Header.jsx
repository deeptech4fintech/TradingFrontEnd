import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import './Header.css';
import './Header.css';

const Header = ({ user, onLogout }) => {
  const location = useLocation();

  const isActive = (path) => {
    return location.pathname === path ? 'active' : '';
  };

  return (
    <header className="app-header">
      <div className="header-container">
        <div className="header-brand">
          <h1 className="brand-title">🎓 MRU Trading Platform</h1>
          <p className="brand-subtitle">Malla Reddy University - Full Stack Demo</p>
        </div>

        <nav className="header-nav">
          <Link to="/" className={`nav-link ${isActive('/')}`}>
            🏠 Dashboard
          </Link>
          <Link to="/market" className={`nav-link ${isActive('/market')}`}>
            📊 Market
          </Link>
          {user && (
            <>
              <Link to="/trade" className={`nav-link ${isActive('/trade')}`}>
                💹 Trade
              </Link>
              <Link to="/portfolio" className={`nav-link ${isActive('/portfolio')}`}>
                💼 Portfolio
              </Link>
            </>
          )}
          <Link to="/users" className={`nav-link ${isActive('/users')}`}>
            👥 Users
          </Link>
        </nav>

        <div className="header-user">
          {user ? (
            <div className="user-info">
              <span className="user-name">👤 {user.username}</span>
              <span className="user-balance">
                💰 ${user.balance?.toLocaleString()}
              </span>
              <button className="btn-logout" onClick={onLogout}>
                Logout
              </button>
            </div>
          ) : (
            <Link to="/users" className="btn-login">
              Login / Register
            </Link>
          )}
        </div>
      </div>
    </header>
  );
};

export default Header;
