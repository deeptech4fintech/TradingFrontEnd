import React, { useState, useEffect } from 'react';
import stockService from '../services/stockService';
import './StockSearch.css';

const StockSearch = ({ onStockSelect }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  const [showResults, setShowResults] = useState(false);

  const popularStocks = [
    { symbol: 'AAPL', name: 'Apple Inc.' },
    { symbol: 'GOOGL', name: 'Alphabet Inc.' },
    { symbol: 'MSFT', name: 'Microsoft Corporation' },
    { symbol: 'AMZN', name: 'Amazon.com Inc.' },
    { symbol: 'TSLA', name: 'Tesla Inc.' },
    { symbol: 'META', name: 'Meta Platforms Inc.' },
    { symbol: 'NVDA', name: 'NVIDIA Corporation' },
    { symbol: 'JPM', name: 'JPMorgan Chase & Co.' },
  ];

  useEffect(() => {
    const delaySearch = setTimeout(() => {
      if (searchTerm.length >= 1) {
        searchStocks();
      } else {
        setResults([]);
        setShowResults(false);
      }
    }, 500);

    return () => clearTimeout(delaySearch);
  }, [searchTerm]);

  const searchStocks = async () => {
    try {
      setLoading(true);
      const data = await stockService.searchStocks(searchTerm);
      setResults(data);
      setShowResults(true);
    } catch (err) {
      console.error('Search error:', err);
      setResults([]);
    } finally {
      setLoading(false);
    }
  };

  const handleSelect = (stock) => {
    setSearchTerm('');
    setShowResults(false);
    onStockSelect(stock.symbol);
  };

  return (
    <div className="stock-search-container">
      <div className="search-box">
        <input
          type="text"
          placeholder="Search stocks by symbol or name..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          onFocus={() => searchTerm && setShowResults(true)}
          className="search-input"
        />
        {loading && <div className="search-loading">Searching...</div>}
      </div>

      {showResults && results.length > 0 && (
        <div className="search-results">
          {results.map((stock, index) => (
            <div
              key={index}
              className="search-result-item"
              onClick={() => handleSelect(stock)}
            >
              <div className="result-symbol">{stock.symbol}</div>
              <div className="result-details">
                <div className="result-name">{stock.name}</div>
                <div className="result-info">
                  {stock.type} • {stock.region}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {!searchTerm && (
        <div className="popular-stocks">
          <h3>Popular Stocks</h3>
          <div className="stock-chips">
            {popularStocks.map((stock) => (
              <div
                key={stock.symbol}
                className="stock-chip"
                onClick={() => onStockSelect(stock.symbol)}
              >
                <span className="chip-symbol">{stock.symbol}</span>
                <span className="chip-name">{stock.name}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

export default StockSearch;
