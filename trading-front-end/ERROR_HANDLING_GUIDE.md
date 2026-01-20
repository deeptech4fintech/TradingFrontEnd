# Error Handling Guide - Trading Operations

## Enhanced Error Handling Features

### ✅ What's Been Enhanced

The trading platform now has **professional error handling** that:

1. **Captures backend status codes** (400, 404, 500, etc.)
2. **Displays user-friendly error messages** with icons
3. **Validates buyer usernames** before sending requests
4. **Provides detailed feedback** for all error scenarios
5. **Prevents common mistakes** (selling to yourself, invalid quantities)

---

## Error Scenarios & Messages

### 🔴 Sell Stock Errors

#### 1. Invalid Buyer Username (400 Bad Request)
**Trigger**: Enter a username that doesn't exist in the system

**Error Message**: 
```
❌ Buyer with username 'invaliduser' does not exist
```

**How to Test**:
1. Login as any user
2. Go to Trading page → Sell tab
3. Select a stock you own
4. Enter quantity: `1`
5. Enter buyer username: `invaliduser123`
6. Click "Sell Stock"
7. ✅ Error displays with ❌ icon and red background

---

#### 2. Empty Buyer Username
**Trigger**: Leave buyer username field empty

**Error Message**: 
```
❌ Please enter the buyer's username
```

**How to Test**:
1. Try to submit form with empty buyer username
2. ✅ Frontend validation prevents submission

---

#### 3. Selling to Yourself
**Trigger**: Enter your own username as buyer

**Error Message**: 
```
❌ You cannot sell stocks to yourself
```

**How to Test**:
1. Login as user "john_doe"
2. Try to sell to buyer "john_doe"
3. ✅ Frontend blocks the transaction

---

#### 4. Insufficient Shares
**Trigger**: Try to sell more shares than you own

**Error Message**: 
```
❌ You only have 10 shares of AAPL
```

**How to Test**:
1. Select a stock with 10 shares
2. Enter quantity: `20`
3. ✅ Error displays immediately

---

#### 5. No Stock Selected
**Trigger**: Submit without selecting a stock

**Error Message**: 
```
❌ Please select a stock from your portfolio
```

---

#### 6. Not Logged In
**Trigger**: Try to sell without logging in

**Error Message**: 
```
❌ Please login first
```

---

### 🔵 Buy Stock Errors

#### 1. Invalid Stock Symbol (400 Bad Request)
**Trigger**: Enter a symbol not in mock data or API fails

**Error Message**: 
```
❌ Invalid request: [Backend error message]
```

---

#### 2. Insufficient Balance
**Trigger**: Try to buy more than you can afford

**Error Message**: 
```
❌ Insufficient balance
```

**How to Test**:
1. Current balance: $10,000
2. Try to buy 1000 shares of AAPL @ $185 = $185,000
3. ✅ Error displays before API call

---

#### 3. Network Error (500 Server Error)
**Trigger**: Backend is down or unreachable

**Error Message**: 
```
❌ Server error: [Error details]
```

---

## Visual Error Display

