import React, { useState, useEffect } from 'react';
import tradingService from '../services/tradingService';
import stockService from '../services/stockService';
import './BuyStock.css';

const BuyStock = ({ user, onTradeSuccess }) => {
  const [formData, setFormData] = useState({
    symbol: '',
    quantity: 1,
  });
  const [currentPrice, setCurrentPrice] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [totalCost, setTotalCost] = useState(0);

  useEffect(() => {
    if (formData.symbol && currentPrice) {
      setTotalCost(currentPrice * formData.quantity);
    } else {
      setTotalCost(0);
    }
  }, [formData.quantity, currentPrice]);

  useEffect(() => {
    if (formData.symbol && formData.symbol.length >= 1) {
      fetchPrice();
    }
  }, [formData.symbol]);

  const fetchPrice = async () => {
    try {
      const quote = await stockService.getAlphaVantageQuote(formData.symbol.toUpperCase());
      setCurrentPrice(quote.price);
      setError('');
    } catch (err) {
      setError('Invalid stock symbol');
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

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!user) {
      setError('Please login first');
      return;
    }

    if (!currentPrice) {
      setError('Please enter a valid stock symbol');
      return;
    }

    if (totalCost > user.balance) {
      setError('Insufficient balance');
      return;
    }

    setLoading(true);

    try {
      const response = await tradingService.buyStock({
        userId: user.id,
        symbol: formData.symbol.toUpperCase(),
        quantity: parseInt(formData.quantity),
      });

      if (response.success) {
        setSuccess(response.message || `Successfully purchased ${formData.quantity} shares of ${formData.symbol.toUpperCase()}`);
        setFormData({ symbol: '', quantity: 1 });
        setCurrentPrice(null);
        
        // Update user balance
        if (onTradeSuccess) {
          onTradeSuccess();
        }
      } else {
        setError(response.message || 'Trade failed');
      }
    } catch (err) {
      // Enhanced error handling with status codes
      console.error('Buy stock error:', err);
      
      if (err && typeof err === 'object') {
        const statusCode = err.status || 500;
        let errorMessage = err.message || 'Failed to execute trade';
        
        // Customize error messages based on status code
        if (statusCode === 400) {
          errorMessage = `❌ Invalid request: ${errorMessage}`;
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

  const canAfford = user && totalCost <= user.balance;

  return (
    <div className="buy-stock-container">
      <div className="buy-stock-card">
        <div className="card-header">
          <h2>📈 Buy Stocks</h2>
          {user && (
            <div className="user-balance">
              <span className="balance-label">Available Balance:</span>
              <span className="balance-value">{formatCurrency(user.balance)}</span>
            </div>
          )}
        </div>

        {error && <div className="alert alert-error">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}

        <form onSubmit={handleSubmit} className="buy-form">
          <div className="form-group">
            <label htmlFor="symbol">Stock Symbol</label>
            <input
              type="text"
              id="symbol"
              name="symbol"
              value={formData.symbol}
              onChange={handleChange}
              placeholder="e.g., AAPL, GOOGL, MSFT"
              required
              maxLength={10}
              style={{ textTransform: 'uppercase' }}
            />
          </div>

          {currentPrice && (
            <div className="price-display">
              <span className="price-label">Current Price:</span>
              <span className="price-value">{formatCurrency(currentPrice)}</span>
            </div>
          )}

          <div className="form-group">
            <label htmlFor="quantity">Quantity</label>
            <input
              type="number"
              id="quantity"
              name="quantity"
              value={formData.quantity}
              onChange={handleChange}
              min="1"
              required
            />
          </div>

          {totalCost > 0 && (
            <div className="total-cost">
              <div className="cost-row">
                <span>Total Cost:</span>
                <span className="cost-value">{formatCurrency(totalCost)}</span>
              </div>
              <div className={`cost-row ${canAfford ? 'can-afford' : 'cannot-afford'}`}>
                <span>After Purchase:</span>
                <span className="balance-after">
                  {formatCurrency((user?.balance || 0) - totalCost)}
                </span>
              </div>
            </div>
          )}

          <button 
            type="submit" 
            className="btn btn-primary btn-buy" 
            disabled={loading || !currentPrice || !canAfford}
          >
            {loading ? 'Processing...' : 'Buy Stock'}
          </button>
        </form>
      </div>
    </div>
  );
};

export default BuyStock;
