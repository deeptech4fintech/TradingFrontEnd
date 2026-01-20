import React, { useState } from 'react';
import BuyStock from '../components/BuyStock';
import SellStock from '../components/SellStock';
import userService from '../services/userService';
import './TradingPage.css';

const TradingPage = ({ user, onUserUpdate }) => {
  const [activeTab, setActiveTab] = useState('buy');
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const handleTradeSuccess = async () => {
    // Refresh user data
    try {
      const updatedUser = await userService.getUserById(user.id);
      onUserUpdate(updatedUser);
    } catch (err) {
      console.error('Failed to refresh user data:', err);
    }
    setRefreshTrigger(prev => prev + 1);
  };

  return (
    <div className="trading-page">
      <div className="page-header">
        <h1>💹 Trading</h1>
        <p>Buy and sell stocks with real-time pricing</p>
      </div>

      <div className="trading-tabs">
        <button
          className={`tab-btn ${activeTab === 'buy' ? 'active' : ''}`}
          onClick={() => setActiveTab('buy')}
        >
          📈 Buy Stocks
        </button>
        <button
          className={`tab-btn ${activeTab === 'sell' ? 'active' : ''}`}
          onClick={() => setActiveTab('sell')}
        >
          📉 Sell Stocks
        </button>
      </div>

      <div className="trading-content">
        {activeTab === 'buy' ? (
          <BuyStock user={user} onTradeSuccess={handleTradeSuccess} />
        ) : (
          <SellStock user={user} onTradeSuccess={handleTradeSuccess} />
        )}
      </div>

      <div className="trading-info">
        <div className="info-card">
          <h3>ℹ️ Trading Information</h3>
          <ul>
            <li><strong>Real-time Pricing:</strong> All trades use live market data from Alpha Vantage API</li>
            <li><strong>Instant Execution:</strong> Trades are executed immediately at current market price</li>
            <li><strong>P2P Selling:</strong> Sell stocks directly to other users by entering their username</li>
            <li><strong>Portfolio Tracking:</strong> View all your holdings with profit/loss calculations</li>
          </ul>
        </div>
      </div>
    </div>
  );
};

export default TradingPage;
