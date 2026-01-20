import React from 'react';
import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import './PortfolioChart.css';

const PortfolioChart = ({ portfolio }) => {
  if (!portfolio || portfolio.length === 0) {
    return (
      <div className="chart-placeholder">
        <p>No portfolio data to display</p>
      </div>
    );
  }

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884D8', '#82CA9D', '#FFC658', '#FF6B9D'];

  const chartData = portfolio.map((holding) => ({
    name: holding.symbol,
    value: parseFloat(holding.currentValue),
    quantity: holding.quantity,
  }));

  const formatCurrency = (value) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(value);
  };

  const CustomTooltip = ({ active, payload }) => {
    if (active && payload && payload.length) {
      return (
        <div className="custom-tooltip">
          <p className="label">{`${payload[0].name}`}</p>
          <p className="value">{`Value: ${formatCurrency(payload[0].value)}`}</p>
          <p className="shares">{`Shares: ${payload[0].payload.quantity}`}</p>
        </div>
      );
    }
    return null;
  };

  return (
    <div className="portfolio-chart-container">
      <h3>Portfolio Distribution</h3>
      <ResponsiveContainer width="100%" height={400}>
        <PieChart>
          <Pie
            data={chartData}
            cx="50%"
            cy="50%"
            labelLine={false}
            label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(1)}%`}
            outerRadius={120}
            fill="#8884d8"
            dataKey="value"
          >
            {chartData.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
            ))}
          </Pie>
          <Tooltip content={<CustomTooltip />} />
          <Legend />
        </PieChart>
      </ResponsiveContainer>
      
      <div className="portfolio-legend">
        {chartData.map((item, index) => (
          <div key={index} className="legend-item">
            <div className="legend-color" style={{ backgroundColor: COLORS[index % COLORS.length] }}></div>
            <span className="legend-symbol">{item.name}</span>
            <span className="legend-value">{formatCurrency(item.value)}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default PortfolioChart;
