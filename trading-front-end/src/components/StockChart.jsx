import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import stockService from '../services/stockService';
import './StockChart.css';

const StockChart = ({ symbol }) => {
  const [chartData, setChartData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [timeframe, setTimeframe] = useState('daily'); // intraday or daily

  useEffect(() => {
    if (symbol) {
      loadChartData();
    }
  }, [symbol, timeframe]);

  const loadChartData = async () => {
    try {
      setLoading(true);
      setError('');
      
      let data;
      if (timeframe === 'intraday') {
        data = await stockService.getIntradayData(symbol, '15min');
        setChartData(data.slice(-40)); // Last 40 data points
      } else {
        data = await stockService.getDailyTimeSeries(symbol);
        setChartData(data);
      }
    } catch (err) {
      setError('Failed to load chart data');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateStr) => {
    if (timeframe === 'intraday') {
      return dateStr.split(' ')[1]; // Show only time
    }
    return dateStr.split('-').slice(1).join('/'); // Show MM/DD
  };

  const formatPrice = (value) => {
    return `$${value.toFixed(2)}`;
  };

  if (!symbol) {
    return (
      <div className="chart-placeholder">
        <p>Select a stock to view price chart</p>
      </div>
    );
  }

  if (loading) {
    return <div className="loading">Loading chart...</div>;
  }

  if (error) {
    return <div className="alert alert-error">{error}</div>;
  }

  if (chartData.length === 0) {
    return <div className="alert alert-info">No chart data available</div>;
  }

  return (
    <div className="stock-chart-container">
      <div className="chart-header">
        <h3>{symbol} Price Chart</h3>
        <div className="timeframe-selector">
          <button
            className={`timeframe-btn ${timeframe === 'intraday' ? 'active' : ''}`}
            onClick={() => setTimeframe('intraday')}
          >
            Intraday
          </button>
          <button
            className={`timeframe-btn ${timeframe === 'daily' ? 'active' : ''}`}
            onClick={() => setTimeframe('daily')}
          >
            Daily (30d)
          </button>
        </div>
      </div>

      <ResponsiveContainer width="100%" height={400}>
        <LineChart data={chartData} margin={{ top: 5, right: 30, left: 20, bottom: 5 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="#e0e0e0" />
          <XAxis 
            dataKey={timeframe === 'intraday' ? 'time' : 'date'} 
            tickFormatter={formatDate}
            stroke="#666"
          />
          <YAxis 
            domain={['auto', 'auto']} 
            tickFormatter={formatPrice}
            stroke="#666"
          />
          <Tooltip 
            formatter={(value) => formatPrice(value)}
            labelFormatter={formatDate}
            contentStyle={{ backgroundColor: '#fff', border: '1px solid #ccc' }}
          />
          <Legend />
          <Line 
            type="monotone" 
            dataKey="close" 
            stroke="#2196F3" 
            strokeWidth={2}
            dot={false}
            name="Close Price"
          />
          <Line 
            type="monotone" 
            dataKey="high" 
            stroke="#4CAF50" 
            strokeWidth={1}
            dot={false}
            name="High"
          />
          <Line 
            type="monotone" 
            dataKey="low" 
            stroke="#f44336" 
            strokeWidth={1}
            dot={false}
            name="Low"
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default StockChart;
