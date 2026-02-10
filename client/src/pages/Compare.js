import React, { useState, useEffect, useContext } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { ExternalLink, ArrowLeft, TrendingDown, Star, Check, Heart } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';

const Compare = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { user, token } = useContext(AuthContext);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [savedProducts, setSavedProducts] = useState([]);
  const [sortBy, setSortBy] = useState('price'); // price, rating, deal

  const query = searchParams.get('query');

  useEffect(() => {
    if (query) {
      fetchProducts();
      if (user && token) {
        fetchSavedProducts();
      }
    }
  }, [query, user, token]);

  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await fetch(`/search?query=${encodeURIComponent(query)}`);
      
      if (!response.ok) {
        throw new Error('Product not found');
      }

      const data = await response.json();
      setProducts(data.results || []);
    } catch (err) {
      setError(err.message);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchSavedProducts = async () => {
    try {
      const response = await fetch('/products/saved', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (response.ok) {
        const data = await response.json();
        setSavedProducts(data.map((p) => p.productId));
      }
    } catch (err) {
      console.error('Error fetching saved products:', err);
    }
  };

  const handleSaveProduct = async (product) => {
    if (!user) {
      alert('Please login to save products');
      return;
    }

    try {
      const payload = {
        productId: product.id ? product.id.toString() : Date.now().toString(),
        productName: product.name || 'Unknown Product',
        price: product.price ? product.price.toString() : '0',
        image: product.image || '',
        link: product.link || '',
        store: product.store || 'Unknown',
      };

      const response = await fetch('/products/save', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      if (response.ok) {
        setSavedProducts([...savedProducts, product.id]);
        alert('✓ Product saved to wishlist!');
      } else {
        const data = await response.json();
        alert(data.message || 'Error saving product');
      }
    } catch (err) {
      console.error('Error saving product:', err);
      alert('Error saving product');
    }
  };

  const handleRemoveProduct = async (productId) => {
    try {
      const response = await fetch(`/products/saved/${productId}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.ok) {
        setSavedProducts(savedProducts.filter((id) => id !== productId));
        alert('Product removed from wishlist');
      }
    } catch (err) {
      console.error('Error removing product:', err);
      alert('Error removing product');
    }
  };

  const getSortedProducts = () => {
    const sorted = [...products];
    switch (sortBy) {
      case 'price':
        return sorted.sort((a, b) => parseFloat(a.price || 0) - parseFloat(b.price || 0));
      case 'rating':
        return sorted.sort((a, b) => (parseFloat(b.rating || 0) - parseFloat(a.rating || 0)));
      case 'deal':
        // Simple deal score: lower price + higher rating
        return sorted.sort((a, b) => {
          const scoreA = (parseFloat(a.rating || 0) * 100) - parseFloat(a.price || 0);
          const scoreB = (parseFloat(b.rating || 0) * 100) - parseFloat(b.price || 0);
          return scoreB - scoreA;
        });
      default:
        return sorted;
    }
  };

  const getCheapestProduct = () => {
    if (products.length === 0) return null;
    return products.reduce((min, product) => {
      const minPrice = parseFloat(min.price) || Infinity;
      const productPrice = parseFloat(product.price) || Infinity;
      return productPrice < minPrice ? product : min;
    });
  };

  const getBestDealProduct = () => {
    if (products.length === 0) return null;
    return getSortedProducts()[0]; // First item after sorting by deal score
  };

  const sortedProducts = getSortedProducts();
  const cheapestProduct = getCheapestProduct();
  const bestDealProduct = getBestDealProduct();

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-xl text-gray-600">Loading comparison...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="mb-8">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 mb-4"
          >
            <ArrowLeft size={20} />
            <span>Back to Results</span>
          </button>
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            Compare: "{query}"
          </h1>
          <p className="text-gray-600">Found {products.length} offers across different stores</p>
        </div>

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-8">
            <p className="text-red-700">{error}</p>
          </div>
        )}

        {products.length > 0 && (
          <>
            {/* Sort Controls */}
            <div className="bg-white rounded-lg shadow-md p-6 mb-8">
              <h2 className="text-lg font-bold text-gray-900 mb-4">Sort By</h2>
              <div className="flex flex-wrap gap-3">
                <button
                  onClick={() => setSortBy('price')}
                  className={`px-4 py-2 rounded-lg font-medium transition ${
                    sortBy === 'price'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  Lowest Price
                </button>
                <button
                  onClick={() => setSortBy('rating')}
                  className={`px-4 py-2 rounded-lg font-medium transition ${
                    sortBy === 'rating'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  Highest Rating
                </button>
                <button
                  onClick={() => setSortBy('deal')}
                  className={`px-4 py-2 rounded-lg font-medium transition ${
                    sortBy === 'deal'
                      ? 'bg-blue-600 text-white'
                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                  }`}
                >
                  Best Deal
                </button>
              </div>
            </div>

            {/* Comparison Table */}
            <div className="bg-white rounded-lg shadow-lg overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-100 border-b">
                    <tr>
                      <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Store</th>
                      <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Price</th>
                      <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Rating</th>
                      <th className="px-6 py-4 text-left text-sm font-bold text-gray-900">Availability</th>
                      <th className="px-6 py-4 text-center text-sm font-bold text-gray-900">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {sortedProducts.map((product, index) => {
                      const isCheapest = cheapestProduct && product.id === cheapestProduct.id;
                      const isBestDeal = bestDealProduct && product.id === bestDealProduct.id;
                      const isSaved = savedProducts.includes(product.id);

                      return (
                        <tr
                          key={index}
                          className={`hover:bg-gray-50 transition ${isCheapest ? 'bg-green-50' : ''}`}
                        >
                          <td className="px-6 py-4">
                            <div className="flex items-center space-x-3">
                              <div>
                                <p className="font-medium text-gray-900">{product.store}</p>
                                {isCheapest && (
                                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800 mt-1">
                                    <TrendingDown size={12} className="mr-1" />
                                    Lowest Price
                                  </span>
                                )}
                                {isBestDeal && !isCheapest && (
                                  <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-blue-100 text-blue-800 mt-1">
                                    <Star size={12} className="mr-1" />
                                    Best Deal
                                  </span>
                                )}
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4">
                            <p className={`text-2xl font-bold ${isCheapest ? 'text-green-600' : 'text-blue-600'}`}>
                              ₹{product.price}
                            </p>
                          </td>
                          <td className="px-6 py-4">
                            {product.rating ? (
                              <div className="flex items-center space-x-1">
                                <span className="text-yellow-500 font-semibold">{product.rating}</span>
                                <Star size={16} className="text-yellow-500 fill-current" />
                              </div>
                            ) : (
                              <span className="text-gray-400">—</span>
                            )}
                          </td>
                          <td className="px-6 py-4">
                            <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                              <Check size={12} className="mr-1" />
                              In Stock
                            </span>
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex items-center justify-center space-x-2">
                              <a
                                href={product.link && product.link.startsWith('http') ? product.link : `https://${product.link || '#'}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => {
                                  if (!product.link) {
                                    e.preventDefault();
                                    alert('Store link not available for this product');
                                  }
                                }}
                                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition flex items-center space-x-2"
                              >
                                <span>Buy</span>
                                <ExternalLink size={16} />
                              </a>
                              {user && (
                                <button
                                  onClick={() =>
                                    isSaved
                                      ? handleRemoveProduct(product.id)
                                      : handleSaveProduct(product)
                                  }
                                  className={`p-2 rounded-lg transition ${
                                    isSaved
                                      ? 'bg-red-500 text-white hover:bg-red-600'
                                      : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                                  }`}
                                  title={isSaved ? 'Remove from wishlist' : 'Add to wishlist'}
                                >
                                  <Heart size={20} fill={isSaved ? 'currentColor' : 'none'} />
                                </button>
                              )}
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Legend */}
            <div className="mt-8 bg-blue-50 rounded-lg p-6">
              <h3 className="font-bold text-blue-900 mb-3">Comparison Legend</h3>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 bg-green-100 rounded"></div>
                  <span className="text-blue-800">Lowest Price - Best offer available</span>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-4 h-4 bg-blue-100 rounded"></div>
                  <span className="text-blue-800">Best Deal - Great price + rating combo</span>
                </div>
                <div className="flex items-center space-x-2">
                  <Check size={16} className="text-green-600" />
                  <span className="text-blue-800">In Stock - Available for purchase</span>
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Compare;
