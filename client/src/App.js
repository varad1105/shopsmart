import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Results from './pages/Results';
import Compare from './pages/Compare';
import ProductDetail from './pages/ProductDetail';
import Category from './pages/Category';
import Deals from './pages/Deals';
import PriceHistory from './pages/PriceHistory';
import PriceAlert from './pages/PriceAlert';
import Wishlist from './pages/Wishlist';
import StoreComparison from './pages/StoreComparison';
import ReviewAggregation from './pages/ReviewAggregation';
import AboutUs from './pages/AboutUs';
import HowItWorks from './pages/HowItWorks';
import AdminDashboard from './pages/AdminDashboard';
import DataAnalytics from './pages/DataAnalytics';
import ContactSupport from './pages/ContactSupport';
import FAQ from './pages/FAQ';
import Login from './pages/Login';
import Signup from './pages/Signup';
import Profile from './pages/Profile';
import PrivateRoute from './components/PrivateRoute';

function App() {
  return (
    <AuthProvider>
      <Router>
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/results" element={<Results />} />
          <Route path="/compare" element={<Compare />} />
          <Route path="/product/:productId" element={<ProductDetail />} />
          <Route path="/category/:category" element={<Category />} />
          <Route path="/deals" element={<Deals />} />
          <Route path="/price-history" element={<PriceHistory />} />
          <Route path="/price-alert" element={<PriceAlert />} />
          <Route path="/store-comparison" element={<StoreComparison />} />
          <Route path="/reviews" element={<ReviewAggregation />} />
          <Route path="/about" element={<AboutUs />} />
          <Route path="/how-it-works" element={<HowItWorks />} />
          <Route path="/contact" element={<ContactSupport />} />
          <Route path="/faq" element={<FAQ />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route
            path="/profile"
            element={
              <PrivateRoute>
                <Profile />
              </PrivateRoute>
            }
          />
          <Route
            path="/wishlist"
            element={
              <PrivateRoute>
                <Wishlist />
              </PrivateRoute>
            }
          />
          <Route
            path="/admin"
            element={
              <PrivateRoute>
                <AdminDashboard />
              </PrivateRoute>
            }
          />
          <Route
            path="/analytics"
            element={
              <PrivateRoute>
                <DataAnalytics />
              </PrivateRoute>
            }
          />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Router>
    </AuthProvider>
  );
}

export default App;
