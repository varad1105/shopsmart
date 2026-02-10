import React, { useState, useEffect } from 'react';
import { Tag, Clock, TrendingDown, CreditCard, Gift, Zap, Star, AlertCircle, ExternalLink } from 'lucide-react';

const Deals = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [activeTab, setActiveTab] = useState('today');
  const [deals, setDeals] = useState([]);

  useEffect(() => {
    generateMockDeals();
  }, [selectedCategory, activeTab]);

  const generateMockDeals = () => {
    const allDeals = [
      {
        id: 1,
        title: 'Samsung Galaxy M36',
        originalPrice: 24999,
        dealPrice: 17999,
        discount: 28,
        platform: 'Amazon',
        category: 'mobiles',
        image: '📱',
        rating: 4.2,
        endTime: '2024-12-31T23:59:59',
        bankOffer: '10% instant discount on HDFC cards',
        type: 'flash',
        saved: 7000
      },
      {
        id: 2,
        title: 'iPhone 15 Pro',
        originalPrice: 129999,
        dealPrice: 109999,
        discount: 15,
        platform: 'Flipkart',
        category: 'mobiles',
        image: '📱',
        rating: 4.8,
        endTime: '2024-12-25T23:59:59',
        bankOffer: 'Extra ₹5000 off on ICICI cards',
        type: 'festival',
        saved: 20000
      },
      {
        id: 3,
        title: 'MacBook Air M2',
        originalPrice: 99999,
        dealPrice: 84999,
        discount: 15,
        platform: 'Croma',
        category: 'laptops',
        image: '💻',
        rating: 4.7,
        endTime: '2024-12-30T23:59:59',
        bankOffer: 'No cost EMI available',
        type: 'limited',
        saved: 15000
      },
      {
        id: 4,
        title: 'Sony WH-1000XM5',
        originalPrice: 29990,
        dealPrice: 19990,
        discount: 33,
        platform: 'Reliance Digital',
        category: 'headphones',
        image: '🎧',
        rating: 4.6,
        endTime: '2024-12-28T23:59:59',
        bankOffer: '₹2000 cashback on SBI cards',
        type: 'flash',
        saved: 10000
      },
      {
        id: 5,
        title: 'Samsung Galaxy Watch 6',
        originalPrice: 27999,
        dealPrice: 19999,
        discount: 29,
        platform: 'Amazon',
        category: 'smartwatches',
        image: '⌚',
        rating: 4.3,
        endTime: '2024-12-29T23:59:59',
        bankOffer: '5% cashback on Amazon Pay',
        type: 'today',
        saved: 8000
      },
      {
        id: 6,
        title: 'LG 55" 4K Smart TV',
        originalPrice: 54999,
        dealPrice: 39999,
        discount: 27,
        platform: 'Flipkart',
        category: 'appliances',
        image: '📺',
        rating: 4.4,
        endTime: '2024-12-31T23:59:59',
        bankOffer: 'Zero down payment EMI',
        type: 'festival',
        saved: 15000
      }
    ];

    const filteredDeals = allDeals.filter(deal => 
      selectedCategory === 'all' || deal.category === selectedCategory
    );

    setDeals(filteredDeals);
  };

  const categories = [
    { id: 'all', name: 'All Deals', icon: '🎯' },
    { id: 'mobiles', name: 'Mobiles', icon: '📱' },
    { id: 'laptops', name: 'Laptops', icon: '💻' },
    { id: 'headphones', name: 'Headphones', icon: '🎧' },
    { id: 'smartwatches', name: 'Smartwatches', icon: '⌚' },
    { id: 'appliances', name: 'Appliances', icon: '🏠' }
  ];

  const bankOffers = [
    { bank: 'HDFC', offer: '10% instant discount', maxDiscount: '₹2000', minAmount: '₹5000' },
    { bank: 'ICICI', offer: 'Extra ₹5000 off', maxDiscount: '₹5000', minAmount: '₹20000' },
    { bank: 'SBI', offer: '₹2000 cashback', maxDiscount: '₹2000', minAmount: '₹10000' },
    { bank: 'Axis', offer: '5% cashback', maxDiscount: '₹1500', minAmount: '₡3000' }
  ];

  const getTimeRemaining = (endTime) => {
    const total = Date.parse(endTime) - Date.parse(new Date());
    const days = Math.floor(total / (1000 * 60 * 60 * 24));
    const hours = Math.floor((total / (1000 * 60 * 60)) % 24);
    
    if (days > 0) return `${days}d ${hours}h left`;
    if (hours > 0) return `${hours}h left`;
    return 'Ending soon';
  };

  const DealCard = ({ deal }) => (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-shadow p-6 border border-gray-100">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <span className="text-3xl">{deal.image}</span>
          <div>
            <h3 className="font-semibold text-gray-900">{deal.title}</h3>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-xs bg-blue-100 text-blue-700 px-2 py-1 rounded-full">{deal.platform}</span>
              <span className="text-xs bg-red-100 text-red-700 px-2 py-1 rounded-full font-medium">
                {deal.discount}% OFF
              </span>
            </div>
          </div>
        </div>
        {deal.type === 'flash' && <Zap className="text-yellow-500" size={20} />}
        {deal.type === 'festival' && <Gift className="text-purple-500" size={20} />}
        {deal.type === 'limited' && <Clock className="text-orange-500" size={20} />}
      </div>

      <div className="flex items-center gap-2 mb-3">
        <div className="flex items-center">
          <Star className="text-yellow-400 fill-current" size={16} />
          <span className="text-sm text-gray-600 ml-1">{deal.rating}</span>
        </div>
        <span className="text-sm text-gray-500">•</span>
        <span className="text-sm text-red-600 font-medium">{getTimeRemaining(deal.endTime)}</span>
      </div>

      <div className="flex items-center gap-3 mb-4">
        <div>
          <span className="text-2xl font-bold text-gray-900">₹{deal.dealPrice.toLocaleString('en-IN')}</span>
          <span className="text-sm text-gray-500 line-through ml-2">₹{deal.originalPrice.toLocaleString('en-IN')}</span>
        </div>
        <div className="text-green-600 font-semibold">
          Save ₹{deal.saved.toLocaleString('en-IN')}
        </div>
      </div>

      <div className="bg-blue-50 rounded-lg p-3 mb-4">
        <div className="flex items-center gap-2">
          <CreditCard className="text-blue-600" size={16} />
          <span className="text-sm text-blue-800">{deal.bankOffer}</span>
        </div>
      </div>

      <div className="flex gap-2">
        <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white font-medium py-2 px-4 rounded-lg transition">
          View Deal
        </button>
        <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition">
          <ExternalLink size={18} />
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="bg-gradient-to-r from-red-500 via-orange-500 to-yellow-500 rounded-xl p-8 mb-8 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold mb-2">🔥 Hot Deals & Offers</h1>
              <p className="text-white/90 text-lg">Don't miss out on today's best deals across all platforms</p>
            </div>
            <div className="text-center">
              <div className="text-5xl font-bold">{deals.length}</div>
              <div className="text-white/90">Active Deals</div>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">Deal Categories</h2>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <AlertCircle size={16} />
              <span>Updated every hour</span>
            </div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {categories.map(category => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`p-4 rounded-lg border-2 transition-all ${
                  selectedCategory === category.id 
                    ? 'border-blue-500 bg-blue-50' 
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="text-2xl mb-2">{category.icon}</div>
                <div className="text-sm font-medium text-gray-900">{category.name}</div>
              </button>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-gray-900">Bank Offers</h2>
            <CreditCard className="text-gray-400" size={20} />
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {bankOffers.map((offer, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4 hover:border-blue-300 transition">
                <div className="font-semibold text-gray-900 mb-2">{offer.bank}</div>
                <div className="text-sm text-blue-600 font-medium mb-1">{offer.offer}</div>
                <div className="text-xs text-gray-500">Max: {offer.maxDiscount}</div>
                <div className="text-xs text-gray-500">Min: {offer.minAmount}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white rounded-xl shadow-sm p-6 mb-8">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-4">
              <h2 className="text-xl font-bold text-gray-900">Today's Best Deals</h2>
              <div className="flex gap-2">
                <button
                  onClick={() => setActiveTab('today')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                    activeTab === 'today' 
                      ? 'bg-blue-600 text-white' 
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  Today
                </button>
                <button
                  onClick={() => setActiveTab('flash')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                    activeTab === 'flash' 
                      ? 'bg-blue-600 text-white' 
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  Flash Sale
                </button>
                <button
                  onClick={() => setActiveTab('festival')}
                  className={`px-4 py-2 rounded-lg text-sm font-medium transition ${
                    activeTab === 'festival' 
                      ? 'bg-blue-600 text-white' 
                      : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
                  }`}
                >
                  Festival
                </button>
              </div>
            </div>
            <div className="flex items-center gap-2 text-sm text-gray-500">
              <TrendingDown size={16} />
              <span>Lowest prices guaranteed</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {deals
              .filter(deal => activeTab === 'today' || deal.type === activeTab)
              .map(deal => (
                <DealCard key={deal.id} deal={deal} />
              ))}
          </div>

          {deals.filter(deal => activeTab === 'today' || deal.type === activeTab).length === 0 && (
            <div className="text-center py-12">
              <Tag className="text-gray-300 mx-auto mb-4" size={48} />
              <p className="text-gray-500">No deals found in this category</p>
            </div>
          )}
        </div>

        <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-6 border border-purple-200">
          <div className="flex items-start gap-3">
            <Gift className="text-purple-600 mt-1" size={20} />
            <div>
              <h3 className="font-semibold text-purple-900 mb-2">🎁 Pro Tip</h3>
              <p className="text-purple-800">
                Combine bank offers with platform discounts for maximum savings! 
                Stack HDFC/ICICI card offers with Amazon/Flipkart sale prices to save up to 40% on select products.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Deals;
