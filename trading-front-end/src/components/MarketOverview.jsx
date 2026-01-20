import React, { useState, useEffect } from 'react';
import stockService from '../services/stockService';
import './MarketOverview.css';

const MarketOverview = () => {
  const [marketData, setMarketData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    loadMarketData();
    // Refresh every 5 minutes
    const interval = setInterval(loadMarketData, 300000);
    return () => clearInterval(interval);
  }, []);

  const loadMarketData = async () => {
    try {
      setLoading(true);
      const data = await stockService.getTopGainersLosers();
      setMarketData(data);
      setError('');
    } catch (err) {
      setError('Failed to load market data');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const formatPercent = (value) => {
    const num = parseFloat(value?.replace('%', '') || 0);
    return `${num >= 0 ? '+' : ''}${num.toFixed(2)}%`;
  };

  const formatPrice = (value) => {
    return `$${parseFloat(value || 0).toFixed(2)}`;
  };

  if (loading) {
    return <div className="loading">Loading market overview...</div>;
  }

  if (error) {
    return <div className="alert alert-error">{error}</div>;
  }

  if (!marketData) {
    return null;
  }

  return (
    <div className="market-overview-container">
      <div className="market-header">
        <h2>Market Overview</h2>
        <button className="btn-refresh" onClick={loadMarketData}>
          🔄 Refresh
        </button>
      </div>

      <div className="market-sections">
        <div className="market-section">
          <h3 className="section-title gainers">📈 Top Gainers</h3>
          <div className="market-list">
            {marketData.topGainers?.slice(0, 5).map((stock, index) => (
              <div key={index} className="market-item">
                <div className="item-info">
                  <span className="item-symbol">{stock.ticker}</span>
                  <span className="item-price">{formatPrice(stock.price)}</span>
                </div>
                <div className="item-change positive">
                  {formatPercent(stock.change_percentage)}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="market-section">
          <h3 className="section-title losers">📉 Top Losers</h3>
          <div className="market-list">
            {marketData.topLosers?.slice(0, 5).map((stock, index) => (
              <div key={index} className="market-item">
                <div className="item-info">
                  <span className="item-symbol">{stock.ticker}</span>
                  <span className="item-price">{formatPrice(stock.price)}</span>
                </div>
                <div className="item-change negative">
                  {formatPercent(stock.change_percentage)}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="market-section">
          <h3 className="section-title active">🔥 Most Active</h3>
          <div className="market-list">
            {marketData.mostActive?.slice(0, 5).map((stock, index) => (
              <div key={index} className="market-item">
                <div className="item-info">
                  <span className="item-symbol">{stock.ticker}</span>
                  <span className="item-price">{formatPrice(stock.price)}</span>
                </div>
                <div className="item-volume">
                  Vol: {(parseInt(stock.volume) / 1000000).toFixed(1)}M
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MarketOverview;
