import React, { useState, useEffect } from 'react';
import { Heart, Bell, BellOff, Trash2, ExternalLink, TrendingDown, TrendingUp, Star, AlertCircle, CheckCircle } from 'lucide-react';

const Wishlist = () => {
  const [wishlist, setWishlist] = useState([]);
  const [notifications, setNotifications] = useState({});
  const [selectedItems, setSelectedItems] = useState([]);

  useEffect(() => {
    generateMockWishlist();
  }, []);

  const generateMockWishlist = () => {
    const mockItems = [
      {
        id: 1,
        name: 'Samsung Galaxy M36',
        brand: 'Samsung',
        currentPrice: 17999,
        originalPrice: 24999,
        targetPrice: 15000,
        priceHistory: [19999, 18999, 17999],
        rating: 4.2,
        reviews: 1234,
        image: '📱',
        category: 'Mobiles',
        platforms: ['Amazon', 'Flipkart'],
        inStock: true,
        priceDrop: true,
        priceChange: -2000,
        lastUpdated: '2 hours ago',
        alertEnabled: true,
        notes: 'Wait for Diwali sale'
      },
      {
        id: 2,
        name: 'iPhone 15 Pro',
        brand: 'Apple',
        currentPrice: 109999,
        originalPrice: 129999,
        targetPrice: 99000,
        priceHistory: [119999, 114999, 109999],
        rating: 4.8,
        reviews: 5678,
        image: '📱',
        category: 'Mobiles',
        platforms: ['Amazon', 'Flipkart', 'Croma'],
        inStock: true,
        priceDrop: true,
        priceChange: -5000,
        lastUpdated: '1 hour ago',
        alertEnabled: true,
        notes: 'Birthday gift idea'
      },
      {
        id: 3,
        name: 'MacBook Air M2',
        brand: 'Apple',
        currentPrice: 84999,
        originalPrice: 99999,
        targetPrice: 75000,
        priceHistory: [94999, 89999, 84999],
        rating: 4.7,
        reviews: 2345,
        image: '💻',
        category: 'Laptops',
        platforms: ['Croma', 'Reliance Digital'],
        inStock: false,
        priceDrop: true,
        priceChange: -5000,
        lastUpdated: '5 hours ago',
        alertEnabled: false,
        notes: 'Need for work'
      },
      {
        id: 4,
        name: 'Sony WH-1000XM5',
        brand: 'Sony',
        currentPrice: 19990,
        originalPrice: 29990,
        targetPrice: 18000,
        priceHistory: [24990, 22990, 19990],
        rating: 4.6,
        reviews: 3456,
        image: '🎧',
        category: 'Headphones',
        platforms: ['Amazon', 'Flipkart'],
        inStock: true,
        priceDrop: true,
        priceChange: -3000,
        lastUpdated: '30 minutes ago',
        alertEnabled: true,
        notes: 'Travel essential'
      },
      {
        id: 5,
        name: 'Samsung Galaxy Watch 6',
        brand: 'Samsung',
        currentPrice: 19999,
        originalPrice: 27999,
        targetPrice: 17000,
        priceHistory: [23999, 21999, 19999],
        rating: 4.3,
        reviews: 890,
        image: '⌚',
        category: 'Smartwatches',
        platforms: ['Amazon'],
        inStock: true,
        priceDrop: false,
        priceChange: 0,
        lastUpdated: '1 day ago',
        alertEnabled: false,
        notes: 'Fitness tracking'
      }
    ];

    setWishlist(mockItems);
    
    const initialNotifications = {};
    mockItems.forEach(item => {
      initialNotifications[item.id] = item.alertEnabled;
    });
    setNotifications(initialNotifications);
  };

  const toggleNotification = (itemId) => {
    setNotifications(prev => ({
      ...prev,
      [itemId]: !prev[itemId]
    }));
  };

  const removeFromWishlist = (itemId) => {
    setWishlist(prev => prev.filter(item => item.id !== itemId));
  };

  const toggleSelectItem = (itemId) => {
    setSelectedItems(prev => 
      prev.includes(itemId) 
        ? prev.filter(id => id !== itemId)
        : [...prev, itemId]
    );
  };

  const selectAll = () => {
    if (selectedItems.length === wishlist.length) {
      setSelectedItems([]);
    } else {
      setSelectedItems(wishlist.map(item => item.id));
    }
  };

  const bulkDelete = () => {
    setWishlist(prev => prev.filter(item => !selectedItems.includes(item.id)));
    setSelectedItems([]);
  };

  const calculateSavings = () => {
    return wishlist.reduce((total, item) => total + (item.originalPrice - item.currentPrice), 0);
  };

  const itemsAtTargetPrice = () => {
    return wishlist.filter(item => item.currentPrice <= item.targetPrice).length;
  };

  const WishlistItem = ({ item }) => (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all p-6 border border-gray-100">
      <div className="flex items-start gap-4">
        <input
          type="checkbox"
          checked={selectedItems.includes(item.id)}
          onChange={() => toggleSelectItem(item.id)}
          className="mt-1"
        />
        
        <div className="text-3xl">{item.image}</div>
        
        <div className="flex-1">
          <div className="flex items-start justify-between mb-3">
            <div>
              <h3 className="font-semibold text-gray-900 mb-1">{item.name}</h3>
              <p className="text-sm text-gray-500">{item.brand} • {item.category}</p>
            </div>
            <div className="flex items-center gap-2">
              {item.priceDrop && (
                <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full flex items-center gap-1">
                  <TrendingDown size={12} />
                  Price Drop
                </span>
              )}
              {!item.inStock && (
                <span className="bg-red-100 text-red-700 text-xs px-2 py-1 rounded-full">
                  Out of Stock
                </span>
              )}
            </div>
          </div>

          <div className="flex items-center gap-4 mb-3">
            <div className="flex items-center">
              <Star className="text-yellow-400 fill-current" size={16} />
              <span className="text-sm text-gray-600 ml-1">{item.rating}</span>
              <span className="text-sm text-gray-500 ml-1">({item.reviews})</span>
            </div>
            <span className="text-sm text-gray-500">Updated {item.lastUpdated}</span>
          </div>

          <div className="flex items-center gap-4 mb-3">
            <div>
              <span className="text-2xl font-bold text-gray-900">₹{item.currentPrice.toLocaleString('en-IN')}</span>
              <span className="text-sm text-gray-500 line-through ml-2">₹{item.originalPrice.toLocaleString('en-IN')}</span>
            </div>
            <div className="text-green-600 font-semibold">
              Save ₹{(item.originalPrice - item.currentPrice).toLocaleString('en-IN')}
            </div>
            {item.targetPrice && (
              <div className="text-sm">
                Target: <span className="font-medium text-blue-600">₹{item.targetPrice.toLocaleString('en-IN')}</span>
              </div>
            )}
          </div>

          <div className="flex flex-wrap gap-2 mb-3">
            {item.platforms.map(platform => (
              <span key={platform} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
                {platform}
              </span>
            ))}
          </div>

          {item.notes && (
            <div className="bg-gray-50 rounded-lg p-2 mb-3">
              <p className="text-sm text-gray-600 italic">📝 {item.notes}</p>
            </div>
          )}

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <button
                onClick={() => toggleNotification(item.id)}
                className={`flex items-center gap-1 px-3 py-1 rounded-lg text-sm font-medium transition ${
                  notifications[item.id]
                    ? 'bg-blue-100 text-blue-700 hover:bg-blue-200'
                    : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                }`}
              >
                {notifications[item.id] ? <Bell size={14} /> : <BellOff size={14} />}
                {notifications[item.id] ? 'Alert On' : 'Alert Off'}
              </button>
            </div>
            
            <div className="flex items-center gap-2">
              <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition">
                <ExternalLink size={16} />
              </button>
              <button 
                onClick={() => removeFromWishlist(item.id)}
                className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="bg-gradient-to-r from-pink-500 to-rose-500 rounded-xl p-8 mb-8 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2 flex items-center gap-2">
                <Heart size={32} />
                My Wishlist
              </h1>
              <p className="text-white/90">Track products and get notified when prices drop</p>
            </div>
            <div className="text-center">
              <div className="text-4xl font-bold">{wishlist.length}</div>
              <div className="text-white/90">Products</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-600">Total Savings</span>
              <TrendingDown className="text-green-600" size={20} />
            </div>
            <div className="text-2xl font-bold text-green-600">₹{calculateSavings().toLocaleString('en-IN')}</div>
            <div className="text-sm text-gray-500 mt-1">From original prices</div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-600">At Target Price</span>
              <CheckCircle className="text-blue-600" size={20} />
            </div>
            <div className="text-2xl font-bold text-blue-600">{itemsAtTargetPrice()}</div>
            <div className="text-sm text-gray-500 mt-1">Ready to buy</div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-600">Active Alerts</span>
              <Bell className="text-orange-600" size={20} />
            </div>
            <div className="text-2xl font-bold text-orange-600">
              {Object.values(notifications).filter(Boolean).length}
            </div>
            <div className="text-sm text-gray-500 mt-1">Price drop notifications</div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <h2 className="text-xl font-bold text-gray-900">Wishlist Items</h2>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={selectedItems.length === wishlist.length && wishlist.length > 0}
                  onChange={selectAll}
                  className="rounded"
                />
                <span className="text-sm text-gray-600">Select All</span>
              </label>
            </div>
            {selectedItems.length > 0 && (
              <button
                onClick={bulkDelete}
                className="flex items-center gap-2 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded-lg transition"
              >
                <Trash2 size={16} />
                Delete Selected ({selectedItems.length})
              </button>
            )}
          </div>

          <div className="space-y-4">
            {wishlist.map(item => (
              <WishlistItem key={item.id} item={item} />
            ))}
          </div>

          {wishlist.length === 0 && (
            <div className="text-center py-12">
              <Heart className="text-gray-300 mx-auto mb-4" size={48} />
              <h3 className="text-lg font-medium text-gray-900 mb-2">Your wishlist is empty</h3>
              <p className="text-gray-500">Start adding products to track their prices</p>
            </div>
          )}
        </div>

        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-200">
          <div className="flex items-start gap-3">
            <AlertCircle className="text-blue-600 mt-1" size={20} />
            <div>
              <h3 className="font-semibold text-blue-900 mb-2">💡 Smart Wishlist Tips</h3>
              <ul className="text-blue-800 space-y-1 text-sm">
                <li>• Set target prices to get notified when products reach your desired price</li>
                <li>• Enable alerts for products you're actively watching</li>
                <li>• Add notes to remember why you want each product</li>
                <li>• Check back during festive seasons for better deals</li>
              </ul>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Wishlist;
