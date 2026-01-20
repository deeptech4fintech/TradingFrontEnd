# 🚀 Quick Start Guide - Malla Reddy University Trading Platform

## Step-by-Step Setup Instructions

### Step 1: Get Your Alpha Vantage API Key
1. Visit: https://www.alphavantage.co/support/#api-key
2. Enter your email address
3. Click "GET FREE API KEY"
4. Copy the API key you receive

### Step 2: Configure the API Key
1. Open the `.env` file in the project root
2. Replace `YOUR_API_KEY_HERE` with your actual API key:
```env
VITE_ALPHA_VANTAGE_API_KEY=ABC123XYZ456  # Your actual key
```

### Step 3: Start the Backend
1. Navigate to your Trading-Backend project
2. Run the Spring Boot application:
```bash
./mvnw spring-boot:run
# OR
java -jar target/trading-backend.jar
```
3. Verify it's running at: http://localhost:8080

### Step 4: Install Frontend Dependencies
```bash
cd /Users/rbash00/Desktop/ReactPractise/trading-front-end
npm install
```

### Step 5: Start the Frontend
```bash
npm run dev
```

### Step 6: Open in Browser
Navigate to: **http://localhost:3000**

---

## 🎯 First Time User Flow

### 1. Register a New User
- Go to "User Management" page
- Click "Register" tab
- Fill in:
  - Username: `john_doe`
  - Email: `john@example.com`
  - Password: `password123`
- Click "Register"
- You'll get $100,000 starting balance!

### 2. Login
- Switch to "Login" tab
- Enter your username: `john_doe`
- Click "Login"

### 3. Explore the Market
- Go to "Market" page
- Try searching for popular stocks:
  - **AAPL** - Apple Inc.
  - **GOOGL** - Google
  - **MSFT** - Microsoft
  - **TSLA** - Tesla
  - **AMZN** - Amazon
- Click on a stock to see:
  - Real-time quote
  - Price chart
  - Daily changes

### 4. Make Your First Trade
- Go to "Trading" page
- Click "Buy" tab
- Enter stock symbol: `AAPL`
- Enter quantity: `10`
- Click "Fetch Current Price"
- Review the total cost
- Click "Buy Stock"
- ✅ Success! You now own 10 shares of Apple

### 5. Check Your Portfolio
- Go to "Portfolio" page
- View your holdings:
  - Symbol: AAPL
  - Quantity: 10 shares
  - Average Price: $XXX.XX
  - Current Price: $XXX.XX (updated real-time)
  - Profit/Loss: $XX.XX
- See the pie chart showing your portfolio distribution
- Check transaction history at the bottom

### 6. Sell Stocks (P2P Trading)
- Create another user account (follow steps 1-2 with different username)
- Go to "Trading" page
- Click "Sell" tab
- Select the stock you want to sell from your portfolio
- Enter quantity to sell
- Enter the buyer's username
- Click "Sell Stock"
- ✅ The shares are transferred!

---

## 🎨 Application Pages Overview

### 🏠 Dashboard
- Welcome message
- Features overview
- Real-time market overview (top gainers/losers)
- Tech stack information

### 👤 User Management
- Register new users
- Login existing users
- View all registered users

### 📊 Market
- Search for stocks
- View real-time quotes
- Interactive price charts
- Market overview (gainers/losers/active)

### 💰 Trading
- **Buy Tab**: Purchase stocks with real-time pricing
- **Sell Tab**: Sell stocks to other users (P2P)
- View current balance

### 📈 Portfolio
- View all your stock holdings
- See profit/loss for each position
- Portfolio distribution pie chart
- Complete transaction history

---

## 🔍 Testing the Application

### Test Scenario 1: Basic Trading
1. Register user: `alice`
2. Login as `alice`
3. Buy 50 shares of AAPL
4. Check portfolio
5. View transaction history

