# ✅ Final Setup Checklist

## Before You Start - Verification List

### System Requirements
- [ ] Node.js v16+ installed (`node --version`)
- [ ] npm v7+ installed (`npm --version`)
- [ ] Git installed (optional)
- [ ] Code editor installed (VS Code recommended)
- [ ] Modern browser (Chrome, Firefox, Safari, Edge)

### Backend Setup
- [ ] Trading-Backend project available
- [ ] Java JDK installed
- [ ] Backend compiles without errors
- [ ] Backend runs on `http://localhost:8080`
- [ ] Can access `http://localhost:8080` in browser
- [ ] CORS enabled for frontend origin

### API Key Setup
- [ ] Alpha Vantage account created
- [ ] API key obtained from https://www.alphavantage.co/support/#api-key
- [ ] API key copied to clipboard
- [ ] `.env` file exists in project root
- [ ] API key pasted into `.env` file
- [ ] `.env` file saved

### Project Setup
- [ ] Navigated to project directory
- [ ] `package.json` exists
- [ ] Ran `npm install` successfully
- [ ] `node_modules` folder created
- [ ] No installation errors

### Configuration Check
- [ ] `.env` file has correct API key format:
  ```
  VITE_ALPHA_VANTAGE_API_KEY=YOUR_ACTUAL_KEY_HERE
  VITE_API_BASE_URL=http://localhost:8080/api
  ```
- [ ] No spaces around `=` in `.env`
- [ ] No quotes around API key
- [ ] File is saved

### Starting the Application
- [ ] Backend started first
- [ ] Frontend started with `npm run dev`
- [ ] No error messages in terminal
- [ ] Development server running on port 3000
- [ ] Can open `http://localhost:3000` in browser

### Application Verification
- [ ] Dashboard page loads
- [ ] Header displays "MRU Trading Platform"
- [ ] Navigation links visible
- [ ] No console errors in browser DevTools (F12)
- [ ] Market Overview section loads data

### User Management Test
- [ ] Can navigate to "User Management" page
- [ ] Registration form visible
- [ ] Can fill out registration form
- [ ] Registration creates user with $100,000 balance
- [ ] Login form visible
- [ ] Can login with username
- [ ] User list displays registered users

### Market Data Test
- [ ] Can navigate to "Market" page
- [ ] Stock search box visible
- [ ] Popular stocks chips display
- [ ] Can click on popular stock (e.g., AAPL)
- [ ] Stock quote loads with real-time data
- [ ] Price chart displays
- [ ] Market overview shows gainers/losers

### Trading Test
- [ ] Can navigate to "Trading" page
- [ ] Must be logged in (redirects to login if not)
- [ ] Balance displays correctly
- [ ] Buy tab visible
- [ ] Can enter stock symbol
- [ ] "Fetch Current Price" button works
- [ ] Can buy stocks (balance decreases)
- [ ] Sell tab visible
- [ ] Portfolio holdings display in sell tab
- [ ] Can sell to another user (P2P)

### Portfolio Test
- [ ] Can navigate to "Portfolio" page
- [ ] Must be logged in
- [ ] Holdings table displays
- [ ] Current prices update
- [ ] Profit/Loss calculates correctly
- [ ] Pie chart shows distribution
- [ ] Transaction history displays
- [ ] Can filter transactions (ALL/BUY/SELL)

### Mobile Responsiveness Test
- [ ] Open browser DevTools (F12)
- [ ] Toggle device toolbar (mobile view)
- [ ] Test on iPhone viewport
- [ ] Test on iPad viewport
- [ ] All pages readable on mobile
- [ ] Navigation works on mobile
- [ ] Forms usable on mobile
- [ ] Charts display on mobile

### Performance Check
- [ ] Pages load within 2-3 seconds
- [ ] API calls complete successfully
- [ ] Charts render smoothly
- [ ] No lag when navigating
- [ ] Auto-refresh works (60 seconds)

### Error Handling Test
- [ ] Try invalid stock symbol - shows error
- [ ] Try buying with insufficient funds - shows error
- [ ] Try selling more than owned - shows error
- [ ] Backend offline - shows connection error
- [ ] Invalid API key - shows API error

---

## 🎯 Quick Test Scenario

### Complete User Journey (5 minutes)
1. [ ] Start backend
2. [ ] Start frontend
3. [ ] Register user "testuser"
4. [ ] Login as "testuser"
5. [ ] Search for "AAPL"
6. [ ] View AAPL quote and chart
7. [ ] Buy 10 shares of AAPL
8. [ ] Check portfolio (should show 10 AAPL)
9. [ ] Check transaction history
10. [ ] Register second user "buyer"
11. [ ] Sell 5 AAPL to "buyer"
12. [ ] Verify portfolio shows 5 AAPL
13. [ ] Login as "buyer"
14. [ ] Verify "buyer" has 5 AAPL

**If all 14 steps work → ✅ System is working perfectly!**

---

## 🐛 Troubleshooting Checklist

### Frontend Won't Start
- [ ] Check if port 3000 is available
- [ ] Run `npm install` again
- [ ] Delete `node_modules` and reinstall
- [ ] Check for syntax errors in package.json
- [ ] Try different terminal

### Backend Connection Issues
- [ ] Ping localhost:8080 in browser
- [ ] Check backend console for errors
- [ ] Verify backend is running
- [ ] Check firewall settings
- [ ] Verify CORS configuration

