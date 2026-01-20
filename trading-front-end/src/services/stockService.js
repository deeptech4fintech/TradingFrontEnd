import api from './api';
import axios from 'axios';

const ALPHA_VANTAGE_API_KEY = import.meta.env.VITE_ALPHA_VANTAGE_API_KEY || 'demo';
const ALPHA_VANTAGE_BASE_URL = 'https://www.alphavantage.co/query';

// Mock stock data for demo purposes when API fails
const MOCK_STOCK_DATA = {
  'AAPL': { name: 'Apple Inc.', basePrice: 185.50 },
  'GOOGL': { name: 'Alphabet Inc.', basePrice: 142.30 },
  'MSFT': { name: 'Microsoft Corporation', basePrice: 378.90 },
  'AMZN': { name: 'Amazon.com Inc.', basePrice: 155.20 },
  'TSLA': { name: 'Tesla Inc.', basePrice: 248.50 },
  'META': { name: 'Meta Platforms Inc.', basePrice: 355.70 },
  'NVDA': { name: 'NVIDIA Corporation', basePrice: 495.20 },
  'NFLX': { name: 'Netflix Inc.', basePrice: 485.30 },
  'JPM': { name: 'JPMorgan Chase & Co.', basePrice: 168.40 },
  'V': { name: 'Visa Inc.', basePrice: 265.80 },
};

// Generate realistic mock quote data
const generateMockQuote = (symbol) => {
  const mockData = MOCK_STOCK_DATA[symbol.toUpperCase()];
  if (!mockData) {
    throw new Error('Invalid stock symbol');
  }

  // Add random variation to make it feel real-time
  const variation = (Math.random() - 0.5) * 10; // Random between -5 and +5
  const price = mockData.basePrice + variation;
  const change = (Math.random() - 0.5) * 5; // Random change
  const changePercent = ((change / price) * 100).toFixed(2);

  return {
    symbol: symbol.toUpperCase(),
    price: parseFloat(price.toFixed(2)),
    change: parseFloat(change.toFixed(2)),
    changePercent: `${changePercent}%`,
    volume: Math.floor(Math.random() * 10000000) + 1000000,
    latestDay: new Date().toISOString().split('T')[0],
    previousClose: parseFloat((price - change).toFixed(2)),
    open: parseFloat((price + Math.random() * 2 - 1).toFixed(2)),
    high: parseFloat((price + Math.random() * 3).toFixed(2)),
    low: parseFloat((price - Math.random() * 3).toFixed(2)),
  };
};

