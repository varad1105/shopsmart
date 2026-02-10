# 🚀 START HERE - ShopSmart MVP

Welcome to ShopSmart! This is your complete price comparison platform. Let's get you started in 5 minutes.

---

## ⚡ 5-Minute Quick Start

### Step 1: Get Your API Keys (2 minutes)

**SERP API Key** (for product search):
1. Go to https://serpapi.com/
2. Sign up (free tier available)
3. Copy your API key from Dashboard

**MongoDB Connection String** (for database):
1. Go to https://www.mongodb.com/cloud/atlas
2. Create free account
3. Create a cluster (M0 free tier)
4. Click Connect → Drivers
5. Copy connection string
6. Replace `<password>` with your password
7. Replace `myFirstDatabase` with `shopsmart`

### Step 2: Update .env File (1 minute)

Open `.env` file and replace:
```env
SERP_API_KEY=your_actual_key_here
MONGODB_URI=your_connection_string_here
JWT_SECRET=your_secret_key_here
```

### Step 3: Install & Run (2 minutes)

**Terminal 1 - Backend:**
```bash
npm run install-all
npm run dev
```

**Terminal 2 - Frontend:**
```bash
npm run client
```

✅ **Done!** Open http://localhost:3000

---

## 🎮 Test It Out

1. **Sign Up**: Create test account
2. **Search**: Try "iPhone" or "laptop"
3. **Compare**: See prices from different stores
4. **Save**: Click heart to save products
5. **Profile**: View your saved items

---

## 📚 Documentation

| Document | Purpose |
|----------|---------|
| **QUICKSTART.md** | Quick setup guide |
| **INSTALLATION_GUIDE.md** | Detailed installation |
| **README.md** | Full documentation |
| **API_TESTING.md** | Test all endpoints |
| **PROJECT_OVERVIEW.txt** | Visual overview |

---

## 🆘 Troubleshooting

### "Cannot find module"
```bash
npm install
cd client && npm install && cd ..
```

### "MongoDB connection error"
- Check MONGODB_URI in .env
- Verify IP is whitelisted in MongoDB Atlas

### "SERP API error"
- Verify SERP_API_KEY is correct
- Check if free tier rate limit exceeded

### "Port already in use"
- Change PORT in .env to 5001
- Or kill the process using the port

---

## 📁 What You Have

```
✅ Complete Backend (Node.js + Express)
✅ Complete Frontend (React + Tailwind)
✅ Database Setup (MongoDB)
✅ Authentication System (JWT)
✅ Product Search (SERP API)
✅ Responsive UI
✅ Full Documentation
```

---

## 🎯 Features

- 🔍 **Search** - Find products instantly
- 💰 **Compare** - See prices from multiple stores
- ⭐ **Highlight** - Automatically mark cheapest
- ❤️ **Save** - Bookmark favorite products
- 👤 **Profile** - Manage your saved items
- 🔐 **Secure** - JWT authentication

---

## 🚀 Next Steps

1. ✅ Get API keys
2. ✅ Update .env
3. ✅ Run `npm run install-all`
4. ✅ Start backend: `npm run dev`
5. ✅ Start frontend: `npm run client`
6. ✅ Visit http://localhost:3000
7. ✅ Test the app
8. 📖 Read QUICKSTART.md for more details

---

## 💡 Pro Tips

- **First search** takes 5-10 seconds (SERP API response)
- **Login required** to save products
- **Free tier limits** apply to SERP API and MongoDB
- **Change JWT_SECRET** before production
- **Never commit .env** to Git

---

## ✨ You're Ready!

Everything is set up and ready to go. Just add your API keys and run the commands above.

**Questions?** Check the documentation files or see the troubleshooting section.

**Happy shopping!** 🛍️

---

**Need more help?** → Read `QUICKSTART.md`
**Detailed setup?** → Read `INSTALLATION_GUIDE.md`
**Full docs?** → Read `README.md`
