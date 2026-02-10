import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Filter, Grid, List, Search, Star, Heart, ShoppingCart, TrendingUp, ChevronDown } from 'lucide-react';

const Category = () => {
  const { categoryName } = useParams();
  const [viewMode, setViewMode] = useState('grid');
  const [sortBy, setSortBy] = useState('popularity');
  const [priceRange, setPriceRange] = useState([0, 100000]);
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [showFilters, setShowFilters] = useState(false);
  const [products, setProducts] = useState([]);
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    generateCategoryProducts();
  }, [categoryName, sortBy, priceRange, selectedBrands]);

  const generateCategoryProducts = () => {
    const categoryConfig = {
      mobiles: {
        title: 'Mobile Phones',
        icon: '📱',
        brands: ['Samsung', 'Apple', 'OnePlus', 'Xiaomi', 'Realme', 'Vivo', 'Oppo'],
        filters: ['RAM', 'Storage', 'Camera', 'Battery', '5G']
      },
      laptops: {
        title: 'Laptops',
        icon: '💻',
        brands: ['HP', 'Dell', 'Lenovo', 'Apple', 'ASUS', 'Acer', 'MSI'],
        filters: ['RAM', 'Storage', 'Processor', 'Graphics', 'Screen Size']
      },
      headphones: {
        title: 'Headphones',
        icon: '🎧',
        brands: ['Sony', 'Bose', 'JBL', 'Sennheiser', 'Apple', 'OnePlus', 'Boat'],
        filters: ['Type', 'Noise Cancellation', 'Battery', 'Connectivity']
      },
      smartwatches: {
        title: 'Smartwatches',
        icon: '⌚',
        brands: ['Apple', 'Samsung', 'Garmin', 'Fitbit', 'Noise', 'Fire-Boltt'],
        filters: ['Display', 'Battery', 'Water Resistance', 'Health Features']
      },
      appliances: {
        title: 'Home Appliances',
        icon: '🏠',
        brands: ['LG', 'Samsung', 'Whirlpool', 'IFB', 'Bosch', 'Panasonic'],
        filters: ['Type', 'Capacity', 'Energy Rating', 'Features']
      }
    };

    const config = categoryConfig[categoryName] || categoryConfig.mobiles;
    
    const mockProducts = [];
    for (let i = 1; i <= 20; i++) {
      const brand = config.brands[Math.floor(Math.random() * config.brands.length)];
      const basePrice = Math.floor(Math.random() * 80000) + 10000;
      
      mockProducts.push({
        id: i,
        name: `${brand} ${config.title.slice(0, -1)} ${i}`,
        brand,
        price: basePrice,
        originalPrice: basePrice + Math.floor(Math.random() * 10000),
        rating: (3.5 + Math.random() * 1.5).toFixed(1),
        reviews: Math.floor(Math.random() * 5000) + 100,
        image: `📱`,
        discount: Math.floor(Math.random() * 30) + 5,
        inStock: Math.random() > 0.2,
        features: config.filters.slice(0, 3),
        platforms: ['Amazon', 'Flipkart', 'Croma'].slice(0, Math.floor(Math.random() * 3) + 1)
      });
    }

    const filtered = mockProducts.filter(product => 
      product.price >= priceRange[0] && 
      product.price <= priceRange[1] &&
      (selectedBrands.length === 0 || selectedBrands.includes(product.brand)) &&
      (searchQuery === '' || product.name.toLowerCase().includes(searchQuery.toLowerCase()))
    );

    const sorted = [...filtered].sort((a, b) => {
      switch(sortBy) {
        case 'price-low': return a.price - b.price;
        case 'price-high': return b.price - a.price;
        case 'rating': return b.rating - a.rating;
        case 'discount': return b.discount - a.discount;
        default: return b.reviews - a.reviews;
      }
    });

    setProducts(sorted);
  };

  const categoryConfig = {
    mobiles: { title: 'Mobile Phones', icon: '📱', description: 'Compare prices across all major brands' },
    laptops: { title: 'Laptops', icon: '💻', description: 'Find the best deals on laptops' },
    headphones: { title: 'Headphones', icon: '🎧', description: 'Premium audio at best prices' },
    smartwatches: { title: 'Smartwatches', icon: '⌚', description: 'Track your fitness in style' },
    appliances: { title: 'Home Appliances', icon: '🏠', description: 'Essential appliances for your home' }
  };

  const currentCategory = categoryConfig[categoryName] || categoryConfig.mobiles;

  const ProductCard = ({ product }) => (
    <div className="bg-white rounded-xl shadow-sm hover:shadow-lg transition-all p-4 border border-gray-100">
      <div className="relative">
        <div className="text-4xl text-center mb-4">{product.image}</div>
        {product.discount > 15 && (
          <span className="absolute top-2 right-2 bg-red-500 text-white text-xs px-2 py-1 rounded-full">
            {product.discount}% OFF
          </span>
        )}
      </div>
      
      <div className="mb-3">
        <h3 className="font-semibold text-gray-900 text-sm mb-1 line-clamp-2">{product.name}</h3>
        <p className="text-xs text-gray-500">{product.brand}</p>
      </div>

      <div className="flex items-center gap-2 mb-3">
        <div className="flex items-center">
          <Star className="text-yellow-400 fill-current" size={14} />
          <span className="text-xs text-gray-600 ml-1">{product.rating}</span>
        </div>
        <span className="text-xs text-gray-500">({product.reviews})</span>
        {!product.inStock && (
          <span className="text-xs text-red-600">Out of Stock</span>
        )}
      </div>

      <div className="mb-3">
        <div className="flex items-center gap-2">
          <span className="text-lg font-bold text-gray-900">₹{product.price.toLocaleString('en-IN')}</span>
          <span className="text-xs text-gray-500 line-through">₹{product.originalPrice.toLocaleString('en-IN')}</span>
        </div>
        <div className="text-xs text-green-600">Save ₹{(product.originalPrice - product.price).toLocaleString('en-IN')}</div>
      </div>

      <div className="flex gap-2 mb-3">
        {product.platforms.map(platform => (
          <span key={platform} className="text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded">
            {platform}
          </span>
        ))}
      </div>

      <div className="flex gap-2">
        <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white text-sm py-2 px-3 rounded-lg transition flex items-center justify-center gap-1">
          <ShoppingCart size={14} />
          Compare
        </button>
        <button className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition">
          <Heart size={14} />
        </button>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl p-8 mb-8 text-white">
          <div className="flex items-center gap-4">
            <span className="text-5xl">{currentCategory.icon}</span>
            <div>
              <h1 className="text-3xl font-bold mb-2">{currentCategory.title}</h1>
              <p className="text-white/90">{currentCategory.description}</p>
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          
          <div className="lg:w-64">
            <div className="bg-white rounded-xl shadow-sm p-6 sticky top-20">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-semibold text-gray-900">Filters</h3>
                <Filter size={20} className="text-gray-400" />
              </div>

              <div className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Search</label>
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" size={16} />
                    <input
                      type="text"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                      placeholder="Search products..."
                      className="w-full pl-10 pr-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Price Range: ₹{priceRange[0].toLocaleString('en-IN')} - ₹{priceRange[1].toLocaleString('en-IN')}
                  </label>
                  <div className="space-y-2">
                    <input
                      type="range"
                      min="0"
                      max="100000"
                      step="5000"
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                      className="w-full"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Sort By</label>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  >
                    <option value="popularity">Popularity</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="rating">Rating</option>
                    <option value="discount">Discount</option>
                  </select>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Brands</label>
                  <div className="space-y-2">
                    {['Samsung', 'Apple', 'OnePlus', 'Xiaomi', 'HP', 'Dell'].slice(0, 5).map(brand => (
                      <label key={brand} className="flex items-center">
                        <input
                          type="checkbox"
                          checked={selectedBrands.includes(brand)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setSelectedBrands([...selectedBrands, brand]);
                            } else {
                              setSelectedBrands(selectedBrands.filter(b => b !== brand));
                            }
                          }}
                          className="mr-2"
                        />
                        <span className="text-sm text-gray-700">{brand}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex-1">
            <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <h2 className="text-xl font-semibold text-gray-900">
                    {products.length} Products Found
                  </h2>
                  <p className="text-sm text-gray-500">Compare across multiple platforms</p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2 rounded-lg transition ${viewMode === 'grid' ? 'bg-blue-100 text-blue-600' : 'text-gray-400 hover:text-gray-600'}`}
                  >
                    <Grid size={20} />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2 rounded-lg transition ${viewMode === 'list' ? 'bg-blue-100 text-blue-600' : 'text-gray-400 hover:text-gray-600'}`}
                  >
                    <List size={20} />
                  </button>
                </div>
              </div>

              <div className={`grid gap-4 ${
                viewMode === 'grid' 
                  ? 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3' 
                  : 'grid-cols-1'
              }`}>
                {products.map(product => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>

              {products.length === 0 && (
                <div className="text-center py-12">
                  <Search className="text-gray-300 mx-auto mb-4" size={48} />
                  <p className="text-gray-500">No products found matching your criteria</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Category;
