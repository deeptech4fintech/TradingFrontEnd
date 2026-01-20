import React, { useState } from 'react';
import StockSearch from '../components/StockSearch';
import StockQuote from '../components/StockQuote';
import StockChart from '../components/StockChart';
import MarketOverview from '../components/MarketOverview';
import './MarketPage.css';
import './MarketPage.css';

const MarketPage = () => {
  const [selectedSymbol, setSelectedSymbol] = useState('');
  const [currentPrice, setCurrentPrice] = useState(null);

  const handleStockSelect = (symbol) => {
    setSelectedSymbol(symbol);
  };

  const handlePriceUpdate = (price) => {
    setCurrentPrice(price);
  };

  return (
    <div className="market-page">
      <div className="page-header">
        <h1>📊 Stock Market</h1>
        <p>Real-time stock quotes and market data powered by Alpha Vantage</p>
      </div>

      <div className="market-search">
        <StockSearch onStockSelect={handleStockSelect} />
      </div>

      {selectedSymbol && (
        <div className="stock-details">
          <div className="details-grid">
            <div className="quote-section">
              <StockQuote symbol={selectedSymbol} onPriceUpdate={handlePriceUpdate} />
            </div>
          </div>

          <div className="chart-section">
            <StockChart symbol={selectedSymbol} />
          </div>
        </div>
      )}

      <div className="market-overview-section">
        <MarketOverview />
      </div>
    </div>
  );
};

export default MarketPage;
