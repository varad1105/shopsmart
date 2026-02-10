# ShopSmart Installation & Setup Guide

## 🎯 Complete Installation Steps

### Prerequisites
Before starting, ensure you have:
- **Node.js** v14 or higher ([Download](https://nodejs.org/))
- **npm** (comes with Node.js)
- **Git** (optional, for version control)
- **MongoDB Atlas Account** (free tier available)
- **SERP API Account** (free tier available)

---

## 📋 Step 1: Get Required API Keys

### 1.1 SERP API Key
1. Visit https://serpapi.com/
2. Click "Sign Up" (free tier available)
3. Complete registration
4. Go to Dashboard → API Key
5. Copy your API key

### 1.2 MongoDB Connection String
1. Visit https://www.mongodb.com/cloud/atlas
2. Create a free account
3. Create a new project
4. Create a cluster (M0 free tier)
5. Click "Connect" → "Drivers"
6. Copy connection string
7. Replace `<password>` with your password
8. Replace `myFirstDatabase` with `shopsmart`

**Example Connection String:**
```
mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/shopsmart?retryWrites=true&w=majority
```

---

## 🔧 Step 2: Configure Environment Variables

### 2.1 Create .env File
The `.env` file is already created. Open it and update with your keys:

**File Location:** `c:\Users\Admin\OneDrive\Desktop\Projects\ShopSmart\.env`

### 2.2 Update .env Content
```env
# SERP API Configuration
SERP_API_KEY=your_actual_serp_api_key_here

# MongoDB Configuration
MONGODB_URI=mongodb+srv://your_username:your_password@cluster0.xxxxx.mongodb.net/shopsmart?retryWrites=true&w=majority

# JWT Configuration
JWT_SECRET=your_super_secret_jwt_key_change_this_in_production_12345

# Server Configuration
PORT=5000
NODE_ENV=development

# Frontend Configuration
REACT_APP_API_URL=http://localhost:5000
```

### 2.3 Verify .env File
- [ ] SERP_API_KEY is set
- [ ] MONGODB_URI is set
- [ ] JWT_SECRET is set (strong password)
- [ ] PORT is 5000
- [ ] NODE_ENV is development

---

## 📦 Step 3: Install Dependencies

### Option A: Install Everything at Once (Recommended)
```bash
npm run install-all
```

This will:
1. Install backend dependencies
2. Navigate to client folder
3. Install frontend dependencies
4. Return to root folder

### Option B: Install Separately

**Backend Dependencies:**
```bash
npm install
```

**Frontend Dependencies:**
```bash
cd client
npm install
cd ..
```

### Verify Installation
Check that `node_modules` folders exist:
- `c:\Users\Admin\OneDrive\Desktop\Projects\ShopSmart\node_modules`
- `c:\Users\Admin\OneDrive\Desktop\Projects\ShopSmart\client\node_modules`

---

## 🚀 Step 4: Start the Application

### Terminal 1: Start Backend Server

**Windows PowerShell:**
```powershell
npm run dev
```

**Expected Output:**
```
MongoDB connected
Server running on port 5000
```

✅ Backend is ready at `http://localhost:5000`

### Terminal 2: Start Frontend Server

**Windows PowerShell:**
```powershell
npm run client
```

**Expected Output:**
```
Compiled successfully!
You can now view shopsmart-client in the browser.
Local: http://localhost:3000
```

✅ Frontend is ready at `http://localhost:3000`

---

## ✅ Step 5: Verify Installation

### 5.1 Test Backend
Open browser and visit:
```
http://localhost:5000/api/health
```

Expected response:
```json
{ "status": "Server is running" }
```

### 5.2 Test Frontend
Open browser and visit:
```
http://localhost:3000
```

You should see:
- ShopSmart logo
- Search bar
- "Find the Best Prices" heading
- Trending searches section
- Features section

### 5.3 Test Full Flow

**Step 1: Sign Up**
1. Click "Sign Up" button
2. Fill in:
   - Name: Test User
   - Email: test@example.com
   - Password: test123
   - Confirm: test123
3. Click "Sign Up"
4. Should redirect to home page

**Step 2: Search**
1. Enter "iPhone" in search bar
2. Click search or press Enter
3. Wait 5-10 seconds for results
4. Should see comparison table

**Step 3: Save Product**
1. Click heart icon on any product
2. Should show "Product saved successfully"
3. Click "Favorites" in navbar
4. Should see saved product

**Step 4: Logout**
1. Click "Logout" button
2. Should redirect to home page
3. Navbar should show "Login" and "Sign Up"

---

## 🐛 Troubleshooting

### Issue: "Cannot find module"
**Solution:**
```bash
# Delete node_modules and reinstall
rm -r node_modules
npm install

# For frontend
cd client
rm -r node_modules
npm install
cd ..
```

### Issue: "MongoDB connection error"
**Solution:**
1. Check `.env` file has correct MONGODB_URI
2. Verify MongoDB Atlas IP whitelist includes your IP
3. Check username and password are correct
4. Ensure database name is `shopsmart`

### Issue: "SERP API error"
**Solution:**
1. Verify SERP_API_KEY in `.env`
2. Check API key is active on SerpAPI dashboard
3. Verify free tier rate limits not exceeded
4. Try a different search query

### Issue: "Port 5000 already in use"
**Solution:**
```bash
# Change PORT in .env to 5001
PORT=5001

# Or kill process using port 5000
# Windows PowerShell:
Get-Process -Id (Get-NetTCPConnection -LocalPort 5000).OwningProcess | Stop-Process
```

### Issue: "Port 3000 already in use"
**Solution:**
React will ask if you want to use port 3001 instead. Press `Y` to accept.

### Issue: "Blank page on localhost:3000"
**Solution:**
1. Check browser console for errors (F12)
2. Verify backend is running
3. Check REACT_APP_API_URL in `.env`
4. Restart frontend server

### Issue: "Search returns no results"
**Solution:**
1. Verify SERP_API_KEY is correct
2. Try a different search term
3. Check SERP API dashboard for rate limits
4. Wait a few minutes and try again

---

## 📝 File Structure After Installation

```
ShopSmart/
├── .env                          ✅ Updated with your keys
├── .gitignore
├── package.json
├── README.md
├── QUICKSTART.md
├── API_TESTING.md
├── DEVELOPMENT_CHECKLIST.md
├── PROJECT_SUMMARY.md
├── INSTALLATION_GUIDE.md         ← You are here
│
├── node_modules/                 ✅ Backend dependencies
├── server/
│   ├── server.js
│   ├── models/
│   ├── routes/
│   └── middleware/
│
└── client/
    ├── node_modules/             ✅ Frontend dependencies
    ├── package.json
    ├── public/
    ├── src/
    └── tailwind.config.js
```

---

## 🎮 Quick Test Commands

### Test Backend API
```bash
# In PowerShell, test the health endpoint
Invoke-WebRequest -Uri http://localhost:5000/api/health

# Or using curl if installed
curl http://localhost:5000/api/health
```

### Test Search
```bash
curl "http://localhost:5000/search?query=phone"
```

### Test Sign Up
```bash
curl -X POST http://localhost:5000/auth/signup `
  -H "Content-Type: application/json" `
  -d '{
    "name": "Test User",
    "email": "test@example.com",
    "password": "test123",
    "confirmPassword": "test123"
  }'
```

---

## 📚 Next Steps

After successful installation:

1. **Read Documentation**
   - [ ] Read `QUICKSTART.md` for quick overview
   - [ ] Read `README.md` for full documentation
   - [ ] Read `API_TESTING.md` to test APIs

2. **Explore the Code**
   - [ ] Check `server/server.js` for backend setup
   - [ ] Check `client/src/App.js` for frontend setup
   - [ ] Review components in `client/src/components/`
   - [ ] Review pages in `client/src/pages/`

3. **Customize**
   - [ ] Change colors in `client/src/index.css`
   - [ ] Modify UI in React components
   - [ ] Add more features
   - [ ] Customize trending searches

4. **Deploy**
   - [ ] Follow deployment guide in `README.md`
   - [ ] Deploy frontend to Vercel/Netlify
   - [ ] Deploy backend to Render/Railway
   - [ ] Set up MongoDB Atlas backups

---

## 🔒 Security Reminders

- ✅ Never commit `.env` file to Git
- ✅ Use strong JWT_SECRET (32+ characters)
- ✅ Change JWT_SECRET before production
- ✅ Keep API keys private
- ✅ Use HTTPS in production
- ✅ Enable MongoDB Atlas IP whitelist

---

## 📞 Support

If you encounter issues:

1. **Check Troubleshooting Section** above
2. **Review Error Messages** in console
3. **Check API_TESTING.md** for endpoint examples
4. **Review README.md** for detailed documentation
5. **Check DEVELOPMENT_CHECKLIST.md** for testing steps

---

## ✨ You're All Set!

Congratulations! 🎉 Your ShopSmart application is now installed and running.

**Next:** Open http://localhost:3000 and start shopping!

---

**Installation Date:** [Your Date]
**Status:** ✅ Complete and Ready to Use
