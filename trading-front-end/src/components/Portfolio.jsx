import React, { useState, useEffect } from 'react';
import tradingService from '../services/tradingService';
import './Portfolio.css';

const Portfolio = ({ user, refreshTrigger }) => {
  const [portfolio, setPortfolio] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [totalValue, setTotalValue] = useState(0);
  const [totalProfit, setTotalProfit] = useState(0);

  useEffect(() => {
    if (user) {
      loadPortfolio();
    }
  }, [user, refreshTrigger]);

  const loadPortfolio = async () => {
    try {
      setLoading(true);
      const data = await tradingService.getUserPortfolio(user.id);
      setPortfolio(data);
      
      // Calculate totals
      const totalVal = data.reduce((sum, item) => sum + parseFloat(item.currentValue), 0);
      const totalProf = data.reduce((sum, item) => sum + parseFloat(item.netProfit), 0);
      setTotalValue(totalVal);
      setTotalProfit(totalProf);
      
      setError('');
    } catch (err) {
      setError('Failed to load portfolio');
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
      minimumFractionDigits: 2,
    }).format(value);
  };

  const formatPercent = (value) => {
    return `${value >= 0 ? '+' : ''}${value.toFixed(2)}%`;
  };

  if (loading) {
    return <div className="loading">Loading portfolio...</div>;
  }

  if (error) {
    return <div className="alert alert-error">{error}</div>;
  }

  return (
    <div className="portfolio-container">
      <div className="portfolio-header">
        <div className="header-content">
          <h2>📊 My Portfolio</h2>
          <button className="btn-refresh" onClick={loadPortfolio}>
            🔄 Refresh
          </button>
        </div>
        
        <div className="portfolio-summary">
          <div className="summary-card">
            <span className="summary-label">Total Value</span>
            <span className="summary-value">{formatCurrency(totalValue)}</span>
          </div>
          <div className="summary-card">
            <span className="summary-label">Total P/L</span>
            <span className={`summary-value ${totalProfit >= 0 ? 'profit' : 'loss'}`}>
              {formatCurrency(totalProfit)}
            </span>
          </div>
          <div className="summary-card">
            <span className="summary-label">Available Balance</span>
            <span className="summary-value">{formatCurrency(user.balance)}</span>
          </div>
        </div>
      </div>

      {portfolio.length === 0 ? (
        <div className="empty-portfolio">
          <p>Your portfolio is empty</p>
          <p className="subtitle">Start trading to build your portfolio!</p>
        </div>
      ) : (
        <div className="portfolio-table-container">
          <table className="portfolio-table">
            <thead>
              <tr>
                <th>Symbol</th>
                <th>Quantity</th>
                <th>Avg Price</th>
                <th>Current Price</th>
                <th>Invested</th>
                <th>Current Value</th>
                <th>P/L</th>
                <th>P/L %</th>
              </tr>
            </thead>
            <tbody>
              {portfolio.map((holding) => (
                <tr key={holding.id}>
                  <td className="symbol-cell">{holding.symbol}</td>
                  <td>{holding.quantity}</td>
                  <td>{formatCurrency(holding.avgPurchasePrice)}</td>
                  <td>{formatCurrency(holding.currentPrice)}</td>
                  <td>{formatCurrency(holding.investedAmount)}</td>
                  <td>{formatCurrency(holding.currentValue)}</td>
                  <td className={holding.netProfit >= 0 ? 'profit' : 'loss'}>
                    {formatCurrency(holding.netProfit)}
                  </td>
                  <td className={holding.profitPercentage >= 0 ? 'profit' : 'loss'}>
                    {formatPercent(holding.profitPercentage)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default Portfolio;
