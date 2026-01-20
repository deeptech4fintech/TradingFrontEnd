import React, { useState, useEffect } from 'react';
import tradingService from '../services/tradingService';
import { format } from 'date-fns';
import './TransactionHistory.css';

const TransactionHistory = ({ user, refreshTrigger }) => {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [filter, setFilter] = useState('ALL'); // ALL, BUY, SELL

  useEffect(() => {
    if (user) {
      loadTransactions();
    }
  }, [user, refreshTrigger]);

  const loadTransactions = async () => {
    try {
      setLoading(true);
      const data = await tradingService.getUserTransactions(user.id);
      setTransactions(data);
      setError('');
    } catch (err) {
      setError('Failed to load transactions');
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

  const formatDate = (dateString) => {
    try {
      return format(new Date(dateString), 'MMM dd, yyyy HH:mm');
    } catch {
      return dateString;
    }
  };

  const filteredTransactions = filter === 'ALL'
    ? transactions
    : transactions.filter(t => t.type === filter);

  if (loading) {
    return <div className="loading">Loading transactions...</div>;
  }

  if (error) {
    return <div className="alert alert-error">{error}</div>;
  }

  return (
    <div className="transaction-history-container">
      <div className="transaction-header">
        <h2>📜 Transaction History</h2>
        <div className="header-actions">
          <div className="filter-buttons">
            <button
              className={`filter-btn ${filter === 'ALL' ? 'active' : ''}`}
              onClick={() => setFilter('ALL')}
            >
              All
            </button>
            <button
              className={`filter-btn ${filter === 'BUY' ? 'active' : ''}`}
              onClick={() => setFilter('BUY')}
            >
              Buys
            </button>
            <button
              className={`filter-btn ${filter === 'SELL' ? 'active' : ''}`}
              onClick={() => setFilter('SELL')}
            >
              Sells
            </button>
          </div>
          <button className="btn-refresh" onClick={loadTransactions}>
            🔄 Refresh
          </button>
        </div>
      </div>

      {filteredTransactions.length === 0 ? (
        <div className="empty-transactions">
          <p>No transactions found</p>
          <p className="subtitle">Your trading activity will appear here</p>
        </div>
      ) : (
        <div className="transactions-table-container">
          <table className="transactions-table">
            <thead>
              <tr>
                <th>Date & Time</th>
                <th>Type</th>
                <th>Symbol</th>
                <th>Quantity</th>
                <th>Price</th>
                <th>Total Amount</th>
                <th>Notes</th>
              </tr>
            </thead>
            <tbody>
              {filteredTransactions.map((transaction) => (
                <tr key={transaction.id} className={`transaction-row ${transaction.type.toLowerCase()}`}>
                  <td>{formatDate(transaction.transactionDate)}</td>
                  <td>
                    <span className={`type-badge ${transaction.type.toLowerCase()}`}>
                      {transaction.type === 'BUY' ? '📈 BUY' : '📉 SELL'}
                    </span>
                  </td>
                  <td className="symbol-cell">{transaction.symbol}</td>
                  <td>{transaction.quantity}</td>
                  <td>{formatCurrency(transaction.price)}</td>
                  <td className="amount-cell">
                    {formatCurrency(transaction.totalAmount)}
                  </td>
                  <td className="notes-cell">
                    {transaction.notes || '-'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {filteredTransactions.length > 0 && (
        <div className="transaction-summary">
          <p>Showing {filteredTransactions.length} {filter.toLowerCase()} transaction(s)</p>
        </div>
      )}
    </div>
  );
};

export default TransactionHistory;
