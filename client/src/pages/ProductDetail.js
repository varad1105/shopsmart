import React, { useState, useEffect, useContext } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, ExternalLink, Heart, AlertCircle, Check, Star, TrendingDown } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';

const ProductDetail = () => {
  const { productId } = useParams();
  const navigate = useNavigate();
  const { user, token } = useContext(AuthContext);
  const [product, setProduct] = useState(null);
  const [relatedProducts, setRelatedProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    if (productId) {
      fetchProductDetail();
      if (user && token) {
        checkIfSaved();
      }
    }
  }, [productId, user, token]);

  const fetchProductDetail = async () => {
    try {
      setLoading(true);
      setError(null);
      // Since we don't have a dedicated product detail API, we'll use the search API to find the product
      const response = await fetch(`/search?query=${encodeURIComponent(productId)}`);
      
      if (!response.ok) {
        throw new Error('Product not found');
      }

      const data = await response.json();
      const found = data.results?.find(p => p.id === productId);
      if (found) {
        setProduct(found);
        // Set related products as other results
        setRelatedProducts(data.results?.filter(p => p.id !== productId).slice(0, 4) || []);
      } else {
        throw new Error('Product not found');
      }
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  const checkIfSaved = async () => {
    try {
      const response = await fetch('/products/saved', {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      if (response.ok) {
        const data = await response.json();
        setIsSaved(data.some((p) => p.productId === productId));
      }
    } catch (err) {
      console.error('Error checking saved status:', err);
    }
  };

  const handleSaveProduct = async () => {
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
        setIsSaved(true);
        alert('✓ Product added to wishlist!');
      } else {
        const data = await response.json();
        alert(data.message || 'Error saving product');
      }
    } catch (err) {
      console.error('Error saving product:', err);
      alert('Error saving product');
    }
  };

  const handleRemoveProduct = async () => {
    try {
      const response = await fetch(`/products/saved/${productId}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (response.ok) {
        setIsSaved(false);
        alert('Product removed from wishlist');
      }
    } catch (err) {
      console.error('Error removing product:', err);
      alert('Error removing product');
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-xl text-gray-600">Loading product details...</p>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="min-h-screen bg-gray-50 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 mb-8"
          >
            <ArrowLeft size={20} />
            <span>Back</span>
          </button>
          <div className="bg-red-50 border border-red-200 rounded-lg p-8 text-center">
            <AlertCircle className="mx-auto text-red-600 mb-4" size={48} />
            <h2 className="text-2xl font-bold text-red-900 mb-2">Product Not Found</h2>
            <p className="text-red-700">{error}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="flex items-center space-x-2 text-blue-600 hover:text-blue-700 mb-8"
        >
          <ArrowLeft size={20} />
          <span>Back to Results</span>
        </button>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {/* Product Image */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            <div className="bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg p-8 flex items-center justify-center min-h-96">
              {product.image ? (
                <img
                  src={product.image}
                  alt={product.name}
                  className="max-w-full max-h-80 object-contain"
                  onError={(e) => {
                    e.target.style.display = 'none';
                    e.target.parentElement.innerHTML = '<div class="text-center text-gray-500"><div class="text-6xl mb-2">📦</div><p>Image Not Available</p></div>';
                  }}
                />
              ) : (
                <div className="text-center text-gray-500">
                  <div className="text-6xl mb-2">📦</div>
                  <p>Image Not Available</p>
                </div>
              )}
            </div>
          </div>

          {/* Product Info */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            <div className="mb-6">
              <span className="inline-block bg-blue-100 text-blue-800 text-sm font-semibold px-4 py-2 rounded-full mb-4">
                {product.store}
              </span>
              <h1 className="text-3xl font-bold text-gray-900 mb-4">{product.name}</h1>
              
              {/* Price */}
              <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-6 rounded-lg mb-6">
                <p className="text-gray-600 text-sm mb-2">Price</p>
                <p className="text-4xl font-bold text-blue-600 mb-2">₹{product.price}</p>
                <div className="flex items-center space-x-2 text-green-600">
                  <TrendingDown size={20} />
                  <span className="font-medium">Best price available</span>
                </div>
              </div>

              {/* Rating */}
              {product.rating && (
                <div className="bg-yellow-50 p-4 rounded-lg mb-6">
                  <div className="flex items-center space-x-2">
                    <span className="text-2xl font-semibold text-yellow-500">{product.rating}</span>
                    <Star size={24} className="text-yellow-500 fill-current" />
                    <span className="text-gray-600">Customer Rating</span>
                  </div>
                </div>
              )}

              {/* Availability */}
              <div className="flex items-center space-x-2 mb-6">
                <Check size={20} className="text-green-600" />
                <span className="text-green-700 font-medium">In Stock - Ready to ship</span>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-4 mb-6">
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
                  className="flex-1 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition font-semibold flex items-center justify-center space-x-2"
                >
                  <span>Buy Now</span>
                  <ExternalLink size={20} />
                </a>
                {user && (
                  <button
                    onClick={isSaved ? handleRemoveProduct : handleSaveProduct}
                    className={`px-6 py-3 rounded-lg transition font-semibold flex items-center space-x-2 ${
                      isSaved
                        ? 'bg-red-500 text-white hover:bg-red-600'
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                  >
                    <Heart size={20} fill={isSaved ? 'currentColor' : 'none'} />
                    <span>{isSaved ? 'Saved' : 'Save'}</span>
                  </button>
                )}
              </div>
            </div>

            {/* Store Info */}
            <div className="border-t pt-6">
              <h3 className="font-bold text-gray-900 mb-3">Store Information</h3>
              <div className="space-y-2 text-sm">
                <p><span className="font-medium">Store:</span> {product.store}</p>
                {product.link && (
                  <p className="text-gray-600 break-all">
                    <span className="font-medium">Link:</span> {product.link}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Price History Placeholder */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Price History</h2>
          <div className="bg-gray-50 rounded-lg p-8 text-center">
            <div className="text-6xl mb-4">📈</div>
            <p className="text-gray-600 mb-2">Price history tracking coming soon!</p>
            <p className="text-gray-500 text-sm">We'll show you price trends over time to help you decide the best time to buy.</p>
          </div>
        </div>

        {/* Comparison Table */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Compare with Other Stores</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-100 border-b">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-bold text-gray-900">Store</th>
                  <th className="px-6 py-3 text-left text-sm font-bold text-gray-900">Price</th>
                  <th className="px-6 py-3 text-left text-sm font-bold text-gray-900">Rating</th>
                  <th className="px-6 py-3 text-center text-sm font-bold text-gray-900">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                <tr className="bg-green-50">
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-2">
                      <span className="font-medium">{product.store}</span>
                      <span className="inline-flex items-center px-2 py-1 rounded-full text-xs font-medium bg-green-100 text-green-800">
                        <TrendingDown size={12} className="mr-1" />
                        Lowest
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <p className="text-xl font-bold text-green-600">₹{product.price}</p>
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
                  <td className="px-6 py-4 text-center">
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
                      className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition inline-flex items-center space-x-2"
                    >
                      <span>Buy</span>
                      <ExternalLink size={16} />
                    </a>
                  </td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Similar Products */}
        {relatedProducts.length > 0 && (
          <div className="bg-white rounded-lg shadow-lg p-8">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Similar Products</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((item, index) => (
                <div
                  key={index}
                  onClick={() => navigate(`/product/${item.id}`)}
                  className="bg-gray-50 rounded-lg overflow-hidden hover:shadow-lg transition cursor-pointer"
                >
                  {item.image && (
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-full h-48 object-cover"
                    />
                  )}
                  <div className="p-4">
                    <h3 className="font-bold text-gray-900 line-clamp-2 mb-2">{item.name}</h3>
                    <div className="mb-3">
                      <span className="inline-block bg-blue-100 text-blue-800 text-xs font-semibold px-3 py-1 rounded-full">
                        {item.store}
                      </span>
                    </div>
                    <div className="mb-4">
                      <p className="text-2xl font-bold text-blue-600">₹{item.price}</p>
                    </div>
                    <div className="flex items-center justify-between">
                      {item.rating && (
                        <div className="flex items-center space-x-1">
                          <span className="text-yellow-500 font-semibold">{item.rating}</span>
                          <Star size={14} className="text-yellow-500 fill-current" />
                        </div>
                      )}
                      <span className="text-blue-600 text-sm font-medium hover:text-blue-700">View Details →</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetail;
