import React, { useState, useEffect } from 'react';
import { Store, Star, Clock, Truck, Shield, AlertCircle, CheckCircle, XCircle, TrendingUp, Award, Users, HeadphonesIcon } from 'lucide-react';

const StoreComparison = () => {
  const [selectedStores, setSelectedStores] = useState(['Amazon', 'Flipkart', 'Croma']);
  const [comparisonMetric, setComparisonMetric] = useState('overall');
  const [stores, setStores] = useState([]);

  useEffect(() => {
    generateStoreData();
  }, []);

  const generateStoreData = () => {
    const storeData = [
      {
        name: 'Amazon',
        logo: '🛒',
        overallRating: 4.5,
        priceCompetitiveness: 4.3,
        deliverySpeed: 4.7,
        returnPolicy: 4.6,
        customerService: 4.4,
        productRange: 4.8,
        trustScore: 92,
        deliveryTime: '1-2 days',
        returnWindow: '30 days',
        shippingCost: 'Free on ₹499+',
        warrantySupport: 'Manufacturer + Extended',
        sellerVerification: 'Verified',
        userReviews: 125000,
        pros: ['Fast delivery', 'Wide product range', 'Easy returns', 'Prime benefits'],
        cons: ['Prices can be higher', 'Seller quality varies'],
        specialFeatures: ['Prime membership', 'Same-day delivery', 'Amazon Pay'],
        contactMethods: ['24/7 Chat', 'Phone', 'Email'],
        availableCategories: ['Electronics', 'Fashion', 'Home', 'Books', 'Grocery']
      },
      {
        name: 'Flipkart',
        logo: '📦',
        overallRating: 4.3,
        priceCompetitiveness: 4.6,
        deliverySpeed: 4.2,
        returnPolicy: 4.4,
        customerService: 4.1,
        productRange: 4.5,
        trustScore: 88,
        deliveryTime: '2-4 days',
        returnWindow: '10 days',
        shippingCost: 'Free on ₹500+',
        warrantySupport: 'Manufacturer only',
        sellerVerification: 'Verified',
        userReviews: 98000,
        pros: ['Competitive prices', 'No-cost EMI', 'Exchange offers'],
        cons: ['Slower delivery', 'Limited customer service'],
        specialFeatures: ['Flipkart Plus', 'Exchange program', 'SuperCoins'],
        contactMethods: ['Chat', 'Email', 'Help Center'],
        availableCategories: ['Electronics', 'Fashion', 'Home', 'Appliances']
      },
      {
        name: 'Croma',
        logo: '🏪',
        overallRating: 4.2,
        priceCompetitiveness: 3.9,
        deliverySpeed: 4.0,
        returnPolicy: 4.5,
        customerService: 4.3,
        productRange: 3.8,
        trustScore: 85,
        deliveryTime: '3-5 days',
        returnWindow: '15 days',
        shippingCost: 'Free on ₹2000+',
        warrantySupport: 'Manufacturer + Store warranty',
        sellerVerification: 'Direct',
        userReviews: 45000,
        pros: ['Physical stores', 'Brand authorized', 'Extended warranty'],
        cons: ['Higher prices', 'Limited product range'],
        specialFeatures: ['Physical stores', 'Installation service', 'Extended warranty'],
        contactMethods: ['Phone', 'Email', 'In-store'],
        availableCategories: ['Electronics', 'Appliances', 'Mobiles', 'Laptops']
      },
      {
        name: 'Reliance Digital',
        logo: '🏬',
        overallRating: 4.1,
        priceCompetitiveness: 4.0,
        deliverySpeed: 4.1,
        returnPolicy: 4.3,
        customerService: 4.2,
        productRange: 3.9,
        trustScore: 86,
        deliveryTime: '2-4 days',
        returnWindow: '10 days',
        shippingCost: 'Free on ₹1500+',
        warrantySupport: 'Manufacturer + Store',
        sellerVerification: 'Direct',
        userReviews: 38000,
        pros: ['Store network', 'Installation', 'Brand partnerships'],
        cons: ['Website interface', 'Limited stock'],
        specialFeatures: ['Store pickup', 'Installation', 'RelianceOne rewards'],
        contactMethods: ['Phone', 'Email', 'Store'],
        availableCategories: ['Electronics', 'Appliances', 'Mobiles']
      },
      {
        name: 'Samsung Store',
        logo: '📱',
        overallRating: 4.6,
        priceCompetitiveness: 3.8,
        deliverySpeed: 4.5,
        returnPolicy: 4.7,
        customerService: 4.8,
        productRange: 2.5,
        trustScore: 94,
        deliveryTime: '1-3 days',
        returnWindow: '30 days',
        shippingCost: 'Free shipping',
        warrantySupport: 'Full manufacturer warranty',
        sellerVerification: 'Official',
        userReviews: 67000,
        pros: ['Official products', 'Best warranty', 'Expert support'],
        cons: ['Samsung products only', 'Higher prices'],
        specialFeatures: ['Official store', 'Extended warranty', 'Trade-in program'],
        contactMethods: ['24/7 Support', 'Phone', 'Chat'],
        availableCategories: ['Mobiles', 'TVs', 'Appliances', 'Laptops']
      },
      {
        name: 'Vijay Sales',
        logo: '🛍️',
        overallRating: 4.0,
        priceCompetitiveness: 4.1,
        deliverySpeed: 3.9,
        returnPolicy: 4.2,
        customerService: 4.0,
        productRange: 3.7,
        trustScore: 82,
        deliveryTime: '3-6 days',
        returnWindow: '7 days',
        shippingCost: 'Free on ₹3000+',
        warrantySupport: 'Manufacturer only',
        sellerVerification: 'Authorized',
        userReviews: 28000,
        pros: ['Good deals', 'Physical stores', 'Multiple brands'],
        cons: ['Limited online presence', 'Slower delivery'],
        specialFeatures: ['Price match guarantee', 'Physical stores', 'EMI options'],
        contactMethods: ['Phone', 'Email', 'Store'],
        availableCategories: ['Electronics', 'Appliances', 'Mobiles']
      }
    ];

    setStores(storeData);
  };

  const toggleStore = (storeName) => {
    setSelectedStores(prev => 
      prev.includes(storeName)
        ? prev.filter(s => s !== storeName)
        : [...prev, storeName]
    );
  };

  const getRatingColor = (rating) => {
    if (rating >= 4.5) return 'text-green-600';
    if (rating >= 4.0) return 'text-blue-600';
    if (rating >= 3.5) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getTrustColor = (score) => {
    if (score >= 90) return 'text-green-600';
    if (score >= 80) return 'text-blue-600';
    if (score >= 70) return 'text-yellow-600';
    return 'text-red-600';
  };

  const StoreCard = ({ store }) => (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all p-6 border border-gray-100">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-3">
          <span className="text-3xl">{store.logo}</span>
          <div>
            <h3 className="font-semibold text-gray-900">{store.name}</h3>
            <div className="flex items-center gap-2 mt-1">
              <div className="flex items-center">
                <Star className="text-yellow-400 fill-current" size={16} />
                <span className={`text-sm font-medium ml-1 ${getRatingColor(store.overallRating)}`}>
                  {store.overallRating}
                </span>
              </div>
              <span className="text-xs text-gray-500">({store.userReviews.toLocaleString()} reviews)</span>
            </div>
          </div>
        </div>
        <div className="text-right">
          <div className="text-sm text-gray-500">Trust Score</div>
          <div className={`text-2xl font-bold ${getTrustColor(store.trustScore)}`}>
            {store.trustScore}%
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3 mb-4">
        <div className="bg-gray-50 rounded-lg p-3">
          <div className="flex items-center gap-2 mb-1">
            <TrendingUp className="text-green-600" size={14} />
            <span className="text-xs text-gray-600">Price Competitiveness</span>
          </div>
          <div className={`font-semibold ${getRatingColor(store.priceCompetitiveness)}`}>
            {store.priceCompetitiveness}/5.0
          </div>
        </div>
        
        <div className="bg-gray-50 rounded-lg p-3">
          <div className="flex items-center gap-2 mb-1">
            <Clock className="text-blue-600" size={14} />
            <span className="text-xs text-gray-600">Delivery Speed</span>
          </div>
          <div className={`font-semibold ${getRatingColor(store.deliverySpeed)}`}>
            {store.deliverySpeed}/5.0
          </div>
        </div>
        
        <div className="bg-gray-50 rounded-lg p-3">
          <div className="flex items-center gap-2 mb-1">
            <Shield className="text-purple-600" size={14} />
            <span className="text-xs text-gray-600">Return Policy</span>
          </div>
          <div className={`font-semibold ${getRatingColor(store.returnPolicy)}`}>
            {store.returnPolicy}/5.0
          </div>
        </div>
        
        <div className="bg-gray-50 rounded-lg p-3">
          <div className="flex items-center gap-2 mb-1">
            <HeadphonesIcon className="text-orange-600" size={14} />
            <span className="text-xs text-gray-600">Customer Service</span>
          </div>
          <div className={`font-semibold ${getRatingColor(store.customerService)}`}>
            {store.customerService}/5.0
          </div>
        </div>
      </div>

      <div className="space-y-2 mb-4">
        <div className="flex items-center gap-2 text-sm">
          <Truck size={14} className="text-gray-400" />
          <span className="text-gray-600">Delivery: {store.deliveryTime}</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <Clock size={14} className="text-gray-400" />
          <span className="text-gray-600">Returns: {store.returnWindow}</span>
        </div>
        <div className="flex items-center gap-2 text-sm">
          <Shield size={14} className="text-gray-400" />
          <span className="text-gray-600">Warranty: {store.warrantySupport}</span>
        </div>
      </div>

      <div className="space-y-3">
        <div>
          <div className="text-sm font-medium text-gray-700 mb-2 flex items-center gap-1">
            <CheckCircle size={14} className="text-green-600" />
            Pros
          </div>
          <div className="space-y-1">
            {store.pros.slice(0, 3).map((pro, index) => (
              <div key={index} className="text-xs text-gray-600 flex items-center gap-1">
                <span className="text-green-500">•</span>
                {pro}
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="text-sm font-medium text-gray-700 mb-2 flex items-center gap-1">
            <XCircle size={14} className="text-red-600" />
            Cons
          </div>
          <div className="space-y-1">
            {store.cons.map((con, index) => (
              <div key={index} className="text-xs text-gray-600 flex items-center gap-1">
                <span className="text-red-500">•</span>
                {con}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const ComparisonTable = () => {
    const metrics = [
      { key: 'overallRating', label: 'Overall Rating' },
      { key: 'priceCompetitiveness', label: 'Price Competitiveness' },
      { key: 'deliverySpeed', label: 'Delivery Speed' },
      { key: 'returnPolicy', label: 'Return Policy' },
      { key: 'customerService', label: 'Customer Service' },
      { key: 'trustScore', label: 'Trust Score', isPercentage: true }
    ];

    const selectedStoresData = stores.filter(store => selectedStores.includes(store.name));

    return (
      <div className="overflow-x-auto">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                Metric
              </th>
              {selectedStoresData.map(store => (
                <th key={store.name} className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  <div className="flex items-center gap-2">
                    <span>{store.logo}</span>
                    <span>{store.name}</span>
                  </div>
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="bg-white divide-y divide-gray-200">
            {metrics.map(metric => (
              <tr key={metric.key} className="hover:bg-gray-50">
                <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                  {metric.label}
                </td>
                {selectedStoresData.map(store => (
                  <td key={store.name} className="px-6 py-4 whitespace-nowrap text-sm">
                    <div className={`font-semibold ${metric.isPercentage ? getTrustColor(store[metric.key]) : getRatingColor(store[metric.key])}`}>
                      {store[metric.key]}
                      {metric.isPercentage ? '%' : '/5.0'}
                    </div>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  };

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="bg-gradient-to-r from-purple-600 to-indigo-600 rounded-xl p-8 mb-8 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2 flex items-center gap-2">
                <Store size={32} />
                Store Comparison
              </h1>
              <p className="text-white/90">Compare stores across multiple parameters to make informed choices</p>
            </div>
            <div className="text-center">
              <Award className="mx-auto mb-2" size={32} />
              <div className="text-sm text-white/90">Trusted by</div>
              <div className="text-xl font-bold">1M+ Users</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <h2 className="text-xl font-bold text-gray-900 mb-4">Select Stores to Compare</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {stores.map(store => (
              <button
                key={store.name}
                onClick={() => toggleStore(store.name)}
                className={`p-4 rounded-lg border-2 transition-all ${
                  selectedStores.includes(store.name)
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="text-2xl mb-2">{store.logo}</div>
                <div className="text-sm font-medium text-gray-900">{store.name}</div>
                <div className="text-xs text-gray-500 mt-1">
                  <Star className="inline text-yellow-400 fill-current" size={12} />
                  {store.overallRating}
                </div>
              </button>
            ))}
          </div>
        </div>

        {selectedStores.length >= 2 && (
          <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold text-gray-900">Detailed Comparison</h2>
              <div className="flex items-center gap-2">
                <span className="text-sm text-gray-500">View mode:</span>
                <select
                  value={comparisonMetric}
                  onChange={(e) => setComparisonMetric(e.target.value)}
                  className="px-3 py-1 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="overall">Overall</option>
                  <option value="price">Price Focus</option>
                  <option value="service">Service Focus</option>
                </select>
              </div>
            </div>
            
            <ComparisonTable />
          </div>
        )}

        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">Store Profiles</h2>
            <span className="bg-gray-100 text-gray-600 px-3 py-1 rounded-full text-sm">
              {selectedStores.length} stores selected
            </span>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {stores
              .filter(store => selectedStores.includes(store.name))
              .map(store => (
                <StoreCard key={store.name} store={store} />
              ))}
          </div>

          {selectedStores.length === 0 && (
            <div className="text-center py-12">
              <Store className="text-gray-300 mx-auto mb-4" size={48} />
              <h3 className="text-lg font-medium text-gray-900 mb-2">Select stores to compare</h3>
              <p className="text-gray-500">Choose 2 or more stores from the selection above</p>
            </div>
          )}
        </div>

        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-200">
          <div className="flex items-start gap-3">
            <AlertCircle className="text-blue-600 mt-1" size={20} />
            <div>
              <h3 className="font-semibold text-blue-900 mb-2">💡 How to Use Store Comparison</h3>
              <ul className="text-blue-800 space-y-1 text-sm">
                <li>• Select 2-6 stores that you want to compare</li>
                <li>• View detailed metrics for price competitiveness, delivery, and service</li>
                <li>• Check trust scores and user reviews for reliability</li>
                <li>• Consider pros and cons based on your specific needs</li>
                <li>• Look at return policies and warranty support for peace of mind</li>
              </ul>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default StoreComparison;
