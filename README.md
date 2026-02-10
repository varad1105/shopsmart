# ShopSmart - Price Comparison Platform MVP

ShopSmart is a modern price comparison platform that helps users find the best deals across multiple ecommerce stores. Built with React, Node.js, Express, and MongoDB.

## 🎯 Features

### Core Features
- **Product Search** - Search for any product using SERP API integration
- **Price Comparison** - Compare prices from multiple stores in a single table
- **Cheapest Highlight** - Automatically highlight the cheapest option
- **Direct Purchase Links** - One-click redirect to buy from any store
- **User Authentication** - Secure login/signup with JWT
- **Save Favorites** - Bookmark products for later
- **User Profile** - View and manage saved products

### Tech Stack

**Frontend:**
- React 18
- React Router v6
- Tailwind CSS
- Lucide React Icons
- Axios

**Backend:**
- Node.js + Express
- MongoDB + Mongoose
- JWT Authentication
- bcryptjs for password hashing
- SERP API for product data

## 📋 Prerequisites

- Node.js (v14 or higher)
- npm or yarn
- MongoDB Atlas account (free tier available)
- SERP API key (free tier available at https://serpapi.com/)

## 🚀 Installation

### 1. Clone the repository
```bash
git clone <repository-url>
cd ShopSmart
```

### 2. Setup Environment Variables
Create a `.env` file in the root directory:
```env
SERP_API_KEY=your_serp_api_key_here
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/shopsmart?retryWrites=true&w=majority
JWT_SECRET=your_jwt_secret_key_here_change_in_production
PORT=5000
NODE_ENV=development
REACT_APP_API_URL=http://localhost:5000
```

### 3. Install Dependencies

**Backend:**
```bash
npm install
```

**Frontend:**
```bash
cd client
npm install
cd ..
```

Or install both at once:
```bash
npm run install-all
```

## 🏃 Running the Application

### Development Mode

**Terminal 1 - Start Backend:**
```bash
npm run dev
```
Backend will run on `http://localhost:5000`

**Terminal 2 - Start Frontend:**
```bash
npm run client
```
Frontend will run on `http://localhost:3000`

### Production Build
```bash
npm run build
```

## 📁 Project Structure

```
ShopSmart/
├── server/
│   ├── models/
│   │   └── User.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── search.js
│   │   └── products.js
│   ├── middleware/
│   │   └── auth.js
│   └── server.js
├── client/
│   ├── public/
│   │   └── index.html
│   ├── src/
│   │   ├── components/
│   │   │   ├── Navbar.js
│   │   │   └── PrivateRoute.js
│   │   ├── pages/
│   │   │   ├── Home.js
│   │   │   ├── Results.js
│   │   │   ├── Login.js
│   │   │   ├── Signup.js
│   │   │   └── Profile.js
│   │   ├── context/
│   │   │   └── AuthContext.js
│   │   ├── App.js
│   │   ├── index.js
│   │   └── index.css
│   ├── package.json
│   ├── tailwind.config.js
│   └── postcss.config.js
├── .env
├── .gitignore
├── package.json
└── README.md
```

## 🔗 API Endpoints

### Authentication
- `POST /auth/signup` - Register a new user
- `POST /auth/login` - Login user
- `GET /auth/me` - Get current user (requires token)

### Search
- `GET /search?query=phone` - Search products using SERP API

### Products
- `POST /products/save` - Save product to favorites (requires token)
- `GET /products/saved` - Get user's saved products (requires token)
- `DELETE /products/saved/:productId` - Remove saved product (requires token)

## 🔐 Security Features

- JWT-based authentication
- Password hashing with bcryptjs
- Protected routes with middleware
- Environment variables for sensitive data
- CORS enabled for frontend-backend communication

## 📦 Deployment

### Frontend (Vercel/Netlify)
```bash
npm run build
# Deploy the client/build folder
```

### Backend (Render/Railway/AWS)
```bash
# Push to your hosting provider
# Set environment variables in hosting dashboard
npm start
```

### Database (MongoDB Atlas)
- Create free cluster at https://www.mongodb.com/cloud/atlas
- Get connection string and add to `.env`

## 🐛 Troubleshooting

**MongoDB Connection Error:**
- Check MONGODB_URI in .env
- Ensure IP is whitelisted in MongoDB Atlas

**SERP API Error:**
- Verify SERP_API_KEY is correct
- Check API rate limits

**CORS Issues:**
- Ensure REACT_APP_API_URL matches backend URL
- Check CORS configuration in server.js

## 📝 Future Enhancements

- Price history tracking
- Price drop notifications
- Browser extension
- Mobile app
- Advanced filters
- User reviews and ratings
- Wishlist sharing

## 📄 License

This project is open source and available under the ISC License.

## 👥 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Support

For issues and questions, please open an issue on GitHub.
