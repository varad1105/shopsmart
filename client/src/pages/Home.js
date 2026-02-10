import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Search, TrendingUp, Clock } from 'lucide-react';

const Home = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [recentSearches, setRecentSearches] = useState([]);
  const navigate = useNavigate();

  const trendingSearches = ['iPhone 15', 'MacBook Pro', 'Samsung Galaxy', 'AirPods Pro', 'iPad'];

  useEffect(() => {
    const stored = localStorage.getItem('recentSearches');
    if (stored) {
      setRecentSearches(JSON.parse(stored));
    }
  }, []);

  const saveRecentSearch = (query) => {
    const updated = [query, ...recentSearches.filter(s => s !== query)].slice(0, 5);
    setRecentSearches(updated);
    localStorage.setItem('recentSearches', JSON.stringify(updated));
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      saveRecentSearch(searchQuery);
      navigate(`/results?query=${encodeURIComponent(searchQuery)}`);
    }
  };

  const handleTrendingClick = (query) => {
    saveRecentSearch(query);
    navigate(`/results?query=${encodeURIComponent(query)}`);
  };

  const handleRecentClick = (query) => {
    navigate(`/results?query=${encodeURIComponent(query)}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        {/* Hero Section */}
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">
            Find the Best Prices
          </h1>
          <p className="text-xl text-gray-600 mb-8">
            Compare prices across multiple stores and save money on your favorite products
          </p>

          {/* Search Bar */}
          <form onSubmit={handleSearch} className="max-w-2xl mx-auto mb-12">
            <div className="relative">
              <input
                type="text"
                placeholder="Search for products..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full px-6 py-4 text-lg border-2 border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 transition"
              />
              <button
                type="submit"
                className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-blue-600 text-white p-2 rounded-lg hover:bg-blue-700 transition"
              >
                <Search size={24} />
              </button>
            </div>
          </form>

          {/* Trending Searches */}
          <div className="bg-white rounded-lg shadow-lg p-8 max-w-2xl mx-auto mb-8">
            <div className="flex items-center justify-center space-x-2 mb-6">
              <TrendingUp size={24} className="text-blue-600" />
              <h2 className="text-2xl font-bold text-gray-900">Trending Searches</h2>
            </div>
            <div className="flex flex-wrap gap-3 justify-center">
              {trendingSearches.map((search, index) => (
                <button
                  key={index}
                  onClick={() => handleTrendingClick(search)}
                  className="px-6 py-2 bg-gray-100 text-gray-700 rounded-full hover:bg-blue-600 hover:text-white transition font-medium"
                >
                  {search}
                </button>
              ))}
            </div>
          </div>

          {/* Recent Searches */}
          {recentSearches.length > 0 && (
            <div className="bg-white rounded-lg shadow-lg p-8 max-w-2xl mx-auto mb-8">
              <div className="flex items-center justify-center space-x-2 mb-6">
                <Clock size={24} className="text-blue-600" />
                <h2 className="text-2xl font-bold text-gray-900">Recent Searches</h2>
              </div>
              <div className="flex flex-wrap gap-3 justify-center">
                {recentSearches.map((search, index) => (
                  <button
                    key={index}
                    onClick={() => handleRecentClick(search)}
                    className="px-6 py-2 bg-gray-100 text-gray-700 rounded-full hover:bg-blue-600 hover:text-white transition font-medium"
                  >
                    {search}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Features Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mt-16">
          <div className="bg-white rounded-lg shadow-lg p-8 text-center">
            <div className="text-4xl mb-4">🔍</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Smart Search</h3>
            <p className="text-gray-600">
              Search for any product and get instant results from multiple stores
            </p>
          </div>
          <div className="bg-white rounded-lg shadow-lg p-8 text-center">
            <div className="text-4xl mb-4">💰</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Best Prices</h3>
            <p className="text-gray-600">
              Automatically highlight the cheapest option across all retailers
            </p>
          </div>
          <div className="bg-white rounded-lg shadow-lg p-8 text-center">
            <div className="text-4xl mb-4">❤️</div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">Save Favorites</h3>
            <p className="text-gray-600">
              Bookmark your favorite products and track them over time
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
