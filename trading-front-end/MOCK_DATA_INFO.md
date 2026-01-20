# Mock Data Information

## Why Mock Data?

The Alpha Vantage API with a **"demo"** key has very limited functionality (only 5 API calls per day and limited symbols). To ensure students can fully test and demonstrate the trading platform, the application automatically falls back to **realistic mock data** when the API fails or returns empty results.

## Supported Stock Symbols (Mock Data)

The following stock symbols work perfectly with mock data:

| Symbol | Company Name              | Base Price |
|--------|---------------------------|------------|
| AAPL   | Apple Inc.                | $185.50    |
| GOOGL  | Alphabet Inc.             | $142.30    |
| MSFT   | Microsoft Corporation     | $378.90    |
| AMZN   | Amazon.com Inc.           | $155.20    |
| TSLA   | Tesla Inc.                | $248.50    |
| META   | Meta Platforms Inc.       | $355.70    |
| NVDA   | NVIDIA Corporation        | $495.20    |
| NFLX   | Netflix Inc.              | $485.30    |
| JPM    | JPMorgan Chase & Co.      | $168.40    |
| V      | Visa Inc.                 | $265.80    |

## Mock Data Features

✅ **Real-time Price Simulation**: Prices include random variations to simulate market movements  
✅ **Complete Quote Data**: Open, High, Low, Close, Volume, Change, Change%  
✅ **Intraday Charts**: 50 data points with 5-minute intervals  
✅ **Daily Charts**: 30 days of historical data  
✅ **Stock Search**: Search works for all supported symbols  
✅ **Trading**: Buy and sell stocks with simulated prices  

## How It Works

1. The app first tries to fetch data from Alpha Vantage API
2. If the API fails or returns empty data, it automatically switches to mock data
3. Mock data includes realistic price variations to simulate real market behavior
4. Each refresh generates slightly different prices to feel like real-time updates

## Getting a Real API Key (Optional)

For full functionality with any stock symbol:

1. Visit: https://www.alphavantage.co/support/#api-key
2. Fill out the form to get a **FREE** API key
3. Replace `VITE_ALPHA_VANTAGE_API_KEY=demo` in `.env` file with your key
4. Restart the development server

**Note**: Even with a free API key, you're limited to:
- 5 API calls per minute
- 500 API calls per day

## Testing Tips

- **Use the supported symbols above** for consistent testing
- The mock data is perfect for classroom demonstrations
- Students can test all features without worrying about API limits
- Prices change slightly on each refresh to simulate market movement

## For Instructors

This mock data feature allows you to:
- Demonstrate the full trading platform without API limitations
- Have multiple students test simultaneously without hitting rate limits
- Focus on teaching trading concepts rather than API troubleshooting
- Ensure consistent demo experiences

---

**Made for Malla Reddy University Students** 🎓
