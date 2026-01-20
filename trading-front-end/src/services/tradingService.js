import api from './api';

const tradingService = {
  // Buy stocks
  buyStock: async (tradeData) => {
    try {
      const response = await api.post('/trading/buy', tradeData);
      return response.data;
    } catch (error) {
      // Extract detailed error information
      if (error.response) {
        const errorData = error.response.data;
        const statusCode = error.response.status;
        
        // Create detailed error object
        const errorInfo = {
          message: errorData.message || errorData.error || 'Buy operation failed',
          status: statusCode,
          details: errorData.details || null,
        };
        
        throw errorInfo;
      }
      throw { message: error.message || 'Network error occurred', status: 500 };
    }
  },

  // Sell stocks
  sellStock: async (sellData) => {
    try {
      const response = await api.post('/trading/sell', sellData);
      return response.data;
    } catch (error) {
      // Extract detailed error information
      if (error.response) {
        const errorData = error.response.data;
        const statusCode = error.response.status;
        
        // Create detailed error object
        const errorInfo = {
          message: errorData.message || errorData.error || 'Sell operation failed',
          status: statusCode,
          details: errorData.details || null,
        };
        
        throw errorInfo;
      }
      throw { message: error.message || 'Network error occurred', status: 500 };
    }
  },

  // Get user portfolio
  getUserPortfolio: async (userId) => {
    try {
      const response = await api.get(`/trading/portfolio/${userId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },

  // Get user transactions
  getUserTransactions: async (userId) => {
    try {
      const response = await api.get(`/trading/transactions/${userId}`);
      return response.data;
    } catch (error) {
      throw error.response?.data || error.message;
    }
  },
};

export default tradingService;
