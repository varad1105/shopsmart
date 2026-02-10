import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, AreaChart, Area } from 'recharts';
import { TrendingUp, TrendingDown, Calendar, AlertCircle, DollarSign, Activity } from 'lucide-react';

const PriceHistory = () => {
  const [selectedProduct, setSelectedProduct] = useState('Samsung Galaxy M36');
  const [timeRange, setTimeRange] = useState('30');
  const [priceData, setPriceData] = useState([]);
  const [analytics, setAnalytics] = useState({});

  useEffect(() => {
    generateMockData();
  }, [selectedProduct, timeRange]);

  const generateMockData = () => {
    const days = parseInt(timeRange);
    const data = [];
    let basePrice = 19999;
    
    for (let i = days; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      
      const randomChange = (Math.random() - 0.5) * 2000;
      basePrice = Math.max(15000, Math.min(25000, basePrice + randomChange));
      
      data.push({
        date: date.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' }),
        price: Math.round(basePrice),
        amazon: Math.round(basePrice + (Math.random() - 0.5) * 1000),
        flipkart: Math.round(basePrice + (Math.random() - 0.5) * 800),
        croma: Math.round(basePrice + (Math.random() - 0.5) * 1200),
      });
    }
    
    setPriceData(data);
    
    const prices = data.map(d => d.price);
    const lowestPrice = Math.min(...prices);
    const highestPrice = Math.max(...prices);
    const currentPrice = prices[prices.length - 1];
    const priceChange = ((currentPrice - prices[0]) / prices[0]) * 100;
    
    setAnalytics({
      lowestPrice,
      highestPrice,
      currentPrice,
      priceChange,
      volatility: ((highestPrice - lowestPrice) / lowestPrice) * 100,
      bestTimeToBuy: lowestPrice === currentPrice ? 'Now' : `${days - prices.indexOf(lowestPrice)} days ago`
    });
  };

  const products = [
    'Samsung Galaxy M36',
    'Samsung Galaxy S25',
    'iPhone 15 Pro',
    'OnePlus 12',
    'Google Pixel 8'
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 mb-2">Price History & Analytics</h1>
              <p className="text-gray-600">Track price trends and make informed purchase decisions</p>
            </div>
            <div className="mt-4 md:mt-0 flex items-center gap-2">
              <Activity className="text-blue-600" size={24} />
              <span className="text-sm text-gray-500">Live Tracking</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Select Product</label>
              <select
                value={selectedProduct}
                onChange={(e) => setSelectedProduct(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                {products.map(product => (
                  <option key={product} value={product}>{product}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">Time Range</label>
              <select
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="7">Last 7 days</option>
                <option value="30">Last 30 days</option>
                <option value="90">Last 90 days</option>
              </select>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-600">Current Price</span>
              <DollarSign className="text-blue-600" size={20} />
            </div>
            <div className="text-2xl font-bold text-gray-900">₹{analytics.currentPrice?.toLocaleString('en-IN')}</div>
            <div className={`flex items-center mt-2 text-sm ${analytics.priceChange >= 0 ? 'text-red-600' : 'text-green-600'}`}>
              {analytics.priceChange >= 0 ? <TrendingUp size={16} /> : <TrendingDown size={16} />}
              <span className="ml-1">{Math.abs(analytics.priceChange)?.toFixed(1)}% from {timeRange} days ago</span>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-600">Lowest Price</span>
              <TrendingDown className="text-green-600" size={20} />
            </div>
            <div className="text-2xl font-bold text-green-600">₹{analytics.lowestPrice?.toLocaleString('en-IN')}</div>
            <div className="text-sm text-gray-500 mt-2">Best time: {analytics.bestTimeToBuy}</div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-600">Highest Price</span>
              <TrendingUp className="text-red-600" size={20} />
            </div>
            <div className="text-2xl font-bold text-red-600">₹{analytics.highestPrice?.toLocaleString('en-IN')}</div>
            <div className="text-sm text-gray-500 mt-2">Peak in last {timeRange} days</div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-600">Price Volatility</span>
              <Activity className="text-orange-600" size={20} />
            </div>
            <div className="text-2xl font-bold text-orange-600">{analytics.volatility?.toFixed(1)}%</div>
            <div className="text-sm text-gray-500 mt-2">
              {analytics.volatility > 10 ? 'High volatility' : analytics.volatility > 5 ? 'Moderate' : 'Stable'}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Price Trend Chart</h2>
          <ResponsiveContainer width="100%" height={400}>
            <AreaChart data={priceData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="date" />
              <YAxis />
              <Tooltip formatter={(value) => `₹${value.toLocaleString('en-IN')}`} />
              <Legend />
              <Area type="monotone" dataKey="price" stroke="#3B82F6" fill="#93BBFC" name="Average Price" />
              <Area type="monotone" dataKey="amazon" stroke="#FF9500" fill="#FFD93D" name="Amazon" />
              <Area type="monotone" dataKey="flipkart" stroke="#28A745" fill="#82E0AA" name="Flipkart" />
              <Area type="monotone" dataKey="croma" stroke="#6F42C1" fill="#B19CD9" name="Croma" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-6">Price Comparison Table</h2>
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Date</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Average</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Amazon</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Flipkart</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Croma</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {priceData.slice(-10).reverse().map((item, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">{item.date}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">₹{item.price.toLocaleString('en-IN')}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">₹{item.amazon.toLocaleString('en-IN')}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">₹{item.flipkart.toLocaleString('en-IN')}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">₹{item.croma.toLocaleString('en-IN')}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-200">
          <div className="flex items-start gap-3">
            <AlertCircle className="text-blue-600 mt-1" size={20} />
            <div>
              <h3 className="font-semibold text-blue-900 mb-2">💡 Smart Buying Tip</h3>
              <p className="text-blue-800">
                Based on the price trends, the best time to buy {selectedProduct} was {analytics.bestTimeToBuy}. 
                Current price is {analytics.priceChange >= 0 ? 'higher' : 'lower'} than the {timeRange}-day average. 
                {analytics.currentPrice === analytics.lowestPrice && ' This is the lowest price in the selected period - great time to buy!'}
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default PriceHistory;
