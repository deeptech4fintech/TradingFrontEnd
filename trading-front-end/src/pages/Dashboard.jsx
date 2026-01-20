import React from 'react';
import MarketOverview from '../components/MarketOverview';
import './Dashboard.css';

const Dashboard = ({ user }) => {
  return (
    <div className="dashboard-page">
      <div className="welcome-section">
        <div className="welcome-card">
          <h1>Welcome to MRU Trading Platform 🎓</h1>
          <p className="welcome-subtitle">
            Full-Stack Trading Application Demo for Malla Reddy University Students
          </p>
          
          {user ? (
            <div className="user-welcome">
              <h2>Welcome back, {user.username}! 👋</h2>
              <div className="quick-stats">
                <div className="stat-card">
                  <span className="stat-label">Available Balance</span>
                  <span className="stat-value">${user.balance?.toLocaleString()}</span>
                </div>
              </div>
            </div>
          ) : (
            <div className="guest-welcome">
              <p className="info-text">
                Please <a href="/users">login or register</a> to start trading
              </p>
            </div>
          )}
        </div>

        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">📊</div>
            <h3>Real-Time Market Data</h3>
            <p>Access live stock quotes powered by Alpha Vantage API</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">💹</div>
            <h3>Buy & Sell Stocks</h3>
            <p>Execute trades with real-time price validation</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">💼</div>
            <h3>Portfolio Management</h3>
            <p>Track your investments with P/L calculations</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">📈</div>
            <h3>Interactive Charts</h3>
            <p>Visualize stock prices and portfolio distribution</p>
          </div>
        </div>
      </div>

      <div className="dashboard-market">
        <MarketOverview />
      </div>

      <div className="tech-stack">
        <h3>🛠️ Technology Stack</h3>
        <div className="tech-badges">
          <span className="tech-badge">React</span>
          <span className="tech-badge">Spring Boot</span>
          <span className="tech-badge">MySQL</span>
          <span className="tech-badge">Alpha Vantage API</span>
          <span className="tech-badge">Recharts</span>
          <span className="tech-badge">Axios</span>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
