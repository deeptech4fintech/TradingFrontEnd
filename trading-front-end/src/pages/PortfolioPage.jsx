import React, { useState } from 'react';
import Portfolio from '../components/Portfolio';
import PortfolioChart from '../components/PortfolioChart';
import TransactionHistory from '../components/TransactionHistory';
import './PortfolioPage.css';

const PortfolioPage = ({ user }) => {
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [portfolio, setPortfolio] = useState([]);

  const handlePortfolioLoad = (data) => {
    setPortfolio(data);
  };

  return (
    <div className="portfolio-page">
      <div className="page-header">
        <h1>💼 My Portfolio</h1>
        <p>Track your investments and trading activity</p>
      </div>

      <div className="portfolio-content">
        <div className="portfolio-main">
          <Portfolio 
            user={user} 
            refreshTrigger={refreshTrigger}
          />
        </div>

        <div className="portfolio-visualization">
          <PortfolioChart portfolio={portfolio} />
        </div>
      </div>

      <div className="transaction-section">
        <TransactionHistory user={user} refreshTrigger={refreshTrigger} />
      </div>
    </div>
  );
};

export default PortfolioPage;
