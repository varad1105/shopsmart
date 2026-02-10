import React, { useState, useEffect } from 'react';
import { 
  Settings, 
  Database, 
  AlertCircle, 
  CheckCircle, 
  XCircle, 
  Activity, 
  Users, 
  ShoppingBag, 
  TrendingUp, 
  Clock, 
  RefreshCw, 
  Eye, 
  Edit, 
  Trash2, 
  Plus,
  BarChart3,
  Server,
  Globe,
  Shield,
  Zap
} from 'lucide-react';

const AdminDashboard = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [platforms, setPlatforms] = useState([]);
  const [scrapers, setScrapers] = useState([]);
  const [logs, setLogs] = useState([]);
  const [stats, setStats] = useState({});

  useEffect(() => {
    generateMockData();
  }, []);

  const generateMockData = () => {
    const mockPlatforms = [
      { id: 1, name: 'Amazon', status: 'active', lastSync: '2024-01-21 10:30 AM', productCount: 15420, errorRate: 0.2 },
      { id: 2, name: 'Flipkart', status: 'active', lastSync: '2024-01-21 10:25 AM', productCount: 12350, errorRate: 0.5 },
      { id: 3, name: 'Croma', status: 'warning', lastSync: '2024-01-21 09:15 AM', productCount: 5680, errorRate: 2.1 },
      { id: 4, name: 'Reliance Digital', status: 'active', lastSync: '2024-01-21 10:35 AM', productCount: 8920, errorRate: 0.8 },
      { id: 5, name: 'Samsung Store', status: 'error', lastSync: '2024-01-21 08:00 AM', productCount: 2340, errorRate: 5.2 }
    ];

    const mockScrapers = [
      { id: 1, name: 'Amazon Scraper', platform: 'Amazon', status: 'running', lastRun: '2 min ago', nextRun: '28 min', successRate: 98.5, avgDuration: '45s' },
      { id: 2, name: 'Flipkart Scraper', platform: 'Flipkart', status: 'running', lastRun: '5 min ago', nextRun: '25 min', successRate: 97.2, avgDuration: '52s' },
      { id: 3, name: 'Croma Scraper', platform: 'Croma', status: 'warning', lastRun: '1 hour ago', nextRun: 'Paused', successRate: 94.1, avgDuration: '1m 10s' },
      { id: 4, name: 'Reliance Scraper', platform: 'Reliance Digital', status: 'running', lastRun: '3 min ago', nextRun: '27 min', successRate: 96.8, avgDuration: '38s' },
      { id: 5, name: 'Samsung Scraper', platform: 'Samsung Store', status: 'error', lastRun: '3 hours ago', nextRun: 'Failed', successRate: 89.3, avgDuration: '2m 15s' }
    ];

    const mockLogs = [
      { id: 1, timestamp: '2024-01-21 10:32:15', level: 'info', message: 'Amazon scraper completed successfully', platform: 'Amazon', details: 'Scraped 1,245 products' },
      { id: 2, timestamp: '2024-01-21 10:30:42', level: 'warning', message: 'Croma API rate limit approaching', platform: 'Croma', details: 'Current rate: 450 requests/min' },
      { id: 3, timestamp: '2024-01-21 10:28:33', level: 'error', message: 'Samsung scraper failed to parse product page', platform: 'Samsung Store', details: 'HTML structure changed' },
      { id: 4, timestamp: '2024-01-21 10:25:18', level: 'info', message: 'Flipkart price update completed', platform: 'Flipkart', details: 'Updated 892 prices' },
      { id: 5, timestamp: '2024-01-21 10:22:07', level: 'success', message: 'Database backup completed', platform: 'System', details: 'Backup size: 2.3GB' }
    ];

    const mockStats = {
      totalProducts: 44710,
      activePlatforms: 4,
      totalScrapers: 5,
      successfulRuns: 1247,
      failedRuns: 23,
      avgResponseTime: '850ms',
      databaseSize: '15.2GB',
      lastBackup: '2024-01-21 10:22 AM',
      uptime: '99.8%',
      dailyVisitors: 12543,
      priceUpdates: 8964,
      alertsTriggered: 156
    };

    setPlatforms(mockPlatforms);
    setScrapers(mockScrapers);
    setLogs(mockLogs);
    setStats(mockStats);
  };

  const getStatusColor = (status) => {
    switch(status) {
      case 'active': case 'running': case 'success': return 'text-green-600 bg-green-100';
      case 'warning': return 'text-yellow-600 bg-yellow-100';
      case 'error': case 'failed': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getLogLevelColor = (level) => {
    switch(level) {
      case 'error': return 'text-red-600 bg-red-100';
      case 'warning': return 'text-yellow-600 bg-yellow-100';
      case 'success': return 'text-green-600 bg-green-100';
      default: return 'text-blue-600 bg-blue-100';
    }
  };

  const OverviewTab = () => (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-2">
            <ShoppingBag className="text-blue-600" size={24} />
            <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">+12%</span>
          </div>
          <div className="text-2xl font-bold text-gray-900">{stats.totalProducts?.toLocaleString()}</div>
          <div className="text-sm text-gray-500">Total Products</div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-2">
            <Globe className="text-green-600" size={24} />
            <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">Active</span>
          </div>
          <div className="text-2xl font-bold text-gray-900">{stats.activePlatforms}</div>
          <div className="text-sm text-gray-500">Active Platforms</div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-2">
            <Activity className="text-purple-600" size={24} />
            <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">Live</span>
          </div>
          <div className="text-2xl font-bold text-gray-900">{stats.successfulRuns}</div>
          <div className="text-sm text-gray-500">Successful Runs</div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6">
          <div className="flex items-center justify-between mb-2">
            <Users className="text-orange-600" size={24} />
            <span className="text-xs bg-orange-100 text-orange-700 px-2 py-1 rounded-full">Today</span>
          </div>
          <div className="text-2xl font-bold text-gray-900">{stats.dailyVisitors?.toLocaleString()}</div>
          <div className="text-sm text-gray-500">Daily Visitors</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Platform Status</h3>
          <div className="space-y-3">
            {platforms.slice(0, 4).map(platform => (
              <div key={platform.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className={`w-3 h-3 rounded-full ${
                    platform.status === 'active' ? 'bg-green-500' :
                    platform.status === 'warning' ? 'bg-yellow-500' : 'bg-red-500'
                  }`} />
                  <div>
                    <div className="font-medium text-gray-900">{platform.name}</div>
                    <div className="text-sm text-gray-500">{platform.productCount} products</div>
                  </div>
                </div>
                <div className="text-right">
                  <div className={`text-xs px-2 py-1 rounded-full ${getStatusColor(platform.status)}`}>
                    {platform.status}
                  </div>
                  <div className="text-xs text-gray-500 mt-1">{platform.lastSync}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-lg font-bold text-gray-900 mb-4">Recent Activity</h3>
          <div className="space-y-3">
            {logs.slice(0, 5).map(log => (
              <div key={log.id} className="flex items-start gap-3">
                <div className={`w-2 h-2 rounded-full mt-2 ${getLogLevelColor(log.level).split(' ')[1]}`} />
                <div className="flex-1">
                  <div className="text-sm font-medium text-gray-900">{log.message}</div>
                  <div className="text-xs text-gray-500">{log.timestamp} • {log.platform}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const PlatformsTab = () => (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-gray-900">Platform Management</h3>
        <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg transition">
          <Plus size={16} />
          Add Platform
        </button>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Platform</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Products</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Error Rate</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Last Sync</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {platforms.map(platform => (
              <tr key={platform.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap">
                  <div className="text-sm font-medium text-gray-900">{platform.name}</div>
                </td>
                <td className="px-6 py-4 whitespace-nowrap">
                  <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(platform.status)}`}>
                    {platform.status}
                  </span>
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {platform.productCount.toLocaleString()}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                  {platform.errorRate}%
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500">
                  {platform.lastSync}
                </td>
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                  <div className="flex items-center gap-2">
                    <button className="text-blue-600 hover:text-blue-900">
                      <Eye size={16} />
                    </button>
                    <button className="text-gray-600 hover:text-gray-900">
                      <Edit size={16} />
                    </button>
                    <button className="text-red-600 hover:text-red-900">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  const ScrapersTab = () => (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-gray-900">Scraper Management</h3>
        <button className="flex items-center gap-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg transition">
          <RefreshCw size={16} />
          Run All Scrapers
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {scrapers.map(scraper => (
          <div key={scraper.id} className="border border-gray-200 rounded-xl p-4">
            <div className="flex items-center justify-between mb-3">
              <h4 className="font-semibold text-gray-900">{scraper.name}</h4>
              <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(scraper.status)}`}>
                {scraper.status}
              </span>
            </div>
            
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-600">Platform:</span>
                <span className="font-medium">{scraper.platform}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Success Rate:</span>
                <span className="font-medium text-green-600">{scraper.successRate}%</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Avg Duration:</span>
                <span className="font-medium">{scraper.avgDuration}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Last Run:</span>
                <span className="font-medium">{scraper.lastRun}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Next Run:</span>
                <span className="font-medium">{scraper.nextRun}</span>
              </div>
            </div>

            <div className="flex gap-2 mt-4">
              <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white text-sm py-2 rounded-lg transition">
                Run Now
              </button>
              <button className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 text-sm py-2 rounded-lg transition">
                Configure
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const LogsTab = () => (
    <div className="bg-white rounded-xl shadow-sm p-6">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-bold text-gray-900">System Logs</h3>
        <div className="flex items-center gap-2">
          <button className="text-blue-600 hover:text-blue-700 text-sm">
            Export Logs
          </button>
          <button className="text-red-600 hover:text-red-700 text-sm">
            Clear Logs
          </button>
        </div>
      </div>

      <div className="space-y-3">
        {logs.map(log => (
          <div key={log.id} className="border-l-4 border-gray-200 pl-4 py-3 hover:bg-gray-50">
            <div className="flex items-start justify-between">
              <div className="flex items-start gap-3">
                <span className={`text-xs px-2 py-1 rounded-full ${getLogLevelColor(log.level)}`}>
                  {log.level.toUpperCase()}
                </span>
                <div>
                  <div className="font-medium text-gray-900">{log.message}</div>
                  <div className="text-sm text-gray-600 mt-1">{log.details}</div>
                  <div className="text-xs text-gray-500 mt-2">
                    {log.timestamp} • {log.platform}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );

  const tabs = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'platforms', label: 'Platforms', icon: Globe },
    { id: 'scrapers', label: 'Scrapers', icon: Zap },
    { id: 'logs', label: 'Logs', icon: Activity }
  ];

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="bg-gradient-to-r from-gray-800 to-gray-900 rounded-xl p-8 mb-8 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2 flex items-center gap-2">
                <Settings size={32} />
                Admin Dashboard
              </h1>
              <p className="text-white/90">Manage platforms, monitor scrapers, and view system performance</p>
            </div>
            <div className="text-center">
              <Server className="mx-auto mb-2" size={32} />
              <div className="text-sm text-white/90">System Status</div>
              <div className="text-xl font-bold text-green-400">Operational</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm mb-8">
          <div className="border-b border-gray-200">
            <nav className="flex space-x-8 px-6" aria-label="Tabs">
              {tabs.map(tab => {
                const Icon = tab.icon;
                return (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`py-4 px-1 border-b-2 font-medium text-sm flex items-center gap-2 ${
                      activeTab === tab.id
                        ? 'border-blue-500 text-blue-600'
                        : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                    }`}
                  >
                    <Icon size={16} />
                    {tab.label}
                  </button>
                );
              })}
            </nav>
          </div>

          <div className="p-6">
            {activeTab === 'overview' && <OverviewTab />}
            {activeTab === 'platforms' && <PlatformsTab />}
            {activeTab === 'scrapers' && <ScrapersTab />}
            {activeTab === 'logs' && <LogsTab />}
          </div>
        </div>

        <div className="bg-blue-50 rounded-xl p-6 border border-blue-200">
          <div className="flex items-start gap-3">
            <Shield className="text-blue-600 mt-1" size={20} />
            <div>
              <h3 className="font-semibold text-blue-900 mb-2">🔒 Admin Access</h3>
              <p className="text-blue-800 text-sm">
                This dashboard provides full administrative control over the ShopSmart system. 
                Monitor platform performance, manage scrapers, and ensure optimal system operation.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default AdminDashboard;