### API Key Issues
- [ ] Verify key format (no quotes, no spaces)
- [ ] Check .env file location (project root)
- [ ] Restart dev server after .env changes
- [ ] Try key directly in browser:
  ```
  https://www.alphavantage.co/query?function=GLOBAL_QUOTE&symbol=AAPL&apikey=YOUR_KEY
  ```
- [ ] Check API rate limit (5/min)

### No Data Showing
- [ ] Check browser console for errors
- [ ] Check Network tab in DevTools
- [ ] Verify API responses (200 OK)
- [ ] Check data format in console.log
- [ ] Verify backend endpoints work

### Styling Issues
- [ ] Check if CSS files imported
- [ ] Clear browser cache (Ctrl+Shift+R)
- [ ] Check for CSS syntax errors
- [ ] Verify className vs class
- [ ] Check browser compatibility

---

## 📊 API Rate Limit Check

Alpha Vantage Free Tier: **5 calls per minute**

### How to Monitor:
- [ ] Open browser DevTools
- [ ] Go to Network tab
- [ ] Filter by "alpha"
- [ ] Count requests in last 60 seconds
- [ ] If > 5, wait before next request

### Rate Limit Solutions:
- [ ] Use auto-refresh wisely
- [ ] Cache data in state
- [ ] Use popular stocks chips
- [ ] Wait 60 seconds between searches
- [ ] Consider upgrading API plan

---

## 🔍 Console Check

### Expected Console Messages (Good):
```
✅ "Vite server running"
✅ "Fetching stock quote for: AAPL"
✅ "User logged in successfully"
✅ "Trade executed successfully"
```

### Error Messages to Fix:
```
❌ "Cannot connect to backend"
   → Check backend is running

❌ "Invalid API key"
   → Check .env configuration

❌ "Rate limit exceeded"
   → Wait 60 seconds

❌ "CORS error"
   → Enable CORS in backend
```

---

## 📱 Browser Testing Matrix

### Desktop Browsers
- [ ] Chrome (latest)
- [ ] Firefox (latest)
- [ ] Safari (latest)
- [ ] Edge (latest)

### Mobile Browsers
- [ ] Chrome Mobile
- [ ] Safari iOS
- [ ] Samsung Internet

### Screen Sizes
- [ ] 320px (mobile)
- [ ] 768px (tablet)
- [ ] 1024px (laptop)
- [ ] 1920px (desktop)

---

## 🎓 Demo Preparation Checklist

### Before Class/Demo
- [ ] Backend running and tested
- [ ] Frontend running and tested
- [ ] Created 2-3 test users
- [ ] Added sample trades
- [ ] Portfolio has data
- [ ] Charts displaying
- [ ] No console errors
- [ ] Slides/notes prepared

### During Demo
- [ ] Show dashboard first
- [ ] Demonstrate user registration
- [ ] Show market data live
- [ ] Execute live trade
- [ ] Show portfolio update
- [ ] Demonstrate P2P selling
- [ ] Show charts and analytics
- [ ] Answer questions

### Common Demo Questions
- [ ] "How is data real-time?" → Alpha Vantage API
- [ ] "Can I lose money?" → No, simulated
- [ ] "Is backend secure?" → Educational demo
- [ ] "Mobile app version?" → Responsive web
- [ ] "How to deploy?" → Covered in docs

---

## ✅ Final Verification

Before declaring "Ready for Demo":
- [ ] All pages accessible
- [ ] All features working
- [ ] No console errors
- [ ] No visual glitches
- [ ] Data loads correctly
- [ ] Forms submit successfully
- [ ] Charts render properly
- [ ] Mobile responsive
- [ ] Documentation available
- [ ] README.md reviewed
- [ ] QUICKSTART.md reviewed

---

## 🎉 Ready for Demo!

If all checkboxes are checked:
- ✅ System is fully operational
- ✅ Ready for student demonstration
- ✅ All features working
- ✅ Professional presentation ready

---

## 📚 Quick Reference

### Important URLs
- **Frontend**: http://localhost:3000
- **Backend**: http://localhost:8080
- **Alpha Vantage**: https://www.alphavantage.co
- **React Docs**: https://react.dev
- **Vite Docs**: https://vitejs.dev

### Important Files
- `.env` - API configuration
- `package.json` - Dependencies
- `vite.config.js` - Dev server config
- `README.md` - Full documentation
- `QUICKSTART.md` - Setup guide

### Important Commands
```bash
npm install          # Install dependencies
npm run dev         # Start dev server
npm run build       # Build for production
npm run preview     # Preview production build
```

### Default Test User
```
Username: testuser
Email: test@example.com
Password: test123
Balance: $100,000
```

---

## 💡 Tips for Success

1. **Start Backend First**: Always ensure backend is running before frontend
2. **Check Console**: F12 → Console for debugging
3. **Clear Cache**: Ctrl+Shift+R if seeing old data
4. **Rate Limits**: Wait between API calls
5. **Test Users**: Create multiple for P2P demo
6. **Documentation**: Keep README handy
7. **Practice**: Run through demo once before presenting

---

## 📧 Help & Support

If issues persist:
1. Check this checklist again
2. Review QUICKSTART.md
3. Check browser console
4. Review backend logs
5. Contact instructor

---

**✅ Checklist Complete → Ready to Start!**

*Save this file for reference during setup and troubleshooting.*
