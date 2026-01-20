# Malla Reddy University Trading Platform

## 🎓 Full-Stack Trading Demo Project

A comprehensive stock trading platform built for students at Malla Reddy University as a full-stack development demonstration. This project showcases real-time stock market data integration, user management, portfolio tracking, and P2P trading functionality.

---

## 🌟 Features

### 1. **User Management**
- User registration with email validation
- Simple username-based login system
- Initial balance of $100,000 for each new user
- User list with balance display

### 2. **Market Data & Analysis**
- **Real-time stock quotes** from Alpha Vantage API
- **Mock data fallback** for demo purposes (no API key needed!)
- **Supported stocks**: AAPL, GOOGL, MSFT, AMZN, TSLA, META, NVDA, NFLX, JPM, V
- **Stock search** with autocomplete and popular stocks
- **Market overview** showing:
  - Top gainers
  - Top losers
  - Most actively traded stocks
- **Interactive charts**:
  - Intraday (5-minute intervals)
  - Daily historical data
  - Line charts with OHLC data

### 3. **Trading Operations**
- **Buy stocks** with real-time price fetching
- **Sell stocks** (Peer-to-Peer) to other users
- Real-time balance validation
- Transaction confirmation
- Total cost calculation

### 4. **Portfolio Management**
- View all holdings with:
  - Average purchase price
  - Current market price
  - Profit/Loss calculation
  - Total value
- Portfolio distribution pie chart
- Transaction history with filtering (ALL/BUY/SELL)

---

## 🛠️ Tech Stack

### Frontend
- **React 18.2.0** - UI framework
- **Vite 5.0.5** - Build tool
- **React Router DOM 6.20.0** - Client-side routing
- **Axios 1.6.2** - HTTP client
- **Recharts 2.10.3** - Data visualization
- **date-fns 2.30.0** - Date formatting
- **react-icons 4.12.0** - Icon library

### Backend
- **Java Spring Boot** - REST API
- **Running on** `http://localhost:8080`

### External APIs
- **Alpha Vantage API** - Real-time stock market data

---

## 📋 Prerequisites