const stockService = {
  // Get stock quote from backend (Finnhub)
  getStockQuote: async (symbol) => {
    try {
      const response = await api.get(`/stocks/quote/${symbol}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Get real-time quote from Alpha Vantage (with mock fallback)
  getAlphaVantageQuote: async (symbol) => {
    try {
      const response = await axios.get(ALPHA_VANTAGE_BASE_URL, {
        params: {
          function: 'GLOBAL_QUOTE',
          symbol: symbol,
          apikey: ALPHA_VANTAGE_API_KEY,
        },
      });
      
      const quote = response.data['Global Quote'];
      
      // If API returns empty data or we're using demo key, use mock data
      if (!quote || Object.keys(quote).length === 0) {
        console.log('Using mock data for symbol:', symbol);
        return generateMockQuote(symbol);
      }

      return {
        symbol: quote['01. symbol'],
        price: parseFloat(quote['05. price']),
        change: parseFloat(quote['09. change']),
        changePercent: quote['10. change percent'],
        volume: parseInt(quote['06. volume']),
        latestDay: quote['07. latest trading day'],
        previousClose: parseFloat(quote['08. previous close']),
        open: parseFloat(quote['02. open']),
        high: parseFloat(quote['03. high']),
        low: parseFloat(quote['04. low']),
      };
    } catch (error) {
      console.log('Alpha Vantage API failed, using mock data for:', symbol);
      // Fallback to mock data
      return generateMockQuote(symbol);
    }
  },

  // Get intraday data from Alpha Vantage (with mock fallback)
  getIntradayData: async (symbol, interval = '5min') => {
    try {
      const response = await axios.get(ALPHA_VANTAGE_BASE_URL, {
        params: {
          function: 'TIME_SERIES_INTRADAY',
          symbol: symbol,
          interval: interval,
          apikey: ALPHA_VANTAGE_API_KEY,
        },
      });

      const timeSeries = response.data[`Time Series (${interval})`];
      if (!timeSeries) {
        throw new Error('No intraday data available');
      }

      // Convert to array format for charts
      return Object.entries(timeSeries).map(([time, data]) => ({
        time,
        open: parseFloat(data['1. open']),
        high: parseFloat(data['2. high']),
        low: parseFloat(data['3. low']),
        close: parseFloat(data['4. close']),
        volume: parseInt(data['5. volume']),
      })).reverse();
    } catch (error) {
      console.log('Alpha Vantage API failed, generating mock intraday data for:', symbol);
      // Generate mock intraday data
      const mockData = MOCK_STOCK_DATA[symbol.toUpperCase()];
      if (!mockData) {
        throw new Error('Invalid stock symbol');
      }
      
      const data = [];
      const now = new Date();
      let basePrice = mockData.basePrice;
      
      for (let i = 0; i < 50; i++) {
        const time = new Date(now.getTime() - i * 5 * 60000); // 5 min intervals
        const variation = (Math.random() - 0.5) * 2;
        const open = basePrice;
        const close = basePrice + variation;
        const high = Math.max(open, close) + Math.random();
        const low = Math.min(open, close) - Math.random();
        
        data.unshift({
          time: time.toISOString().split('T')[1].substring(0, 5),
          open: parseFloat(open.toFixed(2)),
          high: parseFloat(high.toFixed(2)),
          low: parseFloat(low.toFixed(2)),
          close: parseFloat(close.toFixed(2)),
          volume: Math.floor(Math.random() * 100000) + 10000,
        });
        
        basePrice = close;
      }
      
      return data;
    }
  },

  // Get daily time series (with mock fallback)
  getDailyTimeSeries: async (symbol) => {
    try {
      const response = await axios.get(ALPHA_VANTAGE_BASE_URL, {
        params: {
          function: 'TIME_SERIES_DAILY',
          symbol: symbol,
          apikey: ALPHA_VANTAGE_API_KEY,
        },
      });

      const timeSeries = response.data['Time Series (Daily)'];
      if (!timeSeries) {
        throw new Error('No daily data available');
      }

      // Get last 30 days
      return Object.entries(timeSeries)
        .slice(0, 30)
        .map(([date, data]) => ({
          date,
          open: parseFloat(data['1. open']),
          high: parseFloat(data['2. high']),
          low: parseFloat(data['3. low']),
          close: parseFloat(data['4. close']),
          volume: parseInt(data['5. volume']),
        }))
        .reverse();
    } catch (error) {
      console.log('Alpha Vantage API failed, generating mock daily data for:', symbol);
      // Generate mock daily data
      const mockData = MOCK_STOCK_DATA[symbol.toUpperCase()];
      if (!mockData) {
        throw new Error('Invalid stock symbol');
      }
      
      const data = [];
      const now = new Date();
      let basePrice = mockData.basePrice;
      
      for (let i = 29; i >= 0; i--) {
        const date = new Date(now.getTime() - i * 24 * 60 * 60000);
        const variation = (Math.random() - 0.5) * 5;
        const open = basePrice;
        const close = basePrice + variation;
        const high = Math.max(open, close) + Math.random() * 2;
        const low = Math.min(open, close) - Math.random() * 2;
        
        data.push({
          date: date.toISOString().split('T')[0],
          open: parseFloat(open.toFixed(2)),
          high: parseFloat(high.toFixed(2)),
          low: parseFloat(low.toFixed(2)),
          close: parseFloat(close.toFixed(2)),
          volume: Math.floor(Math.random() * 10000000) + 1000000,
        });
        
        basePrice = close;
      }
      
      return data;
    }
  },

  // Search for stocks (with mock fallback)
  searchStocks: async (keywords) => {
    try {
      const response = await axios.get(ALPHA_VANTAGE_BASE_URL, {
        params: {
          function: 'SYMBOL_SEARCH',
          keywords: keywords,
          apikey: ALPHA_VANTAGE_API_KEY,
        },
      });

      return response.data.bestMatches?.map((match) => ({
        symbol: match['1. symbol'],
        name: match['2. name'],
        type: match['3. type'],
        region: match['4. region'],
        currency: match['8. currency'],
      })) || [];
    } catch (error) {
      console.log('Alpha Vantage API failed, using mock search for:', keywords);
      // Fallback to mock search
      const upperKeywords = keywords.toUpperCase();
      return Object.entries(MOCK_STOCK_DATA)
        .filter(([symbol, data]) => 
          symbol.includes(upperKeywords) || 
          data.name.toUpperCase().includes(upperKeywords)
        )
        .map(([symbol, data]) => ({
          symbol,
          name: data.name,
          type: 'Equity',
          region: 'United States',
          currency: 'USD',
        }));
    }
  },

  // Get top gainers and losers
  getTopGainersLosers: async () => {
    try {
      const response = await axios.get(ALPHA_VANTAGE_BASE_URL, {
        params: {
          function: 'TOP_GAINERS_LOSERS',
          apikey: ALPHA_VANTAGE_API_KEY,
        },
      });

      return {
        topGainers: response.data.top_gainers?.slice(0, 10) || [],
        topLosers: response.data.top_losers?.slice(0, 10) || [],
        mostActive: response.data.most_actively_traded?.slice(0, 10) || [],
      };
    } catch (error) {
      console.error('Alpha Vantage Top Movers Error:', error);
      throw error.response?.data || error.message;
    }
  },

  // Get company overview
  getCompanyOverview: async (symbol) => {
    try {
      const response = await axios.get(ALPHA_VANTAGE_BASE_URL, {
        params: {
          function: 'OVERVIEW',
          symbol: symbol,
          apikey: ALPHA_VANTAGE_API_KEY,
        },
      });

      return response.data;
    } catch (error) {
      console.error('Alpha Vantage Overview Error:', error);
      throw error.response?.data || error.message;
    }
  },

  // Get news sentiment
  getNewsSentiment: async (tickers) => {
    try {
      const response = await axios.get(ALPHA_VANTAGE_BASE_URL, {
        params: {
          function: 'NEWS_SENTIMENT',
          tickers: tickers,
          apikey: ALPHA_VANTAGE_API_KEY,
        },
      });

      return response.data.feed || [];
    } catch (error) {
      console.error('Alpha Vantage News Error:', error);
      throw error.response?.data || error.message;
    }
  },
};

export default stockService;