### Error Alert Box Features:
- ⚠️ **Red background** (#ffebee)
- 🔴 **Red left border** (4px solid)
- ❌ **Warning icon** automatically added
- 📦 **Drop shadow** for prominence
- ⏱️ **Slide-in animation** (0.3s)
- 📱 **Responsive** on all devices

### Success Alert Box:
- ✅ **Green background** (#e8f5e9)
- 🟢 **Green left border**
- ✓ **Checkmark icon** automatically added
- 🎉 **Confirmation message** with details

---

## Testing Checklist

### Setup Test Users:
```bash
# Create 3 test users for P2P trading
User 1: alice (balance: $100,000)
User 2: bob (balance: $100,000)
User 3: charlie (balance: $100,000)
```

### Test Case 1: Invalid Buyer Name
- [ ] Login as `alice`
- [ ] Buy 10 shares of AAPL
- [ ] Try to sell 5 shares to `nonexistentuser`
- [ ] ✅ Verify error message displays with ❌ icon
- [ ] ✅ Verify error mentions "does not exist" or similar
- [ ] ✅ Verify status code 400 is captured

### Test Case 2: Valid P2P Transaction
- [ ] Login as `alice`
- [ ] Own at least 10 shares of GOOGL
- [ ] Sell 5 shares to `bob` (who exists)
- [ ] ✅ Success message with ✓ icon
- [ ] ✅ Portfolio updates automatically
- [ ] ✅ Transaction appears in history

### Test Case 3: Self-Selling Prevention
- [ ] Login as `alice`
- [ ] Try to sell to `alice`
- [ ] ✅ Frontend blocks with clear error
- [ ] ✅ No API call is made

### Test Case 4: Quantity Validation
- [ ] Login as `bob`
- [ ] Own 5 shares of MSFT
- [ ] Try to sell 10 shares
- [ ] ✅ Error displays immediately
- [ ] ✅ Shows exact available quantity

### Test Case 5: Empty Username
- [ ] Try to submit with empty buyer field
- [ ] ✅ HTML5 validation kicks in (required field)
- [ ] ✅ Custom error if bypassed

### Test Case 6: Backend Error Simulation
- [ ] Stop the backend server
- [ ] Try to execute any trade
- [ ] ✅ Network error displays
- [ ] ✅ User-friendly message shown

---

## Status Code Mapping

| Status Code | Scenario | Message Prefix |
|-------------|----------|----------------|
| 400 | Bad Request (Invalid buyer, validation failed) | ❌ Invalid request: |
| 404 | Not Found (User/resource doesn't exist) | ❌ Not found: |
| 500 | Server Error (Backend crashed/error) | ❌ Server error: |
| Network | Backend unreachable | ❌ Failed to execute trade |

---

## Developer Notes

### Backend Error Format Expected:
```json
{
  "message": "Buyer with username 'invaliduser' does not exist",
  "status": 400,
  "error": "Bad Request",
  "details": null
}
```

### Frontend Error Extraction:
```javascript
if (error.response) {
  const errorData = error.response.data;
  const statusCode = error.response.status;
  
  const errorInfo = {
    message: errorData.message || errorData.error || 'Operation failed',
    status: statusCode,
    details: errorData.details || null,
  };
  
  throw errorInfo;
}
```

### Error Display Logic:
```javascript
if (statusCode === 400) {
  // Customize for validation errors
  errorMessage = `❌ ${errorMessage}`;
} else if (statusCode === 404) {
  errorMessage = `❌ Not found: ${errorMessage}`;
} else if (statusCode === 500) {
  errorMessage = `❌ Server error: ${errorMessage}`;
}
```

---

## User Experience Improvements

### Before Enhancement:
```
❌ Generic error: "Failed to execute trade"
❌ No indication of what went wrong
❌ User confused about next steps
```

### After Enhancement:
```
✅ Specific error: "Buyer with username 'john123' does not exist"
✅ Clear visual feedback with icons and colors
✅ Status code awareness for debugging
✅ Helpful suggestions in form labels
```

---

## Best Practices for Students

1. **Always validate on frontend first** - Prevent unnecessary API calls
2. **Use status codes** - Different errors need different messages
3. **Be user-friendly** - "User not found" not "Error 400"
4. **Add visual cues** - Icons, colors, animations
5. **Log errors** - console.error() for debugging
6. **Test all scenarios** - Happy path AND error cases

---

## Form Field Enhancements

### Buyer Username Field:
```html
<input
  type="text"
  placeholder="Enter buyer's username (e.g., john_doe)"
  required
  minLength="3"
/>
<small>⚠️ Make sure the buyer username exists</small>
```

**Features**:
- Required attribute
- Minimum length validation
- Helpful placeholder
- Warning message below field
- Auto-focus on error

---

## Screenshots Description

### Error State:
- Red alert box at top of form
- ❌ icon automatically shown
- Bold error message
- Box shadow for emphasis
- Slide-in animation

### Success State:
- Green alert box
- ✓ checkmark icon
- Confirmation message with details
- Fades in smoothly

---

## API Integration Notes

### tradingService.js Enhancement:
```javascript
// Old way
throw error.response?.data || error.message;

// New way - Structured error object
throw {
  message: errorData.message || 'Operation failed',
  status: statusCode,
  details: errorData.details || null,
};
```

### Component Enhancement:
```javascript
// Old way
catch (err) {
  setError(typeof err === 'string' ? err : 'Failed');
}

// New way - Status code aware
catch (err) {
  if (err.status === 400) {
    setError(`❌ ${err.message}`);
  } else if (err.status === 500) {
    setError(`❌ Server error: ${err.message}`);
  }
}
```

---

## Instructor Demo Script

### Demo Flow (5 minutes):

1. **Show successful trade first**
   - Login as Alice
   - Sell to Bob (who exists)
   - ✅ Success message appears

2. **Demo invalid buyer error**
   - Try to sell to "invaliduser123"
   - ❌ Error appears with clear message
   - Point out status code in console

3. **Demo self-selling prevention**
   - Try to sell to self
   - ❌ Frontend blocks immediately
   - Explain client-side validation

4. **Demo quantity validation**
   - Own 5 shares, try to sell 10
   - ❌ Error shows available quantity
   - No backend call needed

5. **Show error styling**
   - Point out red background
   - Icon automatic display
   - Animation effect
   - Responsive design

---

## For Malla Reddy University Students 🎓

This enhancement demonstrates:
- ✅ Professional error handling
- ✅ User experience design
- ✅ Frontend-backend integration
- ✅ Form validation best practices
- ✅ Status code awareness
- ✅ Accessibility considerations

**Learn by doing**: Try to break the application! Test all error scenarios to understand how robust error handling improves user experience.

---

**Updated**: December 2024  
**Version**: 2.0 with Enhanced Error Handling