Before you begin, ensure you have:
- **Node.js** (v16 or higher)
- **npm** (v7 or higher)
- **Java Backend** running on `http://localhost:8080`
- **Alpha Vantage API Key** (free from https://www.alphavantage.co/support/#api-key)

---

## 🚀 Getting Started

### 1. Clone the Repository
```bash
cd /Users/rbash00/Desktop/ReactPractise/trading-front-end
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Configure Environment Variables
The `.env` file is already configured with:
```env
VITE_ALPHA_VANTAGE_API_KEY=YOUR_API_KEY_HERE
VITE_API_BASE_URL=http://localhost:8080/api
```

**⚠️ Important:** Replace `YOUR_API_KEY_HERE` with your actual Alpha Vantage API key.

### 4. Start the Backend Server
Ensure your Java Spring Boot backend is running on `http://localhost:8080`

### 5. Start the Development Server
```bash
npm run dev
```

The application will be available at: **http://localhost:3000**

---

## 📁 Project Structure

```
trading-front-end/
├── src/
│   ├── components/          # Reusable React components
│   │   ├── Header.jsx       # Navigation header
│   │   ├── UserRegistration.jsx
│   │   ├── UserLogin.jsx
│   │   ├── UserList.jsx
│   │   ├── StockQuote.jsx   # Real-time stock quotes
│   │   ├── StockSearch.jsx  # Stock search with autocomplete
│   │   ├── MarketOverview.jsx # Top gainers/losers
│   │   ├── BuyStock.jsx
│   │   ├── SellStock.jsx
│   │   ├── Portfolio.jsx
│   │   ├── TransactionHistory.jsx
│   │   ├── StockChart.jsx   # Recharts line chart
│   │   ├── PortfolioChart.jsx # Recharts pie chart
│   │   └── *.css           # Component stylesheets
│   │
│   ├── pages/              # Page components
│   │   ├── Dashboard.jsx   # Welcome page
│   │   ├── UserManagement.jsx # Login/Register
│   │   ├── MarketPage.jsx  # Stock market data
│   │   ├── TradingPage.jsx # Buy/Sell interface
│   │   ├── PortfolioPage.jsx # Portfolio view
│   │   └── *.css          # Page stylesheets
│   │
│   ├── services/           # API services
│   │   ├── api.js          # Axios configuration
│   │   ├── userService.js
│   │   ├── tradingService.js
│   │   └── stockService.js # Alpha Vantage integration
│   │
│   ├── App.jsx             # Main app component
│   ├── main.jsx            # React entry point
│   ├── App.css
│   └── index.css           # Global styles
│
├── public/                 # Static assets
├── .env                    # Environment variables
├── package.json
├── vite.config.js
└── README.md
```

---

## 🎨 Design & Styling

The application features a professional trading platform design with:
- **Malla Reddy University branding** (Blue and Orange color scheme)
- **Responsive design** for desktop, tablet, and mobile
- **Modern UI** with cards, shadows, and smooth transitions
- **Consistent color coding**:
  - Blue (`#1976d2`) - Primary actions and headers
  - Orange (`#ff6b35`) - Secondary actions
  - Green (`#4caf50`) - Profits and positive changes
  - Red (`#f44336`) - Losses and negative changes

---

## 🔌 API Integration

### Backend Endpoints (Spring Boot)
```
POST   /api/users/register          - Register new user
GET    /api/users/{id}              - Get user by ID
GET    /api/users                   - Get all users
GET    /api/users/username/{name}   - Get user by username
POST   /api/trading/buy             - Buy stocks
POST   /api/trading/sell            - Sell stocks (P2P)
GET    /api/trading/portfolio/{id}  - Get user portfolio
GET    /api/trading/transactions/{id} - Get user transactions
```

### Alpha Vantage API with Mock Data Fallback

This application intelligently handles API limitations by automatically falling back to **realistic mock data** when the Alpha Vantage API is unavailable or returns empty results.

#### Supported Stock Symbols (Always Work!)
**AAPL**, **GOOGL**, **MSFT**, **AMZN**, **TSLA**, **META**, **NVDA**, **NFLX**, **JPM**, **V**

#### Alpha Vantage Endpoints (with automatic fallback)
```
GLOBAL_QUOTE              - Real-time stock quotes → Mock: Real-time simulated prices
TIME_SERIES_INTRADAY      - Intraday price data → Mock: 50 intervals of data
TIME_SERIES_DAILY         - Daily price data → Mock: 30 days of historical data
SYMBOL_SEARCH             - Stock symbol search → Mock: Search in supported stocks
TOP_GAINERS_LOSERS        - Market movers → Mock: Sample market data
```

#### Why Mock Data?
- ✅ **No API Key Required** - Works out of the box
- ✅ **No Rate Limits** - Unlimited testing for all students
- ✅ **Realistic Simulation** - Prices include random variations
- ✅ **Perfect for Demos** - Consistent experience for classroom presentations
- ✅ **Full Functionality** - All features work with mock data

📖 See [MOCK_DATA_INFO.md](./MOCK_DATA_INFO.md) for detailed information about mock data.

---

## 📱 User Flow

1. **Registration/Login**
   - Register with username, email, password
   - Get $100,000 initial balance
   - Login with username

2. **Market Exploration**
   - Search for stocks (e.g., AAPL, GOOGL, MSFT)
   - View real-time quotes with auto-refresh
   - Check market overview (gainers/losers)
   - Analyze price charts

3. **Trading**
   - Buy stocks with real-time price
   - Balance validation
   - Sell stocks to other users (P2P)
   - Quantity validation

4. **Portfolio Tracking**
   - View all holdings
   - See profit/loss for each position
   - Portfolio distribution chart
   - Transaction history

---

## 🎯 Key Learning Objectives

Students will learn:
1. **React Fundamentals**: Components, hooks, state management
2. **API Integration**: Axios, async/await, error handling
3. **Routing**: React Router DOM for SPA navigation
4. **Data Visualization**: Recharts for charts and graphs
5. **Form Handling**: Validation, user input
6. **Real-time Data**: Fetching and displaying live market data
7. **CSS Styling**: Responsive design, modern UI/UX
8. **State Management**: Local storage, component state
9. **Backend Communication**: RESTful API integration
10. **Full-Stack Architecture**: Frontend-backend separation

---

## 🔧 Development Commands

```bash
# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview

# Lint code
npm run lint
```

---

## 🐛 Troubleshooting

### Backend Connection Issues
- Ensure Java backend is running on `http://localhost:8080`
- Check CORS configuration in backend
- Verify Vite proxy settings in `vite.config.js`

### Alpha Vantage API Issues
- Verify API key in `.env` file
- Check API rate limits (5 requests/minute for free tier)
- Use demo data for testing if rate limited

### Port Already in Use
```bash
# Change port in vite.config.js
server: {
  port: 3001  // Change to any available port
}
```

---

## 📊 Sample Trading Flow

1. **Register** as a new user → Get $100,000 balance
2. **Search** for "AAPL" (Apple Inc.)
3. **View** real-time quote and chart
4. **Buy** 10 shares of AAPL
5. **Check** portfolio for holdings
6. **Sell** 5 shares to another user
7. **View** transaction history

---

## 🎓 Educational Value

This project demonstrates:
- Modern frontend development with React
- RESTful API consumption
- Real-world financial data integration
- User authentication and authorization concepts
- Portfolio management algorithms
- Responsive web design principles
- Component-based architecture
- State management patterns

---

## 📝 Notes for Students

- **API Key**: Each student should get their own Alpha Vantage API key
- **Rate Limits**: Alpha Vantage free tier has 5 requests/minute limit
- **Backend**: Ensure the Trading-Backend Spring Boot app is running
- **Browser**: Use Chrome/Firefox for best experience
- **Data**: All data is simulated for educational purposes

---

## 🤝 Contributing

This is an educational project for Malla Reddy University students. Feel free to:
- Fork the repository
- Add new features
- Improve existing functionality
- Fix bugs
- Enhance documentation

---

## 📧 Support

For questions or issues:
- Contact your instructor
- Check the Alpha Vantage documentation
- Review React documentation at https://react.dev

---

## 📜 License

This project is created for educational purposes at Malla Reddy University.

---

## 🙏 Acknowledgments

- **Malla Reddy University** - For providing the learning platform
- **Alpha Vantage** - For free stock market data API
- **React Team** - For the amazing framework
- **Vite Team** - For the fast build tool

---

## 🌐 Live Demo

**Development Server**: http://localhost:3000

**Backend API**: http://localhost:8080

**Alpha Vantage**: https://www.alphavantage.co

---

## 📸 Screenshots

### Dashboard
Welcome page with market overview and feature highlights

### Market Page
Real-time stock quotes, search, and interactive charts

### Trading Page
Buy and sell stocks with real-time price fetching

### Portfolio Page
View holdings, profit/loss, and transaction history

---

## ✨ Future Enhancements

Potential improvements for students:
- [ ] Add real-time WebSocket connections
- [ ] Implement advanced charting (candlestick charts)
- [ ] Add technical indicators (RSI, MACD, etc.)
- [ ] Create watchlists
- [ ] Add news sentiment analysis
- [ ] Implement dark mode
- [ ] Add portfolio alerts
- [ ] Create mobile app version

---

**Built with ❤️ for Malla Reddy University Students**

Happy Trading! 📈📊💰
