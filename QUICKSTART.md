# ShopSmart Quick Start Guide

## ⚡ 5-Minute Setup

### Step 1: Get API Keys
1. **SERP API Key** (for product search):
   - Go to https://serpapi.com/
   - Sign up (free tier available)
   - Copy your API key

2. **MongoDB Connection String**:
   - Go to https://www.mongodb.com/cloud/atlas
   - Create a free cluster
   - Get your connection string

### Step 2: Configure Environment
Update `.env` file with your keys:
```env
SERP_API_KEY=your_key_here
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=any_random_secret_key_here
PORT=5000
NODE_ENV=development
REACT_APP_API_URL=http://localhost:5000
```

### Step 3: Install & Run

**Option A: Install all at once**
```bash
npm run install-all
```

**Option B: Install separately**
```bash
# Backend
npm install

# Frontend
cd client && npm install && cd ..
```

### Step 4: Start Development Servers

**Terminal 1 (Backend):**
```bash
npm run dev
```
✅ Backend runs on http://localhost:5000

**Terminal 2 (Frontend):**
```bash
npm run client
```
✅ Frontend runs on http://localhost:3000

## 🎮 Test the App

1. **Home Page**: http://localhost:3000
   - Try searching for "iPhone" or "laptop"

2. **Sign Up**: Create a test account
   - Email: test@example.com
   - Password: test123

3. **Search Results**: 
   - View comparison table
   - See cheapest product highlighted
   - Click "Buy" to visit store
   - Click heart to save product

4. **Profile**: 
   - View saved products
   - Remove from favorites

## 🚀 Common Commands

```bash
# Start backend dev server
npm run dev

# Start frontend dev server
npm run client

# Build frontend for production
npm run build

# Install all dependencies
npm run install-all
```

## 📝 Important Notes

- **First Search**: May take 5-10 seconds (SERP API response time)
- **Login Required**: To save products, you must create an account
- **API Limits**: Free SERP API tier has rate limits
- **MongoDB**: Free tier has storage limits (512MB)

## 🔧 Troubleshooting

| Issue | Solution |
|-------|----------|
| "Cannot find module" | Run `npm install` in that directory |
| MongoDB connection error | Check connection string in `.env` |
| SERP API error | Verify API key is correct and active |
| Port 5000 already in use | Change PORT in `.env` |
| Port 3000 already in use | React will prompt for alternative port |

## 📚 Next Steps

1. Customize the UI in `client/src/pages/`
2. Add more search filters
3. Deploy to Vercel (frontend) and Render (backend)
4. Set up price tracking
5. Add email notifications

## 🎯 MVP Checklist

- ✅ Product search with SERP API
- ✅ Price comparison table
- ✅ Cheapest product highlight
- ✅ User authentication (JWT)
- ✅ Save favorite products
- ✅ User profile with saved items
- ✅ Responsive UI with Tailwind CSS
- ✅ Error handling

Happy shopping! 🛍️
