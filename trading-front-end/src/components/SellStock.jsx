import React, { useState, useEffect } from 'react';
import tradingService from '../services/tradingService';
import stockService from '../services/stockService';
import './SellStock.css';

const SellStock = ({ user, onTradeSuccess }) => {
  const [portfolio, setPortfolio] = useState([]);
  const [formData, setFormData] = useState({
    symbol: '',
    quantity: 1,
    buyerUsername: '',
  });
  const [currentPrice, setCurrentPrice] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [selectedHolding, setSelectedHolding] = useState(null);

  useEffect(() => {
    if (user) {
      loadPortfolio();
    }
  }, [user]);

  useEffect(() => {
    if (formData.symbol) {
      fetchPrice();
      const holding = portfolio.find(p => p.symbol === formData.symbol);
      setSelectedHolding(holding);
    }
  }, [formData.symbol, portfolio]);

  const loadPortfolio = async () => {
    try {
      const data = await tradingService.getUserPortfolio(user.id);
      setPortfolio(data);
    } catch (err) {
      console.error('Failed to load portfolio:', err);
    }
  };

  const fetchPrice = async () => {
    try {
      const quote = await stockService.getAlphaVantageQuote(formData.symbol);
      setCurrentPrice(quote.price);
    } catch (err) {
      setCurrentPrice(null);
    }
  };

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
    setError('');
    setSuccess('');
  };

  const handleStockSelect = (e) => {
    const symbol = e.target.value;
    const holding = portfolio.find(p => p.symbol === symbol);
    setFormData({
      ...formData,
      symbol: symbol,
      quantity: 1,
    });
    setSelectedHolding(holding);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!user) {
      setError('❌ Please login first');
      return;
    }

    if (!selectedHolding) {
      setError('❌ Please select a stock from your portfolio');
      return;
    }

    if (formData.quantity > selectedHolding.quantity) {
      setError(`❌ You only have ${selectedHolding.quantity} shares of ${formData.symbol}`);
      return;
    }

    if (!formData.buyerUsername || formData.buyerUsername.trim() === '') {
      setError('❌ Please enter the buyer\'s username');
      return;
    }

    if (formData.buyerUsername.trim() === user.username) {
      setError('❌ You cannot sell stocks to yourself');
      return;
    }

    setLoading(true);

    try {
      const response = await tradingService.sellStock({
        userId: user.id,
        symbol: formData.symbol,
        quantity: parseInt(formData.quantity),
        sellerName: formData.buyerUsername, // Note: Despite the name, this is the buyer's username
      });

      if (response.success) {
        setSuccess(response.message || `Successfully sold ${formData.quantity} shares of ${formData.symbol} to ${formData.buyerUsername}`);
        setFormData({ symbol: '', quantity: 1, buyerUsername: '' });
        setCurrentPrice(null);
        setSelectedHolding(null);
        loadPortfolio();
        
        if (onTradeSuccess) {
          onTradeSuccess();
        }
      } else {
        setError(response.message || 'Trade failed');
      }
    } catch (err) {
      // Enhanced error handling with status codes
      console.error('Sell stock error:', err);
      
      if (err && typeof err === 'object') {
        const statusCode = err.status || 500;
        let errorMessage = err.message || 'Failed to execute trade';
        
        // Customize error messages based on status code
        if (statusCode === 400) {
          // Bad request - likely invalid buyer name or validation error
          if (errorMessage.toLowerCase().includes('buyer') || errorMessage.toLowerCase().includes('user')) {
            errorMessage = `❌ ${errorMessage}`;
          } else {
            errorMessage = `❌ Invalid request: ${errorMessage}`;
          }
        } else if (statusCode === 404) {
          errorMessage = `❌ Not found: ${errorMessage}`;
        } else if (statusCode === 500) {
          errorMessage = `❌ Server error: ${errorMessage}`;
        }
        
        setError(errorMessage);
      } else {
        setError(typeof err === 'string' ? `❌ ${err}` : '❌ Failed to execute trade. Please try again.');
      }
    } finally {
      setLoading(false);
    }
  };

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(value);
  };

  const estimatedValue = currentPrice ? currentPrice * formData.quantity : 0;
  const estimatedProfit = selectedHolding && currentPrice
    ? (currentPrice - selectedHolding.avgPurchasePrice) * formData.quantity
    : 0;

  return (
    <div className="sell-stock-container">
      <div className="sell-stock-card">
        <div className="card-header">
          <h2>📉 Sell Stocks</h2>
        </div>

        {portfolio.length === 0 && (
          <div className="alert alert-info">
            You don't have any stocks in your portfolio yet.
          </div>
        )}

        {error && <div className="alert alert-error">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}

        {portfolio.length > 0 && (
          <form onSubmit={handleSubmit} className="sell-form">
            <div className="form-group">
              <label htmlFor="symbol">Select Stock to Sell</label>
              <select
                id="symbol"
                name="symbol"
                value={formData.symbol}
                onChange={handleStockSelect}
                required
              >
                <option value="">-- Select a stock --</option>
                {portfolio.map((holding) => (
                  <option key={holding.symbol} value={holding.symbol}>
                    {holding.symbol} - {holding.quantity} shares @ {formatCurrency(holding.avgPurchasePrice)}
                  </option>
                ))}
              </select>
            </div>

            {selectedHolding && currentPrice && (
              <div className="holding-info">
                <div className="info-row">
                  <span>Available Shares:</span>
                  <span className="value">{selectedHolding.quantity}</span>
                </div>
                <div className="info-row">
                  <span>Avg Purchase Price:</span>
                  <span className="value">{formatCurrency(selectedHolding.avgPurchasePrice)}</span>
                </div>
                <div className="info-row">
                  <span>Current Price:</span>
                  <span className="value">{formatCurrency(currentPrice)}</span>
                </div>
              </div>
            )}

            <div className="form-group">
              <label htmlFor="quantity">Quantity to Sell</label>
              <input
                type="number"
                id="quantity"
                name="quantity"
                value={formData.quantity}
                onChange={handleChange}
                min="1"
                max={selectedHolding?.quantity || 1}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="buyerUsername">Buyer Username *</label>
              <input
                type="text"
                id="buyerUsername"
                name="buyerUsername"
                value={formData.buyerUsername}
                onChange={handleChange}
                placeholder="Enter buyer's username (e.g., john_doe)"
                required
                minLength="3"
              />
              <small>⚠️ Make sure the buyer username exists - Enter the exact username of the person buying these stocks</small>
            </div>

            {estimatedValue > 0 && (
              <div className="estimated-value">
                <div className="value-row">
                  <span>Estimated Value:</span>
                  <span className="amount">{formatCurrency(estimatedValue)}</span>
                </div>
                <div className={`value-row ${estimatedProfit >= 0 ? 'profit' : 'loss'}`}>
                  <span>Estimated {estimatedProfit >= 0 ? 'Profit' : 'Loss'}:</span>
                  <span className="amount">
                    {estimatedProfit >= 0 ? '+' : ''}{formatCurrency(estimatedProfit)}
                  </span>
                </div>
              </div>
            )}

            <button 
              type="submit" 
              className="btn btn-primary btn-sell" 
              disabled={loading || !selectedHolding}
            >
              {loading ? 'Processing...' : 'Sell Stock'}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default SellStock;
