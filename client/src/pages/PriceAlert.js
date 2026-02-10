import React, { useState, useEffect } from 'react';
import { Bell, Plus, Trash2, Edit, Mail, MessageSquare, CheckCircle, AlertCircle, TrendingDown, Search, Filter } from 'lucide-react';

const PriceAlert = () => {
  const [alerts, setAlerts] = useState([]);
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [editingAlert, setEditingAlert] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [newAlert, setNewAlert] = useState({
    productName: '',
    targetPrice: '',
    currentPrice: '',
    platform: 'all',
    notificationType: 'email',
    condition: 'below',
    email: '',
    phone: ''
  });

  useEffect(() => {
    generateMockAlerts();
  }, []);

  const generateMockAlerts = () => {
    const mockAlerts = [
      {
        id: 1,
        productName: 'Samsung Galaxy M36',
        currentPrice: 17999,
        targetPrice: 15000,
        platform: 'Amazon',
        condition: 'below',
        status: 'active',
        notificationType: 'email',
        email: 'user@example.com',
        createdAt: '2024-01-15',
        lastTriggered: '2024-01-20',
        triggerCount: 3,
        priceHistory: [19999, 18999, 17999],
        nextCheck: '2024-01-22 10:00 AM'
      },
      {
        id: 2,
        productName: 'iPhone 15 Pro',
        currentPrice: 109999,
        targetPrice: 99000,
        platform: 'all',
        condition: 'below',
        status: 'triggered',
        notificationType: 'whatsapp',
        phone: '+91 98765 43210',
        createdAt: '2024-01-10',
        lastTriggered: '2024-01-21',
        triggerCount: 1,
        priceHistory: [119999, 114999, 109999],
        nextCheck: '2024-01-22 10:00 AM'
      },
      {
        id: 3,
        productName: 'MacBook Air M2',
        currentPrice: 84999,
        targetPrice: 75000,
        platform: 'Flipkart',
        condition: 'drop',
        status: 'active',
        notificationType: 'email',
        email: 'user@example.com',
        createdAt: '2024-01-12',
        lastTriggered: null,
        triggerCount: 0,
        priceHistory: [94999, 89999, 84999],
        nextCheck: '2024-01-22 10:00 AM',
        dropAmount: 5000
      },
      {
        id: 4,
        productName: 'Sony WH-1000XM5',
        currentPrice: 19990,
        targetPrice: 18000,
        platform: 'Croma',
        condition: 'below',
        status: 'paused',
        notificationType: 'both',
        email: 'user@example.com',
        phone: '+91 98765 43210',
        createdAt: '2024-01-08',
        lastTriggered: '2024-01-18',
        triggerCount: 2,
        priceHistory: [24990, 22990, 19990],
        nextCheck: 'Paused'
      }
    ];

    setAlerts(mockAlerts);
  };

  const createAlert = () => {
    const alert = {
      id: alerts.length + 1,
      ...newAlert,
      currentPrice: parseInt(newAlert.currentPrice) || Math.floor(Math.random() * 50000) + 10000,
      status: 'active',
      createdAt: new Date().toISOString().split('T')[0],
      lastTriggered: null,
      triggerCount: 0,
      priceHistory: [parseInt(newAlert.currentPrice) || 20000],
      nextCheck: '2024-01-22 10:00 AM'
    };

    if (editingAlert) {
      setAlerts(alerts.map(a => a.id === editingAlert.id ? { ...alert, id: editingAlert.id } : a));
      setEditingAlert(null);
    } else {
      setAlerts([...alerts, alert]);
    }

    setShowCreateForm(false);
    setNewAlert({
      productName: '',
      targetPrice: '',
      currentPrice: '',
      platform: 'all',
      notificationType: 'email',
      condition: 'below',
      email: '',
      phone: ''
    });
  };

  const deleteAlert = (id) => {
    setAlerts(alerts.filter(alert => alert.id !== id));
  };

  const toggleAlertStatus = (id) => {
    setAlerts(alerts.map(alert => 
      alert.id === id 
        ? { ...alert, status: alert.status === 'active' ? 'paused' : 'active' }
        : alert
    ));
  };

  const editAlert = (alert) => {
    setEditingAlert(alert);
    setNewAlert({
      productName: alert.productName,
      targetPrice: alert.targetPrice,
      currentPrice: alert.currentPrice,
      platform: alert.platform,
      notificationType: alert.notificationType,
      condition: alert.condition,
      email: alert.email || '',
      phone: alert.phone || ''
    });
    setShowCreateForm(true);
  };

  const filteredAlerts = alerts.filter(alert => {
    const matchesSearch = alert.productName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filterStatus === 'all' || alert.status === filterStatus;
    return matchesSearch && matchesFilter;
  });

  const AlertCard = ({ alert }) => (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all p-6 border border-gray-100">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <h3 className="font-semibold text-gray-900">{alert.productName}</h3>
            <span className={`text-xs px-2 py-1 rounded-full ${
              alert.status === 'active' ? 'bg-green-100 text-green-700' :
              alert.status === 'triggered' ? 'bg-blue-100 text-blue-700' :
              'bg-gray-100 text-gray-700'
            }`}>
              {alert.status === 'active' ? 'Active' : 
               alert.status === 'triggered' ? 'Triggered' : 'Paused'}
            </span>
          </div>
          
          <div className="flex items-center gap-4 text-sm text-gray-600 mb-3">
            <span>Platform: {alert.platform === 'all' ? 'All Platforms' : alert.platform}</span>
            <span>Created: {alert.createdAt}</span>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
            <div>
              <div className="text-xs text-gray-500 mb-1">Current Price</div>
              <div className="font-semibold text-gray-900">₹{alert.currentPrice.toLocaleString('en-IN')}</div>
            </div>
            <div>
              <div className="text-xs text-gray-500 mb-1">Target Price</div>
              <div className="font-semibold text-green-600">₹{alert.targetPrice.toLocaleString('en-IN')}</div>
            </div>
            <div>
              <div className="text-xs text-gray-500 mb-1">Condition</div>
              <div className="font-semibold text-gray-900 capitalize">{alert.condition}</div>
            </div>
            <div>
              <div className="text-xs text-gray-500 mb-1">Next Check</div>
              <div className="font-semibold text-blue-600">{alert.nextCheck}</div>
            </div>
          </div>

          <div className="flex items-center gap-2 mb-4">
            {alert.notificationType === 'email' && <Mail size={16} className="text-gray-400" />}
            {alert.notificationType === 'whatsapp' && <MessageSquare size={16} className="text-gray-400" />}
            {alert.notificationType === 'both' && (
              <>
                <Mail size={16} className="text-gray-400" />
                <MessageSquare size={16} className="text-gray-400" />
              </>
            )}
            <span className="text-sm text-gray-600">
              {alert.notificationType === 'email' ? alert.email :
               alert.notificationType === 'whatsapp' ? alert.phone :
               `${alert.email} • ${alert.phone}`}
            </span>
          </div>

          {alert.status === 'triggered' && (
            <div className="bg-blue-50 rounded-lg p-3 mb-4">
              <div className="flex items-center gap-2 text-blue-800">
                <CheckCircle size={16} />
                <span className="text-sm font-medium">Alert triggered on {alert.lastTriggered}</span>
              </div>
            </div>
          )}

          <div className="flex items-center justify-between">
            <div className="text-sm text-gray-500">
              Triggered {alert.triggerCount} times
              {alert.lastTriggered && ` • Last: ${alert.lastTriggered}`}
            </div>
            
            <div className="flex items-center gap-2">
              <button
                onClick={() => toggleAlertStatus(alert.id)}
                className={`px-3 py-1 rounded-lg text-sm font-medium transition ${
                  alert.status === 'active' 
                    ? 'bg-orange-100 text-orange-700 hover:bg-orange-200'
                    : 'bg-green-100 text-green-700 hover:bg-green-200'
                }`}
              >
                {alert.status === 'active' ? 'Pause' : 'Resume'}
              </button>
              <button
                onClick={() => editAlert(alert)}
                className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition"
              >
                <Edit size={16} />
              </button>
              <button
                onClick={() => deleteAlert(alert.id)}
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
        
        <div className="bg-gradient-to-r from-orange-500 to-red-500 rounded-xl p-8 mb-8 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2 flex items-center gap-2">
                <Bell size={32} />
                Price Alerts
              </h1>
              <p className="text-white/90">Get notified when products reach your target price</p>
            </div>
            <button
              onClick={() => setShowCreateForm(true)}
              className="bg-white text-orange-600 hover:bg-gray-100 px-6 py-3 rounded-lg font-semibold transition flex items-center gap-2"
            >
              <Plus size={20} />
              Create Alert
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-600">Active Alerts</span>
              <Bell className="text-green-600" size={20} />
            </div>
            <div className="text-2xl font-bold text-gray-900">
              {alerts.filter(a => a.status === 'active').length}
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-600">Triggered Today</span>
              <CheckCircle className="text-blue-600" size={20} />
            </div>
            <div className="text-2xl font-bold text-blue-600">
              {alerts.filter(a => a.status === 'triggered').length}
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-600">Total Triggers</span>
              <TrendingDown className="text-orange-600" size={20} />
            </div>
            <div className="text-2xl font-bold text-orange-600">
              {alerts.reduce((sum, a) => sum + a.triggerCount, 0)}
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm font-medium text-gray-600">Paused</span>
              <AlertCircle className="text-gray-400" size={20} />
            </div>
            <div className="text-2xl font-bold text-gray-600">
              {alerts.filter(a => a.status === 'paused').length}
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-6">
            <div className="flex items-center gap-4">
              <h2 className="text-xl font-bold text-gray-900">Your Alerts</h2>
              <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-sm">
                {filteredAlerts.length} alerts
              </span>
            </div>
            
            <div className="flex items-center gap-4">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search alerts..."
                  className="pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>
              
              <select
                value={filterStatus}
                onChange={(e) => setFilterStatus(e.target.value)}
                className="px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              >
                <option value="all">All Status</option>
                <option value="active">Active</option>
                <option value="triggered">Triggered</option>
                <option value="paused">Paused</option>
              </select>
            </div>
          </div>

          <div className="space-y-4">
            {filteredAlerts.map(alert => (
              <AlertCard key={alert.id} alert={alert} />
            ))}
          </div>

          {filteredAlerts.length === 0 && (
            <div className="text-center py-12">
              <Bell className="text-gray-300 mx-auto mb-4" size={48} />
              <h3 className="text-lg font-medium text-gray-900 mb-2">No alerts found</h3>
              <p className="text-gray-500">Create your first price alert to get started</p>
            </div>
          )}
        </div>

        {showCreateForm && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl p-6 max-w-md w-full max-h-[90vh] overflow-y-auto">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                {editingAlert ? 'Edit Alert' : 'Create Price Alert'}
              </h3>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Product Name</label>
                  <input
                    type="text"
                    value={newAlert.productName}
                    onChange={(e) => setNewAlert({...newAlert, productName: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g., Samsung Galaxy M36"
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Current Price</label>
                    <input
                      type="number"
                      value={newAlert.currentPrice}
                      onChange={(e) => setNewAlert({...newAlert, currentPrice: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="₹19999"
                    />
                  </div>
                  
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Target Price</label>
                    <input
                      type="number"
                      value={newAlert.targetPrice}
                      onChange={(e) => setNewAlert({...newAlert, targetPrice: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="₹15000"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Platform</label>
                  <select
                    value={newAlert.platform}
                    onChange={(e) => setNewAlert({...newAlert, platform: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="all">All Platforms</option>
                    <option value="Amazon">Amazon</option>
                    <option value="Flipkart">Flipkart</option>
                    <option value="Croma">Croma</option>
                    <option value="Reliance Digital">Reliance Digital</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Alert Condition</label>
                  <select
                    value={newAlert.condition}
                    onChange={(e) => setNewAlert({...newAlert, condition: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="below">Price goes below target</option>
                    <option value="drop">Price drops by amount</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Notification Type</label>
                  <select
                    value={newAlert.notificationType}
                    onChange={(e) => setNewAlert({...newAlert, notificationType: e.target.value})}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="email">Email</option>
                    <option value="whatsapp">WhatsApp</option>
                    <option value="both">Both</option>
                  </select>
                </div>

                {(newAlert.notificationType === 'email' || newAlert.notificationType === 'both') && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                    <input
                      type="email"
                      value={newAlert.email}
                      onChange={(e) => setNewAlert({...newAlert, email: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="your@email.com"
                    />
                  </div>
                )}

                {(newAlert.notificationType === 'whatsapp' || newAlert.notificationType === 'both') && (
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                    <input
                      type="tel"
                      value={newAlert.phone}
                      onChange={(e) => setNewAlert({...newAlert, phone: e.target.value})}
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="+91 98765 43210"
                    />
                  </div>
                )}
              </div>

              <div className="flex gap-3 mt-6">
                <button
                  onClick={createAlert}
                  className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition"
                >
                  {editingAlert ? 'Update Alert' : 'Create Alert'}
                </button>
                <button
                  onClick={() => {
                    setShowCreateForm(false);
                    setEditingAlert(null);
                    setNewAlert({
                      productName: '',
                      targetPrice: '',
                      currentPrice: '',
                      platform: 'all',
                      notificationType: 'email',
                      condition: 'below',
                      email: '',
                      phone: ''
                    });
                  }}
                  className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 font-medium py-2 px-4 rounded-lg transition"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default PriceAlert;
