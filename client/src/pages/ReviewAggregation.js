import React, { useState, useEffect } from 'react';
import { Star, MessageSquare, ThumbsUp, ThumbsDown, AlertTriangle, CheckCircle, Filter, Search, TrendingUp, Users, Eye, Shield } from 'lucide-react';

const ReviewAggregation = () => {
  const [selectedProduct, setSelectedProduct] = useState('Samsung Galaxy M36');
  const [selectedPlatform, setSelectedPlatform] = useState('all');
  const [ratingFilter, setRatingFilter] = useState('all');
  const [sortBy, setSortBy] = useState('recent');
  const [searchQuery, setSearchQuery] = useState('');
  const [reviews, setReviews] = useState([]);
  const [aggregatedData, setAggregatedData] = useState({});

  useEffect(() => {
    generateReviewData();
  }, [selectedProduct, selectedPlatform, ratingFilter, sortBy]);

  const generateReviewData = () => {
    const platforms = ['Amazon', 'Flipkart', 'Croma', 'Reliance Digital'];
    const mockReviews = [];

    for (let i = 1; i <= 50; i++) {
      const platform = platforms[Math.floor(Math.random() * platforms.length)];
      const rating = Math.floor(Math.random() * 5) + 1;
      const verified = Math.random() > 0.3;
      const helpful = Math.floor(Math.random() * 100);
      
      mockReviews.push({
        id: i,
        platform,
        rating,
        title: rating >= 4 ? 'Excellent product!' : rating >= 3 ? 'Good value for money' : 'Not satisfied',
        content: generateReviewContent(rating),
        author: `User${i}`,
        date: generateRandomDate(),
        verified,
        helpful,
        notHelpful: Math.floor(Math.random() * 20),
        images: Math.random() > 0.7 ? [`image${i}.jpg`] : [],
        fakeScore: Math.random() * 0.3,
        sentiment: rating >= 4 ? 'positive' : rating >= 3 ? 'neutral' : 'negative'
      });
    }

    const filtered = mockReviews.filter(review => {
      const matchesPlatform = selectedPlatform === 'all' || review.platform === selectedPlatform;
      const matchesRating = ratingFilter === 'all' || review.rating === parseInt(ratingFilter);
      const matchesSearch = review.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                           review.content.toLowerCase().includes(searchQuery.toLowerCase());
      return matchesPlatform && matchesRating && matchesSearch;
    });

    const sorted = [...filtered].sort((a, b) => {
      switch(sortBy) {
        case 'recent': return new Date(b.date) - new Date(a.date);
        case 'rating-high': return b.rating - a.rating;
        case 'rating-low': return a.rating - b.rating;
        case 'helpful': return b.helpful - a.helpful;
        default: return 0;
      }
    });

    setReviews(sorted);

    const aggregated = {
      totalReviews: mockReviews.length,
      averageRating: (mockReviews.reduce((sum, r) => sum + r.rating, 0) / mockReviews.length).toFixed(1),
      ratingDistribution: [5,4,3,2,1].map(rating => ({
        rating,
        count: mockReviews.filter(r => r.rating === rating).length,
        percentage: (mockReviews.filter(r => r.rating === rating).length / mockReviews.length * 100).toFixed(0)
      })),
      platformBreakdown: platforms.map(platform => ({
        platform,
        count: mockReviews.filter(r => r.platform === platform).length,
        avgRating: (mockReviews.filter(r => r.platform === platform).reduce((sum, r) => sum + r.rating, 0) / 
                   Math.max(1, mockReviews.filter(r => r.platform === platform).length)).toFixed(1)
      })),
      verifiedReviews: mockReviews.filter(r => r.verified).length,
      sentimentAnalysis: {
        positive: mockReviews.filter(r => r.sentiment === 'positive').length,
        neutral: mockReviews.filter(r => r.sentiment === 'neutral').length,
        negative: mockReviews.filter(r => r.sentiment === 'negative').length
      },
      fakeReviews: mockReviews.filter(r => r.fakeScore > 0.7).length
    };

    setAggregatedData(aggregated);
  };

  const generateReviewContent = (rating) => {
    const positiveReviews = [
      "Amazing product! Exceeded my expectations. The build quality is excellent and the features are exactly what I needed.",
      "Great value for money. I've been using it for a month now and no issues at all. Highly recommended!",
      "Outstanding quality! The performance is top-notch and the design is beautiful. Worth every penny.",
      "Perfect product! Fast delivery and excellent packaging. The product works exactly as described."
    ];
    
    const neutralReviews = [
      "Good product overall. Some minor issues but nothing major. Does the job well.",
      "Decent quality for the price. Not the best but not the worst either.",
      "Average experience. Product works as expected but nothing extraordinary."
    ];
    
    const negativeReviews = [
      "Disappointed with the quality. Expected better for this price point.",
      "Product stopped working after a week. Poor build quality.",
      "Not worth the money. Many issues and poor customer support."
    ];

    if (rating >= 4) return positiveReviews[Math.floor(Math.random() * positiveReviews.length)];
    if (rating >= 3) return neutralReviews[Math.floor(Math.random() * neutralReviews.length)];
    return negativeReviews[Math.floor(Math.random() * negativeReviews.length)];
  };

  const generateRandomDate = () => {
    const start = new Date(2024, 0, 1);
    const end = new Date();
    return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
  };

  const products = [
    'Samsung Galaxy M36',
    'iPhone 15 Pro',
    'MacBook Air M2',
    'Sony WH-1000XM5',
    'Samsung Galaxy Watch 6'
  ];

  const ReviewCard = ({ review }) => (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-md transition-all p-6 border border-gray-100">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="flex items-center">
            {[...Array(5)].map((_, i) => (
              <Star
                key={i}
                size={16}
                className={i < review.rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}
              />
            ))}
          </div>
          <span className="font-semibold text-gray-900">{review.title}</span>
        </div>
        <div className="flex items-center gap-2">
          {review.verified && (
            <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded-full flex items-center gap-1">
              <CheckCircle size={12} />
              Verified
            </span>
          )}
          {review.fakeScore > 0.7 && (
            <span className="bg-red-100 text-red-700 text-xs px-2 py-1 rounded-full flex items-center gap-1">
              <AlertTriangle size={12} />
              Suspicious
            </span>
          )}
        </div>
      </div>

      <div className="flex items-center gap-4 mb-3 text-sm text-gray-600">
        <span className="font-medium">{review.author}</span>
        <span>•</span>
        <span>{review.platform}</span>
        <span>•</span>
        <span>{review.date.toLocaleDateString()}</span>
      </div>

      <p className="text-gray-700 mb-4">{review.content}</p>

      {review.images.length > 0 && (
        <div className="flex gap-2 mb-4">
          {review.images.map((image, index) => (
            <div key={index} className="w-16 h-16 bg-gray-200 rounded-lg flex items-center justify-center text-gray-400">
              <Eye size={20} />
            </div>
          ))}
        </div>
      )}

      <div className="flex items-center justify-between pt-4 border-t border-gray-100">
        <div className="flex items-center gap-4">
          <button className="flex items-center gap-1 text-sm text-gray-600 hover:text-blue-600 transition">
            <ThumbsUp size={16} />
            Helpful ({review.helpful})
          </button>
          <button className="flex items-center gap-1 text-sm text-gray-600 hover:text-red-600 transition">
            <ThumbsDown size={16} />
            Not Helpful ({review.notHelpful})
          </button>
        </div>
        <button className="text-sm text-blue-600 hover:text-blue-700 transition">
          Report
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="bg-gradient-to-r from-teal-600 to-cyan-600 rounded-xl p-8 mb-8 text-white">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold mb-2 flex items-center gap-2">
                <MessageSquare size={32} />
                Review & Rating Aggregation
              </h1>
              <p className="text-white/90">Analyze reviews from multiple platforms with fake review detection</p>
            </div>
            <div className="text-center">
              <Shield className="mx-auto mb-2" size={32} />
              <div className="text-sm text-white/90">Fake Detection</div>
              <div className="text-xl font-bold">AI Powered</div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
          
          <div className="lg:col-span-2">
            <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
              <h2 className="text-xl font-bold text-gray-900 mb-4">Select Product</h2>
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

            <div className="bg-white rounded-xl shadow-sm p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-gray-900">Reviews ({reviews.length})</h2>
                <div className="flex items-center gap-2">
                  <Filter size={20} className="text-gray-400" />
                  <span className="text-sm text-gray-500">Filters</span>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Platform</label>
                  <select
                    value={selectedPlatform}
                    onChange={(e) => setSelectedPlatform(e.target.value)}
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
                  <label className="block text-sm font-medium text-gray-700 mb-1">Rating</label>
                  <select
                    value={ratingFilter}
                    onChange={(e) => setRatingFilter(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="all">All Ratings</option>
                    <option value="5">5 Stars</option>
                    <option value="4">4 Stars</option>
                    <option value="3">3 Stars</option>
                    <option value="2">2 Stars</option>
                    <option value="1">1 Star</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Sort By</label>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="recent">Most Recent</option>
                    <option value="rating-high">Highest Rating</option>
                    <option value="rating-low">Lowest Rating</option>
                    <option value="helpful">Most Helpful</option>
                  </select>
                </div>
              </div>

              <div className="relative mb-6">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search reviews..."
                  className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div className="space-y-4">
                {reviews.slice(0, 10).map(review => (
                  <ReviewCard key={review.id} review={review} />
                ))}
              </div>

              {reviews.length === 0 && (
                <div className="text-center py-12">
                  <MessageSquare className="text-gray-300 mx-auto mb-4" size={48} />
                  <p className="text-gray-500">No reviews found matching your criteria</p>
                </div>
              )}
            </div>
          </div>

          <div className="space-y-6">
            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Rating Overview</h3>
              <div className="text-center mb-4">
                <div className="text-4xl font-bold text-gray-900">{aggregatedData.averageRating}</div>
                <div className="flex items-center justify-center mt-2">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      size={20}
                      className={i < Math.floor(aggregatedData.averageRating) ? 'text-yellow-400 fill-current' : 'text-gray-300'}
                    />
                  ))}
                </div>
                <div className="text-sm text-gray-500 mt-1">
                  {aggregatedData.totalReviews?.toLocaleString()} reviews
                </div>
              </div>

              <div className="space-y-2">
                {aggregatedData.ratingDistribution?.map(item => (
                  <div key={item.rating} className="flex items-center gap-2">
                    <span className="text-sm text-gray-600 w-8">{item.rating}★</span>
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div
                        className="bg-yellow-400 h-2 rounded-full"
                        style={{ width: `${item.percentage}%` }}
                      />
                    </div>
                    <span className="text-sm text-gray-600 w-12 text-right">{item.percentage}%</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Platform Breakdown</h3>
              <div className="space-y-3">
                {aggregatedData.platformBreakdown?.map(platform => (
                  <div key={platform.platform} className="flex items-center justify-between">
                    <div>
                      <div className="font-medium text-gray-900">{platform.platform}</div>
                      <div className="text-sm text-gray-500">{platform.count} reviews</div>
                    </div>
                    <div className="text-right">
                      <div className="font-semibold text-gray-900">{platform.avgRating}</div>
                      <div className="flex items-center">
                        <Star className="text-yellow-400 fill-current" size={12} />
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Sentiment Analysis</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-green-600 font-medium">Positive</span>
                  <span className="font-semibold">{aggregatedData.sentimentAnalysis?.positive}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-yellow-600 font-medium">Neutral</span>
                  <span className="font-semibold">{aggregatedData.sentimentAnalysis?.neutral}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-red-600 font-medium">Negative</span>
                  <span className="font-semibold">{aggregatedData.sentimentAnalysis?.negative}</span>
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-6">
              <h3 className="text-lg font-bold text-gray-900 mb-4">Quality Metrics</h3>
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <CheckCircle className="text-green-600" size={16} />
                    <span className="text-gray-700">Verified Reviews</span>
                  </div>
                  <span className="font-semibold">{aggregatedData.verifiedReviews}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="text-red-600" size={16} />
                    <span className="text-gray-700">Suspicious Reviews</span>
                  </div>
                  <span className="font-semibold text-red-600">{aggregatedData.fakeReviews}</span>
                </div>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ReviewAggregation;
