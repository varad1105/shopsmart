import React, { useState, useEffect } from 'react';
import { 
  BarChart, 
  Bar, 
  LineChart, 
  Line, 
  PieChart, 
  Pie, 
  Cell, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  Legend, 
  ResponsiveContainer,
  AreaChart,
  Area
} from 'recharts';
import { 
  TrendingUp, 
  Users, 
  Search, 
  Eye, 
  DollarSign, 
  ShoppingCart, 
  Calendar,
  Filter,
  Download,
  BarChart3,
  PieChart as PieChartIcon,
  Activity,
  Target,
  Zap,
  Globe
} from 'lucide-react';

const DataAnalytics = () => {
  const [timeRange, setTimeRange] = useState('30');
  const [selectedMetric, setSelectedMetric] = useState('all');
  const [analyticsData, setAnalyticsData] = useState({});

  useEffect(() => {
    generateAnalyticsData();
  }, [timeRange, selectedMetric]);

  const generateAnalyticsData = () => {
    const days = parseInt(timeRange);
    const userActivityData = [];
    const searchTrendsData = [];
    const priceFluctuationData = [];
    const platformPerformanceData = [];
    
    for (let i = days; i >= 0; i--) {
      const date = new Date();
      date.setDate(date.getDate() - i);
      const dateStr = date.toLocaleDateString('en-IN', { month: 'short', day: 'numeric' });
      
      userActivityData.push({
        date: dateStr,
        visitors: Math.floor(Math.random() * 5000) + 8000,
        pageViews: Math.floor(Math.random() * 15000) + 20000,
        newUsers: Math.floor(Math.random() * 1000) + 500,
        returningUsers: Math.floor(Math.random() * 4000) + 6000
      });
      
      searchTrendsData.push({
        date: dateStr,
        searches: Math.floor(Math.random() * 2000) + 3000,
        mobiles: Math.floor(Math.random() * 800) + 1200,
        laptops: Math.floor(Math.random() * 400) + 600,
        headphones: Math.floor(Math.random() * 300) + 400,
        appliances: Math.floor(Math.random() * 200) + 300
      });
      
      priceFluctuationData.push({
        date: dateStr,
        avgPriceChange: (Math.random() - 0.5) * 10,
        priceDrops: Math.floor(Math.random() * 50) + 20,
        priceIncreases: Math.floor(Math.random() * 30) + 10,
        stablePrices: Math.floor(Math.random() * 100) + 200
      });
    }

    const categoryData = [
      { name: 'Mobiles', value: 45, color: '#3B82F6', searches: 12500, growth: 12 },
      { name: 'Laptops', value: 25, color: '#10B981', searches: 6800, growth: 8 },
      { name: 'Headphones', value: 15, color: '#F59E0B', searches: 4200, growth: 15 },
      { name: 'Smartwatches', value: 10, color: '#EF4444', searches: 2800, growth: 22 },
      { name: 'Appliances', value: 5, color: '#8B5CF6', searches: 1400, growth: 5 }
    ];

    const platformData = [
      { name: 'Amazon', users: 4500, avgSessionTime: '5m 23s', conversionRate: 3.2, revenue: 285000 },
      { name: 'Flipkart', users: 3800, avgSessionTime: '4m 45s', conversionRate: 2.8, revenue: 198000 },
      { name: 'Croma', users: 1200, avgSessionTime: '3m 12s', conversionRate: 2.1, revenue: 67000 },
      { name: 'Reliance Digital', users: 980, avgSessionTime: '2m 58s', conversionRate: 1.9, revenue: 45000 },
      { name: 'Samsung Store', users: 750, avgSessionTime: '4m 10s', conversionRate: 4.5, revenue: 89000 }
    ];

    const trendingProducts = [
      { name: 'Samsung Galaxy M36', searches: 3420, growth: 45, category: 'Mobiles' },
      { name: 'iPhone 15 Pro', searches: 2890, growth: 32, category: 'Mobiles' },
      { name: 'MacBook Air M2', searches: 2150, growth: 28, category: 'Laptops' },
      { name: 'Sony WH-1000XM5', searches: 1870, growth: 52, category: 'Headphones' },
      { name: 'Samsung Galaxy Watch 6', searches: 1560, growth: 38, category: 'Smartwatches' }
    ];

    const userBehaviorData = [
      { metric: 'Product Views', value: 45678, percentage: 78 },
      { metric: 'Price Comparisons', value: 23456, percentage: 45 },
      { metric: 'Wishlist Adds', value: 8765, percentage: 23 },
      { metric: 'Alert Setups', value: 5432, percentage: 18 },
      { metric: 'Purchases Redirected', value: 3210, percentage: 12 }
    ];

    setAnalyticsData({
      userActivityData,
      searchTrendsData,
      priceFluctuationData,
      categoryData,
      platformData,
      trendingProducts,
      userBehaviorData,
      totalUsers: 156789,
      totalSearches: 45678,
      avgSessionDuration: '4m 32s',
      bounceRate: 32.5,
      conversionRate: 2.8,
      revenueGenerated: 684000
    });
  };

  const MetricCard = ({ title, value, change, icon: Icon, color }) => (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="flex items-center justify-between mb-4">
        <div className={`p-3 rounded-lg ${color}`}>
          <Icon size={24} className="text-white" />
        </div>
        <div className={`flex items-center text-sm font-medium ${
          change >= 0 ? 'text-green-600' : 'text-red-600'
        }`}>
          {change >= 0 ? <TrendingUp size={16} className="mr-1" /> : <TrendingUp size={16} className="mr-1 rotate-180" />}
          {Math.abs(change)}%
        </div>
      </div>
      <div className="text-2xl font-bold text-gray-900">{value}</div>
      <div className="text-sm text-gray-500">{title}</div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl p-8 mb-8 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2 flex items-center gap-2">
                <BarChart3 size={32} />
                Data Analytics Dashboard
              </h1>
              <p className="text-white/90">Comprehensive insights into user behavior and platform performance</p>
            </div>
            <div className="text-center">
              <Activity className="mx-auto mb-2" size={32} />
              <div className="text-sm text-white/90">Live Data</div>
              <div className="text-xl font-bold">Real-time</div>
            </div>
          </div>
        </div>

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
          <div className="flex items-center gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Time Range</label>
              <select
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="7">Last 7 days</option>
                <option value="30">Last 30 days</option>
                <option value="90">Last 90 days</option>
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Metric Focus</label>
              <select
                value={selectedMetric}
                onChange={(e) => setSelectedMetric(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Metrics</option>
                <option value="users">User Behavior</option>
                <option value="searches">Search Trends</option>
                <option value="prices">Price Analysis</option>
              </select>
            </div>
          </div>
          <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition">
            <Download size={16} />
            Export Report
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <MetricCard
            title="Total Users"
            value={analyticsData.totalUsers?.toLocaleString()}
            change={12.5}
            icon={Users}
            color="bg-blue-600"
          />
          <MetricCard
            title="Total Searches"
            value={analyticsData.totalSearches?.toLocaleString()}
            change={8.3}
            icon={Search}
            color="bg-green-600"
          />
          <MetricCard
            title="Avg Session"
            value={analyticsData.avgSessionDuration}
            change={5.2}
            icon={Clock}
            color="bg-purple-600"
          />
          <MetricCard
            title="Conversion Rate"
            value={`${analyticsData.conversionRate}%`}
            change={2.1}
            icon={Target}
            color="bg-orange-600"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">User Activity Trends</h3>
            <ResponsiveContainer width="100%" height={300}>
              <AreaChart data={analyticsData.userActivityData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Area type="monotone" dataKey="visitors" stackId="1" stroke="#3B82F6" fill="#93BBFC" />
                <Area type="monotone" dataKey="pageViews" stackId="1" stroke="#10B981" fill="#86EFAC" />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Search Trends by Category</h3>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={analyticsData.searchTrendsData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Line type="monotone" dataKey="mobiles" stroke="#3B82F6" />
                <Line type="monotone" dataKey="laptops" stroke="#10B981" />
                <Line type="monotone" dataKey="headphones" stroke="#F59E0B" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Category Distribution</h3>
            <ResponsiveContainer width="100%" height={250}>
              <PieChart>
                <Pie
                  data={analyticsData.categoryData}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                  label
                >
                  {analyticsData.categoryData?.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-4 space-y-2">
              {analyticsData.categoryData?.map(category => (
                <div key={category.name} className="flex items-center justify-between text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 rounded-full" style={{ backgroundColor: category.color }} />
                    <span>{category.name}</span>
                  </div>
                  <span className="font-medium">{category.value}%</span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Price Fluctuation Analysis</h3>
            <ResponsiveContainer width="100%" height={250}>
              <BarChart data={analyticsData.priceFluctuationData?.slice(-7)}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="date" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="priceDrops" fill="#10B981" />
                <Bar dataKey="priceIncreases" fill="#EF4444" />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">User Behavior Flow</h3>
            <div className="space-y-3">
              {analyticsData.userBehaviorData?.map((item, index) => (
                <div key={index}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm font-medium text-gray-900">{item.metric}</span>
                    <span className="text-sm text-gray-600">{item.value.toLocaleString()}</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-blue-600 h-2 rounded-full"
                      style={{ width: `${item.percentage}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Trending Products</h3>
            <div className="overflow-x-auto">
              <table className="min-w-full">
                <thead>
                  <tr className="border-b">
                    <th className="text-left py-2 text-sm font-medium text-gray-700">Product</th>
                    <th className="text-left py-2 text-sm font-medium text-gray-700">Searches</th>
                    <th className="text-left py-2 text-sm font-medium text-gray-700">Growth</th>
                    <th className="text-left py-2 text-sm font-medium text-gray-700">Category</th>
                  </tr>
                </thead>
                <tbody>
                  {analyticsData.trendingProducts?.map((product, index) => (
                    <tr key={index} className="border-b">
                      <td className="py-3 text-sm font-medium text-gray-900">{product.name}</td>
                      <td className="py-3 text-sm text-gray-600">{product.searches.toLocaleString()}</td>
                      <td className="py-3 text-sm">
                        <span className="text-green-600 font-medium">+{product.growth}%</span>
                      </td>
                      <td className="py-3 text-sm text-gray-600">{product.category}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Platform Performance</h3>
            <div className="space-y-4">
              {analyticsData.platformData?.map((platform, index) => (
                <div key={index} className="border-l-4 border-blue-500 pl-4">
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="font-semibold text-gray-900">{platform.name}</h4>
                    <span className="text-sm text-gray-500">{platform.users.toLocaleString()} users</span>
                  </div>
                  <div className="grid grid-cols-3 gap-4 text-sm">
                    <div>
                      <span className="text-gray-600">Session Time:</span>
                      <div className="font-medium">{platform.avgSessionTime}</div>
                    </div>
                    <div>
                      <span className="text-gray-600">Conversion:</span>
                      <div className="font-medium text-green-600">{platform.conversionRate}%</div>
                    </div>
                    <div>
                      <span className="text-gray-600">Revenue:</span>
                      <div className="font-medium">₹{platform.revenue.toLocaleString('en-IN')}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-200">
          <div className="flex items-start gap-3">
            <Zap className="text-blue-600 mt-1" size={20} />
            <div>
              <h3 className="font-semibold text-blue-900 mb-2">📊 Analytics Insights</h3>
              <ul className="text-blue-800 space-y-1 text-sm">
                <li>• Mobile category continues to dominate with 45% of all searches</li>
                <li>• User engagement has increased by 12.5% this month</li>
                <li>• Price drop alerts are driving 23% higher conversion rates</li>
                <li>• Evening hours (7-9 PM) show peak search activity</li>
              </ul>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default DataAnalytics;