### Test Scenario 2: P2P Trading
1. Register two users: `bob` and `charlie`
2. Login as `bob`
3. Buy 100 shares of GOOGL
4. Login as `bob` again
5. Sell 50 shares to `charlie`
6. Login as `charlie`
7. Check portfolio - you should see 50 shares of GOOGL

### Test Scenario 3: Market Analysis
1. Go to Market page
2. Search for "technology" stocks
3. Compare multiple stock charts
4. Check market overview for trending stocks

---

## ⚠️ Common Issues & Solutions

### Issue 1: "Cannot fetch stock price"
**Solution**: 
- Check your Alpha Vantage API key in `.env`
- Verify internet connection
- Wait 60 seconds (API rate limit)

### Issue 2: "Backend connection error"
**Solution**:
- Ensure Spring Boot backend is running on port 8080
- Check backend console for errors
- Verify CORS is enabled in backend

### Issue 3: Port 3000 already in use
**Solution**:
```bash
# Stop the existing process
lsof -ti:3000 | xargs kill -9

# Or change port in vite.config.js
```

### Issue 4: Balance not updating after trade
**Solution**:
- Click the "Refresh Balance" button
- Reload the page
- Check backend logs for transaction status

---

## 📊 Alpha Vantage API Rate Limits

**Free Tier**: 5 API calls per minute, 500 calls per day

**Tips to Avoid Rate Limits**:
- Use the auto-refresh wisely (every 60 seconds)
- Avoid rapid searching
- Use popular stock chips instead of searching
- Consider upgrading for unlimited calls

---

## 🎓 Learning Resources

### React
- Official Docs: https://react.dev
- React Router: https://reactrouter.com

### Alpha Vantage
- Documentation: https://www.alphavantage.co/documentation/
- API Support: https://www.alphavantage.co/support/

### Recharts
- Documentation: https://recharts.org
- Examples: https://recharts.org/en-US/examples

### Axios
- Documentation: https://axios-http.com
- Guide: https://axios-http.com/docs/intro

---

## 🛠️ Development Tips

### Hot Reload
The app uses Vite's hot module replacement (HMR). Changes to files will automatically reflect in the browser.

### Browser DevTools
- Press `F12` to open DevTools
- Check Console for errors
- Use Network tab to monitor API calls
- Use React DevTools extension

### Debugging API Calls
All API calls are logged in the browser console:
```javascript
console.log('Fetching stock quote for:', symbol);
console.log('Response:', data);
```

---

## 💡 Practice Exercises

### Exercise 1: Portfolio Management
1. Create a user with $100,000
2. Buy stocks from 5 different companies
3. Track your total profit/loss
4. Try to maximize your portfolio value

### Exercise 2: Market Research
1. Compare 10 different stocks
2. Identify top 3 gainers of the day
3. Analyze their price charts
4. Make informed trading decisions

### Exercise 3: P2P Trading
1. Create 3 users
2. Distribute stocks among them through trading
3. Track all transactions
4. Calculate net profit for each user

---

## 📧 Getting Help

If you encounter issues:
1. Check this guide first
2. Review the main README.md
3. Check browser console for errors
4. Verify backend logs
5. Contact your instructor

---

## ✅ Checklist Before Starting

- [ ] Node.js installed (v16+)
- [ ] npm installed (v7+)
- [ ] Backend running on port 8080
- [ ] Alpha Vantage API key obtained
- [ ] `.env` file configured
- [ ] Dependencies installed (`npm install`)
- [ ] Development server started (`npm run dev`)
- [ ] Browser opened to http://localhost:3000

---

## 🎉 You're Ready!

Everything is set up. Now you can:
- ✅ Register users
- ✅ Search for stocks
- ✅ View real-time market data
- ✅ Buy and sell stocks
- ✅ Track your portfolio
- ✅ Learn full-stack development!

**Happy Trading! 📈🚀**

---

**Need Help?** Check the main [README.md](./README.md) for detailed information.
