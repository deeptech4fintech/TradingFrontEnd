import React, { useState, useEffect } from 'react';
import stockService from '../services/stockService';
import './StockQuote.css';

const StockQuote = ({ symbol, onPriceUpdate }) => {
  const [quote, setQuote] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (symbol) {
      fetchQuote();
      // Auto-refresh every 60 seconds
      const interval = setInterval(fetchQuote, 60000);
      return () => clearInterval(interval);
    }
  }, [symbol]);

  const fetchQuote = async () => {
    try {
      setLoading(true);
      setError('');
      const data = await stockService.getAlphaVantageQuote(symbol);
      setQuote(data);
      if (onPriceUpdate) {
        onPriceUpdate(data.price);
      }
    } catch (err) {
      setError('Failed to fetch quote. Please try again.');
      console.error(err);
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

  if (!symbol) {
    return (
      <div className="stock-quote-placeholder">
        <p>Search for a stock to view real-time quotes</p>
      </div>
    );
  }

  if (loading && !quote) {
    return <div className="loading">Loading quote...</div>;
  }

  if (error) {
    return <div className="alert alert-error">{error}</div>;
  }

  if (!quote) {
    return null;
  }

  const changeClass = quote.change >= 0 ? 'positive' : 'negative';
  const changePercent = (quote.change / quote.previousClose) * 100;

  return (
    <div className="stock-quote-container">
      <div className="quote-header">
        <div className="symbol-name">
          <h2>{quote.symbol}</h2>
          <span className="trading-day">{quote.latestDay}</span>
        </div>
        <button className="btn-refresh" onClick={fetchQuote} disabled={loading}>
          🔄 Refresh
        </button>
      </div>

      <div className="quote-price">
        <div className="current-price">
          <span className="price">{formatCurrency(quote.price)}</span>
          <span className={`change ${changeClass}`}>
            {formatCurrency(quote.change)} ({formatPercent(changePercent)})
          </span>
        </div>
      </div>

      <div className="quote-details">
        <div className="detail-item">
          <span className="label">Open</span>
          <span className="value">{formatCurrency(quote.open)}</span>
        </div>
        <div className="detail-item">
          <span className="label">High</span>
          <span className="value">{formatCurrency(quote.high)}</span>
        </div>
        <div className="detail-item">
          <span className="label">Low</span>
          <span className="value">{formatCurrency(quote.low)}</span>
        </div>
        <div className="detail-item">
          <span className="label">Prev Close</span>
          <span className="value">{formatCurrency(quote.previousClose)}</span>
        </div>
        <div className="detail-item">
          <span className="label">Volume</span>
          <span className="value">{quote.volume?.toLocaleString()}</span>
        </div>
      </div>
    </div>
  );
};

export default StockQuote;
