import React, { useState, useEffect, useContext } from 'react';
import { 
  User, Settings, Bell, Heart, Search, BarChart3, Shield, 
  Edit3, Save, Trash2, ExternalLink, TrendingDown, TrendingUp,
  Smartphone, Laptop, Headphones, Watch, Home, MapPin, Globe,
  Clock, Activity, DollarSign, ShoppingBag, AlertTriangle,
  ChevronRight, History, Target, Star, Download, LogOut,
  Moon, Sun, Eye, EyeOff, Lock, Smartphone as MobileIcon,
  CheckCircle, XCircle, Package
} from 'lucide-react';
import { AuthContext } from '../context/AuthContext';

const Profile = () => {
  const { user, token, logout } = useContext(AuthContext);
  const [activeTab, setActiveTab] = useState('profile');
  const [isEditing, setIsEditing] = useState(false);
  const [savedProducts, setSavedProducts] = useState([]);
  const [priceAlerts, setPriceAlerts] = useState([]);
  const [loading, setLoading] = useState(true);

  // Profile data state
  const [profileData, setProfileData] = useState({
    name: user?.name || '',
    email: user?.email || '',
    phone: '',
    city: '',
    state: '',
    language: 'English',
    avatar: null
  });

  // Preferences state
  const [preferences, setPreferences] = useState({
    platforms: { amazon: true, flipkart: true, samsung: true, croma: true, reliance: false },
    priceRange: [0, 100000],
    preferredBrands: ['Samsung', 'Xiaomi'],
    notifications: { email: true, whatsapp: false, inApp: true },
    darkMode: false
  });

  // Mock data for demo
  const searchHistory = [
    { query: 'Samsung Galaxy', date: '2024-12-28', results: 156 },
    { query: 'iPhone 15', date: '2024-12-27', results: 89 },
    { query: 'Laptop under 60k', date: '2024-12-26', results: 234 },
    { query: 'Sony headphones', date: '2024-12-25', results: 67 }
  ];

  const comparisonHistory = [
    { products: ['Galaxy S25', 'iPhone 15'], date: '2024-12-28' },
    { products: ['Galaxy M36', 'Redmi Note 13'], date: '2024-12-26' },
    { products: ['MacBook Air', 'Dell XPS 13'], date: '2024-12-24' }
  ];

  const activityStats = {
    searches: 42,
    comparisons: 15,
    wishlistItems: 6,
    moneySaved: 8500,
    alertsSet: 8,
    joinedDate: '2024-10-15'
  };

  const loginActivity = [
    { device: 'Chrome on Windows', location: 'Mumbai, India', time: '2 hours ago', current: true },
    { device: 'Safari on iPhone', location: 'Mumbai, India', time: '2 days ago', current: false },
    { device: 'Firefox on Mac', location: 'Pune, India', time: '1 week ago', current: false }
  ];

  useEffect(() => {
    fetchSavedProducts();
    fetchPriceAlerts();
  }, []);

  const fetchSavedProducts = async () => {
    try {
      const response = await fetch('/products/saved', {
        headers: { Authorization: `Bearer ${token}` },
      });
      if (response.ok) {
        const data = await response.json();
        setSavedProducts(data);
      }
    } catch (err) {
      console.error('Error fetching saved products:', err);
    } finally {
      setLoading(false);
    }
  };

  const fetchPriceAlerts = async () => {
    // Mock data for demo
    setPriceAlerts([
      { id: 1, productName: 'Galaxy M36', targetPrice: 18000, currentPrice: 19999, status: 'waiting', image: '📱', store: 'Amazon' },
      { id: 2, productName: 'iPhone 15', targetPrice: 65000, currentPrice: 72999, status: 'waiting', image: '📱', store: 'Flipkart' },
      { id: 3, productName: 'Sony WH-1000XM5', targetPrice: 25000, currentPrice: 22999, status: 'achieved', image: '🎧', store: 'Croma' },
      { id: 4, productName: 'MacBook Air M2', targetPrice: 85000, currentPrice: 94999, status: 'waiting', image: '💻', store: 'Amazon' }
    ]);
  };

  const handleRemoveProduct = async (productId) => {
    try {
      const response = await fetch(`/products/saved/${productId}`, {
        method: 'DELETE',
        headers: { Authorization: `Bearer ${token}` },
      });
      if (response.ok) {
        setSavedProducts(savedProducts.filter((p) => p.productId !== productId));
      }
    } catch (err) {
      console.error('Error removing product:', err);
    }
  };

  const handleRemoveAlert = (alertId) => {
    setPriceAlerts(priceAlerts.filter(a => a.id !== alertId));
  };

  const handleSaveProfile = () => {
    setIsEditing(false);
    // TODO: API call to save profile
    alert('Profile updated successfully!');
  };

  const tabs = [
    { id: 'profile', label: 'Personal Info', icon: User },
    { id: 'preferences', label: 'Preferences', icon: Settings },
    { id: 'alerts', label: 'Price Alerts', icon: Bell },
    { id: 'wishlist', label: 'Wishlist', icon: Heart },
    { id: 'history', label: 'History', icon: History },
    { id: 'activity', label: 'Activity', icon: Activity },
    { id: 'security', label: 'Security', icon: Shield }
  ];

  const brands = ['Samsung', 'Apple', 'Xiaomi', 'OnePlus', 'Realme', 'OPPO', 'Vivo', 'Motorola', 'Nokia', 'Nothing'];

  const renderPersonalInfo = () => (
    <div className="space-y-6">
      {/* Avatar Section */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center gap-6">
          <div className="relative">
            <div className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white text-3xl font-bold">
              {profileData.name ? profileData.name.charAt(0).toUpperCase() : 'U'}
            </div>
            {isEditing && (
              <button className="absolute bottom-0 right-0 bg-blue-600 text-white p-2 rounded-full hover:bg-blue-700 transition">
                <Edit3 size={16} />
              </button>
            )}
          </div>
          <div>
            <h3 className="text-xl font-bold text-gray-900">{profileData.name}</h3>
            <p className="text-gray-500">{profileData.email}</p>
            <div className="flex items-center gap-2 mt-2 text-sm text-gray-500">
              <Clock size={14} />
              <span>Member since {new Date(activityStats.joinedDate).toLocaleDateString()}</span>
            </div>
            <div className="flex items-center gap-2 mt-1 text-sm text-gray-500">
              <Activity size={14} />
              <span>Last login: 2 hours ago</span>
            </div>
          </div>
        </div>
      </div>

      {/* Form Fields */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold text-gray-900">Personal Information</h3>
          <button
            onClick={() => isEditing ? handleSaveProfile() : setIsEditing(true)}
            className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition ${
              isEditing 
                ? 'bg-green-600 text-white hover:bg-green-700' 
                : 'bg-blue-600 text-white hover:bg-blue-700'
            }`}
          >
            {isEditing ? <Save size={18} /> : <Edit3 size={18} />}
            {isEditing ? 'Save Changes' : 'Edit Profile'}
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
            <input
              type="text"
              value={profileData.name}
              onChange={(e) => setProfileData({...profileData, name: e.target.value})}
              disabled={!isEditing}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 disabled:bg-gray-50"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
            <input
              type="email"
              value={profileData.email}
              disabled
              className="w-full px-4 py-2 border border-gray-300 rounded-lg bg-gray-50"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
            <input
              type="tel"
              value={profileData.phone}
              onChange={(e) => setProfileData({...profileData, phone: e.target.value})}
              disabled={!isEditing}
              placeholder="+91 98765 43210"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 disabled:bg-gray-50"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Preferred Language</label>
            <select
              value={profileData.language}
              onChange={(e) => setProfileData({...profileData, language: e.target.value})}
              disabled={!isEditing}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 disabled:bg-gray-50"
            >
              <option>English</option>
              <option>Hindi</option>
              <option>Marathi</option>
              <option>Tamil</option>
              <option>Telugu</option>
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
            <input
              type="text"
              value={profileData.city}
              onChange={(e) => setProfileData({...profileData, city: e.target.value})}
              disabled={!isEditing}
              placeholder="Mumbai"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 disabled:bg-gray-50"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">State</label>
            <input
              type="text"
              value={profileData.state}
              onChange={(e) => setProfileData({...profileData, state: e.target.value})}
              disabled={!isEditing}
              placeholder="Maharashtra"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 disabled:bg-gray-50"
            />
          </div>
        </div>
      </div>
    </div>
  );

  const renderPreferences = () => (
    <div className="space-y-6">
      {/* Shopping Platforms */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
          <ShoppingBag className="text-blue-600" size={20} />
          Preferred Shopping Platforms
        </h3>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {[
            { key: 'amazon', label: 'Amazon', color: 'bg-orange-500' },
            { key: 'flipkart', label: 'Flipkart', color: 'bg-blue-500' },
            { key: 'samsung', label: 'Samsung', color: 'bg-indigo-600' },
            { key: 'croma', label: 'Croma', color: 'bg-red-600' },
            { key: 'reliance', label: 'Reliance Digital', color: 'bg-green-600' },
            { key: 'tatacliq', label: 'Tata Cliq', color: 'bg-purple-600' }
          ].map((platform) => (
            <label key={platform.key} className="flex items-center gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition">
              <input
                type="checkbox"
                checked={preferences.platforms[platform.key]}
                onChange={(e) => setPreferences({
                  ...preferences,
                  platforms: { ...preferences.platforms, [platform.key]: e.target.checked }
                })}
                className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500"
              />
              <span className={`w-3 h-3 rounded-full ${platform.color}`}></span>
              <span className="font-medium text-gray-700">{platform.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
          <DollarSign className="text-green-600" size={20} />
          Price Range Preference
        </h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between text-sm text-gray-600">
            <span>₹{preferences.priceRange[0].toLocaleString()}</span>
            <span>₹{preferences.priceRange[1].toLocaleString()}</span>
          </div>
          <input
            type="range"
            min="0"
            max="200000"
            step="5000"
            value={preferences.priceRange[1]}
            onChange={(e) => setPreferences({...preferences, priceRange: [0, parseInt(e.target.value)]})}
            className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
          />
          <p className="text-sm text-gray-500">
            We'll prioritize products within your preferred price range in search results.
          </p>
        </div>
      </div>

      {/* Preferred Brands */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
          <Star className="text-yellow-500" size={20} />
          Preferred Brands
        </h3>
        <div className="flex flex-wrap gap-2">
          {brands.map((brand) => (
            <button
              key={brand}
              onClick={() => {
                const newBrands = preferences.preferredBrands.includes(brand)
                  ? preferences.preferredBrands.filter(b => b !== brand)
                  : [...preferences.preferredBrands, brand];
                setPreferences({...preferences, preferredBrands: newBrands});
              }}
              className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                preferences.preferredBrands.includes(brand)
                  ? 'bg-blue-600 text-white'
                  : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
              }`}
            >
              {brand}
            </button>
          ))}
        </div>
      </div>

      {/* Notification Preferences */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
          <Bell className="text-purple-600" size={20} />
          Notification Preferences
        </h3>
        <div className="space-y-3">
          {[
            { key: 'email', label: 'Email Notifications', desc: 'Get price drop alerts via email' },
            { key: 'whatsapp', label: 'WhatsApp Alerts', desc: 'Receive notifications on WhatsApp' },
            { key: 'inApp', label: 'In-App Notifications', desc: 'Browser push notifications' }
          ].map((notif) => (
            <label key={notif.key} className="flex items-start gap-3 p-3 border border-gray-200 rounded-lg hover:bg-gray-50 cursor-pointer transition">
              <input
                type="checkbox"
                checked={preferences.notifications[notif.key]}
                onChange={(e) => setPreferences({
                  ...preferences,
                  notifications: { ...preferences.notifications, [notif.key]: e.target.checked }
                })}
                className="w-5 h-5 text-blue-600 rounded focus:ring-blue-500 mt-0.5"
              />
              <div>
                <div className="font-medium text-gray-900">{notif.label}</div>
                <div className="text-sm text-gray-500">{notif.desc}</div>
              </div>
            </label>
          ))}
        </div>
      </div>

      {/* Dark Mode Toggle */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {preferences.darkMode ? <Moon className="text-indigo-600" size={24} /> : <Sun className="text-orange-500" size={24} />}
            <div>
              <h3 className="font-bold text-gray-900">Dark Mode</h3>
              <p className="text-sm text-gray-500">Toggle between light and dark theme</p>
            </div>
          </div>
          <button
            onClick={() => setPreferences({...preferences, darkMode: !preferences.darkMode})}
            className={`relative w-14 h-8 rounded-full transition ${preferences.darkMode ? 'bg-indigo-600' : 'bg-gray-300'}`}
          >
            <span className={`absolute top-1 w-6 h-6 bg-white rounded-full transition ${preferences.darkMode ? 'left-7' : 'left-1'}`}></span>
          </button>
        </div>
      </div>
    </div>
  );

  const renderPriceAlerts = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
            <Target className="text-red-600" size={20} />
            Your Price Alerts
          </h3>
          <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
            {priceAlerts.length} Active
          </span>
        </div>

        {priceAlerts.length === 0 ? (
          <div className="text-center py-12">
            <Bell className="mx-auto text-gray-300 mb-4" size={48} />
            <p className="text-gray-500">No price alerts set yet</p>
            <p className="text-sm text-gray-400 mt-1">Set alerts to get notified when prices drop</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Product</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Target Price</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Current Price</th>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-gray-700">Status</th>
                  <th className="px-4 py-3 text-center text-sm font-semibold text-gray-700">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {priceAlerts.map((alert) => (
                  <tr key={alert.id} className="hover:bg-gray-50">
                    <td className="px-4 py-4">
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{alert.image}</span>
                        <div>
                          <p className="font-medium text-gray-900">{alert.productName}</p>
                          <p className="text-sm text-gray-500">{alert.store}</p>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4">
                      <span className="font-semibold text-green-600">₹{alert.targetPrice.toLocaleString()}</span>
                    </td>
                    <td className="px-4 py-4">
                      <span className={`font-semibold ${alert.currentPrice <= alert.targetPrice ? 'text-green-600' : 'text-gray-900'}`}>
                        ₹{alert.currentPrice.toLocaleString()}
                      </span>
                    </td>
                    <td className="px-4 py-4">
                      {alert.status === 'achieved' ? (
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                          <CheckCircle size={12} />
                          Target Reached!
                        </span>
                      ) : (
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800">
                          <Clock size={12} />
                          Waiting
                        </span>
                      )}
                    </td>
                    <td className="px-4 py-4">
                      <div className="flex items-center justify-center gap-2">
                        <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition" title="Edit">
                          <Edit3 size={16} />
                        </button>
                        <button 
                          onClick={() => handleRemoveAlert(alert.id)}
                          className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
                          title="Remove"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );

  const renderWishlist = () => (
    <div className="space-y-6">
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
            <Heart className="text-red-500" size={20} />
            My Wishlist
          </h3>
          <div className="flex gap-2">
            <button className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition">
              <Download size={18} />
              Export
            </button>
            <span className="bg-blue-100 text-blue-800 px-3 py-2 rounded-lg text-sm font-medium">
              {savedProducts.length} Items
            </span>
          </div>
        </div>

        {savedProducts.length === 0 ? (
          <div className="text-center py-12">
            <Package className="mx-auto text-gray-300 mb-4" size={48} />
            <p className="text-gray-500 text-lg">Your wishlist is empty</p>
            <p className="text-gray-400 mt-1">Save products to track their prices</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {savedProducts.map((product) => (
              <div key={product.productId} className="bg-gray-50 rounded-xl overflow-hidden hover:shadow-lg transition group">
                {product.image && (
                  <div className="relative">
                    <img src={product.image} alt={product.productName} className="w-full h-48 object-cover" />
                    <div className="absolute top-2 right-2 bg-green-500 text-white px-2 py-1 rounded-lg text-xs font-medium">
                      Price Dropped 5%
                    </div>
                  </div>
                )}
                <div className="p-4">
                  <h3 className="font-bold text-gray-900 line-clamp-2 mb-2">{product.productName}</h3>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-2 py-1 rounded-full">
                      {product.store}
                    </span>
                  </div>
                  <div className="flex items-baseline gap-2 mb-4">
                    <span className="text-2xl font-bold text-blue-600">₹{product.price}</span>
                    <span className="text-sm text-gray-400 line-through">₹{Math.round(product.price * 1.1)}</span>
                  </div>
                  <div className="flex gap-2">
                    <button className="flex-1 bg-blue-600 text-white px-3 py-2 rounded-lg hover:bg-blue-700 transition flex items-center justify-center gap-1">
                      <Bell size={16} />
                      Set Alert
                    </button>
                    <button 
                      onClick={() => handleRemoveProduct(product.productId)}
                      className="p-2 bg-red-100 text-red-600 rounded-lg hover:bg-red-200 transition"
                    >
                      <Trash2 size={18} />
                    </button>
                    <a 
                      href={product.link} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="p-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition"
                    >
                      <ExternalLink size={18} />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );

  const renderHistory = () => (
    <div className="space-y-6">
      {/* Search History */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
          <Search className="text-blue-600" size={20} />
          Search History
        </h3>
        <div className="space-y-3">
          {searchHistory.map((item, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                  <Search className="text-blue-600" size={18} />
                </div>
                <div>
                  <p className="font-medium text-gray-900">{item.query}</p>
                  <p className="text-sm text-gray-500">{item.date} • {item.results} results</p>
                </div>
              </div>
              <button className="text-blue-600 hover:text-blue-700 font-medium text-sm">
                Search Again
              </button>
            </div>
          ))}
        </div>
        <button className="mt-4 text-red-600 hover:text-red-700 text-sm font-medium">
          Clear Search History
        </button>
      </div>

      {/* Comparison History */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
          <BarChart3 className="text-purple-600" size={20} />
          Comparison History
        </h3>
        <div className="space-y-3">
          {comparisonHistory.map((item, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-purple-100 rounded-lg flex items-center justify-center">
                  <BarChart3 className="text-purple-600" size={18} />
                </div>
                <div>
                  <p className="font-medium text-gray-900">{item.products.join(' vs ')}</p>
                  <p className="text-sm text-gray-500">Compared on {item.date}</p>
                </div>
              </div>
              <button className="flex items-center gap-1 text-blue-600 hover:text-blue-700 font-medium text-sm">
                Re-compare
                <ChevronRight size={16} />
              </button>
            </div>
          ))}
        </div>
        <button className="mt-4 text-red-600 hover:text-red-700 text-sm font-medium">
          Clear Comparison History
        </button>
      </div>
    </div>
  );

  const renderActivity = () => (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { icon: Search, label: 'Searches', value: activityStats.searches, color: 'blue' },
          { icon: BarChart3, label: 'Comparisons', value: activityStats.comparisons, color: 'purple' },
          { icon: Heart, label: 'Wishlist Items', value: activityStats.wishlistItems, color: 'red' },
          { icon: DollarSign, label: 'Money Saved', value: `₹${activityStats.moneySaved.toLocaleString()}`, color: 'green' }
        ].map((stat, index) => (
          <div key={index} className="bg-white rounded-xl shadow-lg p-6 text-center">
            <div className={`w-12 h-12 bg-${stat.color}-100 rounded-xl flex items-center justify-center mx-auto mb-3`}>
              <stat.icon className={`text-${stat.color}-600`} size={24} />
            </div>
            <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
            <p className="text-sm text-gray-500">{stat.label}</p>
          </div>
        ))}
      </div>

      {/* Additional Stats */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4">Activity Summary</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="flex items-center gap-4 p-4 bg-blue-50 rounded-xl">
            <div className="w-12 h-12 bg-blue-500 rounded-xl flex items-center justify-center">
              <Bell className="text-white" size={24} />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">{activityStats.alertsSet}</p>
              <p className="text-gray-600">Price Alerts Active</p>
            </div>
          </div>
          <div className="flex items-center gap-4 p-4 bg-green-50 rounded-xl">
            <div className="w-12 h-12 bg-green-500 rounded-xl flex items-center justify-center">
              <TrendingDown className="text-white" size={24} />
            </div>
            <div>
              <p className="text-2xl font-bold text-gray-900">12</p>
              <p className="text-gray-600">Price Drops Captured</p>
            </div>
          </div>
        </div>
      </div>

      {/* AI Recommendations */}
      <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl shadow-lg p-6 text-white">
        <h3 className="text-lg font-bold mb-2 flex items-center gap-2">
          <Star className="text-yellow-300" size={20} />
          AI Recommendations
        </h3>
        <p className="text-white/80 mb-4">
          Based on your search history, you might be interested in these products:
        </p>
        <div className="flex flex-wrap gap-2">
          {['Samsung Galaxy S24', 'iPhone 14 Pro', 'OnePlus 12', 'Redmi Note 13 Pro'].map((product) => (
            <button key={product} className="bg-white/20 hover:bg-white/30 px-4 py-2 rounded-full text-sm font-medium transition">
              {product}
            </button>
          ))}
        </div>
      </div>
    </div>
  );

  const renderSecurity = () => (
    <div className="space-y-6">
      {/* Change Password */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
          <Lock className="text-blue-600" size={20} />
          Change Password
        </h3>
        <div className="space-y-4 max-w-md">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Current Password</label>
            <input type="password" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">New Password</label>
            <input type="password" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500" />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Confirm New Password</label>
            <input type="password" className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500" />
          </div>
          <button className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition font-medium">
            Update Password
          </button>
        </div>
      </div>

      {/* Two Factor Authentication */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center">
              <MobileIcon className="text-green-600" size={24} />
            </div>
            <div>
              <h3 className="font-bold text-gray-900">Two-Factor Authentication</h3>
              <p className="text-sm text-gray-500">Add an extra layer of security</p>
            </div>
          </div>
          <button className="bg-gray-100 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-200 transition font-medium">
            Enable 2FA
          </button>
        </div>
      </div>

      {/* Login Activity */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-lg font-bold text-gray-900 mb-4 flex items-center gap-2">
          <Activity className="text-purple-600" size={20} />
          Login Activity
        </h3>
        <div className="space-y-3">
          {loginActivity.map((activity, index) => (
            <div key={index} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-3">
                <div className={`w-2 h-2 rounded-full ${activity.current ? 'bg-green-500' : 'bg-gray-400'}`}></div>
                <div>
                  <p className="font-medium text-gray-900">{activity.device}</p>
                  <p className="text-sm text-gray-500">{activity.location} • {activity.time}</p>
                </div>
              </div>
              {activity.current && (
                <span className="bg-green-100 text-green-800 text-xs font-medium px-2 py-1 rounded-full">
                  Current
                </span>
              )}
            </div>
          ))}
        </div>
        <button className="mt-4 text-red-600 hover:text-red-700 font-medium">
          Logout from all devices
        </button>
      </div>

      {/* Danger Zone */}
      <div className="bg-red-50 border border-red-200 rounded-xl p-6">
        <h3 className="text-lg font-bold text-red-800 mb-2 flex items-center gap-2">
          <AlertTriangle size={20} />
          Danger Zone
        </h3>
        <p className="text-red-600 mb-4">
          Once you delete your account, there is no going back. Please be certain.
        </p>
        <button className="bg-red-600 text-white px-6 py-2 rounded-lg hover:bg-red-700 transition font-medium">
          Delete Account
        </button>
      </div>
    </div>
  );

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center bg-gray-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-xl text-gray-600">Loading your profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900">My Profile</h1>
          <p className="text-gray-600 mt-2">Manage your account settings and preferences</p>
        </div>

        {/* Tab Navigation */}
        <div className="bg-white rounded-xl shadow-lg p-2 mb-8 overflow-x-auto">
          <div className="flex gap-1 min-w-max">
            {tabs.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-3 rounded-lg font-medium transition whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-600 hover:bg-gray-100'
                }`}
              >
                <tab.icon size={18} />
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        {/* Tab Content */}
        <div className="min-h-[500px]">
          {activeTab === 'profile' && renderPersonalInfo()}
          {activeTab === 'preferences' && renderPreferences()}
          {activeTab === 'alerts' && renderPriceAlerts()}
          {activeTab === 'wishlist' && renderWishlist()}
          {activeTab === 'history' && renderHistory()}
          {activeTab === 'activity' && renderActivity()}
          {activeTab === 'security' && renderSecurity()}
        </div>
      </div>
    </div>
  );
};

export default Profile;
