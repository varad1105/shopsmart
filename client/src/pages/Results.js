import React, { useState, useEffect, useContext } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Heart, ExternalLink, AlertCircle, X, ChevronLeft, ChevronRight, BarChart3 } from 'lucide-react';
import { AuthContext } from '../context/AuthContext';

const Results = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [savedProducts, setSavedProducts] = useState([]);
  const [selectedStores, setSelectedStores] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [sortBy, setSortBy] = useState('relevance'); // relevance, price, rating
  const { user, token } = useContext(AuthContext);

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

      console.log('Saving product:', payload);

      const response = await fetch('/products/save', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(payload),
      });

      const data = await response.json();

      if (response.ok) {
        setSavedProducts([...savedProducts, product.id]);
        alert('✓ Product saved successfully!');
      } else {
        console.error('Save error response:', data);
        alert(data.message || 'Error saving product');
      }
    } catch (err) {
      console.error('Error saving product:', err);
      alert('Error saving product: ' + err.message);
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
        alert('Product removed from favorites');
      }
    } catch (err) {
      console.error('Error removing product:', err);
      alert('Error removing product');
    }
  };

  const getCheapestProduct = (filteredProducts) => {
    if (filteredProducts.length === 0) return null;
    return filteredProducts.reduce((min, product) => {
      const minPrice = parseFloat(min.price) || Infinity;
      const productPrice = parseFloat(product.price) || Infinity;
      return productPrice < minPrice ? product : min;
    });
  };

  const getUniqueStores = () => {
    return [...new Set(products.map((p) => p.store))].sort();
  };

  const toggleStore = (store) => {
    if (selectedStores.includes(store)) {
      setSelectedStores(selectedStores.filter((s) => s !== store));
    } else {
      setSelectedStores([...selectedStores, store]);
    }
  };

  const getFilteredProducts = () => {
    let filtered = selectedStores.length === 0 ? products : products.filter((p) => selectedStores.includes(p.store));
    
    // Apply sorting
    switch (sortBy) {
      case 'price':
        return filtered.sort((a, b) => parseFloat(a.price || 0) - parseFloat(b.price || 0));
      case 'rating':
        return filtered.sort((a, b) => (parseFloat(b.rating || 0) - parseFloat(a.rating || 0)));
      default:
        return filtered;
    }
  };

  const filteredProducts = getFilteredProducts();
  const cheapestProduct = getCheapestProduct(filteredProducts);
  const uniqueStores = getUniqueStores();

  if (loading) {
    return (
      <div className="min-h-screen flex justify-center items-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-xl text-gray-600">Searching for products...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-2">
          Search Results for "{query}"
        </h1>

        {error && (
          <div className="bg-red-50 border border-red-200 rounded-lg p-4 mb-8 flex items-center space-x-3">
            <AlertCircle className="text-red-600" size={24} />
            <div>
              <h3 className="font-bold text-red-900">Product Not Found</h3>
              <p className="text-red-700">{error}</p>
            </div>
          </div>
        )}

        {products.length > 0 && (
          <>
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
              <p className="text-gray-600 mb-4 sm:mb-0">
                Found {products.length} products
              </p>
              <button
                onClick={() => navigate(`/compare?query=${encodeURIComponent(query)}`)}
                className="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 transition flex items-center space-x-2"
              >
                <BarChart3 size={20} />
                <span>Compare All</span>
              </button>
            </div>

            {/* Website Filter */}
            <div className="bg-white rounded-lg shadow-md p-6 mb-8">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-4">
                <h2 className="text-lg font-bold text-gray-900 mb-2 sm:mb-0">Filter by Website</h2>
                <div className="flex items-center space-x-3">
                  <span className="text-sm text-gray-600">Sort by:</span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm"
                  >
                    <option value="relevance">Relevance</option>
                    <option value="price">Lowest Price</option>
                    <option value="rating">Highest Rating</option>
                  </select>
                </div>
              </div>
              <div className="flex flex-wrap gap-3">
                {uniqueStores.map((store) => (
                  <button
                    key={store}
                    onClick={() => toggleStore(store)}
                    className={`px-4 py-2 rounded-lg font-medium transition ${
                      selectedStores.includes(store)
                        ? 'bg-blue-600 text-white shadow-md'
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                  >
                    {store}
                  </button>
                ))}
              </div>
              {selectedStores.length > 0 && (
                <button
                  onClick={() => setSelectedStores([])}
                  className="mt-4 text-blue-600 hover:text-blue-700 font-medium text-sm flex items-center space-x-1"
                >
                  <X size={16} />
                  <span>Clear Filters</span>
                </button>
              )}
            </div>

            {/* Product Cards */}
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map((product, index) => {
                  const isCheapest =
                    cheapestProduct && product.id === cheapestProduct.id;
                  const isSaved = savedProducts.includes(product.id);

                  return (
                    <div
                      key={index}
                      onClick={() => setSelectedProduct(product)}
                      className={`bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition transform hover:scale-105 cursor-pointer ${
                        isCheapest ? 'ring-2 ring-green-500' : ''
                      }`}
                    >
                      {/* Product Image */}
                      <div className="relative h-56 bg-gradient-to-br from-gray-200 to-gray-300 overflow-hidden flex items-center justify-center">
                        {product.image ? (
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-contain p-2"
                            onError={(e) => {
                              e.target.style.display = 'none';
                              e.target.parentElement.innerHTML = '<div class="w-full h-full flex items-center justify-center text-gray-500 bg-gray-200"><span>📦 Image Not Available</span></div>';
                            }}
                          />
                        ) : (
                          <div className="text-center">
                            <div className="text-4xl mb-2">📦</div>
                            <p className="text-gray-500 text-sm">Image Not Available</p>
                          </div>
                        )}
                        {isCheapest && (
                          <div className="absolute top-3 right-3 bg-green-500 text-white px-3 py-1 rounded-full text-sm font-bold">
                            Cheapest
                          </div>
                        )}
                      </div>

                      {/* Card Content */}
                      <div className="p-4">
                        {/* Product Name */}
                        <h3 className="font-bold text-gray-900 line-clamp-2 mb-2 h-14">
                          {product.name}
                        </h3>

                        {/* Website Badge */}
                        <div className="mb-3">
                          <span className="inline-block bg-blue-100 text-blue-800 text-xs font-semibold px-3 py-1 rounded-full">
                            {product.store}
                          </span>
                        </div>

                        {/* Price */}
                        <div className="mb-3">
                          <p className="text-gray-600 text-sm">Price</p>
                          <p
                            className={`text-2xl font-bold ${
                              isCheapest ? 'text-green-600' : 'text-blue-600'
                            }`}
                          >
                            ₹{product.price}
                          </p>
                        </div>

                        {/* Rating */}
                        {product.rating && (
                          <div className="mb-4">
                            <p className="text-gray-600 text-sm">Rating</p>
                            <p className="text-yellow-500 font-semibold">
                              {product.rating} ⭐
                            </p>
                          </div>
                        )}

                        {/* Action Buttons */}
                        <div className="flex gap-2" onClick={(e) => e.stopPropagation()}>
                          <button
                            onClick={() => navigate(`/product/${product.id}`)}
                            className="flex-1 bg-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-300 transition font-medium flex items-center justify-center space-x-2 cursor-pointer"
                          >
                            <span>View Details</span>
                          </button>
                          <button
                            onClick={() =>
                              isSaved
                                ? handleRemoveProduct(product.id)
                                : handleSaveProduct(product)
                            }
                            className={`px-4 py-2 rounded-lg transition font-medium ${
                              isSaved
                                ? 'bg-red-500 text-white hover:bg-red-600'
                                : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                            }`}
                          >
                            <Heart
                              size={20}
                              fill={isSaved ? 'currentColor' : 'none'}
                            />
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="text-center py-12">
                <AlertCircle className="mx-auto text-gray-400 mb-4" size={48} />
                <p className="text-gray-600 text-lg">
                  No products found for the selected filters
                </p>
              </div>
            )}

            {/* Product Detail Modal */}
            {selectedProduct && (
              <div
                className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4"
                onClick={() => setSelectedProduct(null)}
              >
                <div
                  className="bg-white rounded-lg shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
                  onClick={(e) => e.stopPropagation()}
                >
                  {/* Close Button */}
                  <div className="sticky top-0 flex justify-end p-4 bg-white border-b">
                    <button
                      onClick={() => setSelectedProduct(null)}
                      className="text-gray-500 hover:text-gray-700 transition"
                    >
                      <X size={28} />
                    </button>
                  </div>

                  {/* Modal Content */}
                  <div className="p-6">
                    {/* Image Section */}
                    <div className="mb-6 bg-gradient-to-br from-gray-100 to-gray-200 rounded-lg p-6 flex items-center justify-center min-h-80">
                      {selectedProduct.image ? (
                        <img
                          src={selectedProduct.image}
                          alt={selectedProduct.name}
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

                    {/* Product Details */}
                    <div className="space-y-4">
                      {/* Title */}
                      <div>
                        <h2 className="text-3xl font-bold text-gray-900 mb-2">
                          {selectedProduct.name}
                        </h2>
                        <span className="inline-block bg-blue-100 text-blue-800 text-sm font-semibold px-4 py-2 rounded-full">
                          {selectedProduct.store}
                        </span>
                      </div>

                      {/* Price */}
                      <div className="bg-gradient-to-r from-blue-50 to-blue-100 p-4 rounded-lg">
                        <p className="text-gray-600 text-sm mb-1">Price</p>
                        <p className="text-4xl font-bold text-blue-600">
                          ₹{selectedProduct.price}
                        </p>
                      </div>

                      {/* Rating */}
                      {selectedProduct.rating && (
                        <div className="bg-yellow-50 p-4 rounded-lg">
                          <p className="text-gray-600 text-sm mb-1">Rating</p>
                          <p className="text-2xl font-semibold text-yellow-500">
                            {selectedProduct.rating} ⭐
                          </p>
                        </div>
                      )}

                      {/* Description */}
                      {selectedProduct.description && (
                        <div className="bg-gray-50 p-4 rounded-lg">
                          <p className="text-gray-600 text-sm font-semibold mb-2">Description</p>
                          <p className="text-gray-700 line-clamp-4">
                            {selectedProduct.description}
                          </p>
                        </div>
                      )}

                      {/* Link Status */}
                      <div className="bg-gray-50 p-4 rounded-lg">
                        <p className="text-gray-600 text-sm font-semibold mb-2">Store Link</p>
                        {selectedProduct.link ? (
                          <p className="text-gray-700 text-sm break-all">{selectedProduct.link}</p>
                        ) : (
                          <div className="flex items-center space-x-2 text-red-600">
                            <AlertCircle size={18} />
                            <span>Store link not available for this product</span>
                          </div>
                        )}
                      </div>

                      {/* Action Buttons */}
                      <div className="flex gap-3 pt-4">
                        <button
                          onClick={() => {
                            if (!selectedProduct.link) {
                              alert('Store link not available for this product');
                              return;
                            }
                            const url = selectedProduct.link.startsWith('http')
                              ? selectedProduct.link
                              : `https://${selectedProduct.link}`;
                            window.open(url, '_blank', 'noopener,noreferrer');
                          }}
                          className="flex-1 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition font-semibold flex items-center justify-center space-x-2"
                        >
                          <span>Buy Now</span>
                          <ExternalLink size={20} />
                        </button>
                        <button
                          onClick={() => {
                            const isSaved = savedProducts.includes(selectedProduct.id);
                            if (isSaved) {
                              handleRemoveProduct(selectedProduct.id);
                            } else {
                              handleSaveProduct(selectedProduct);
                            }
                          }}
                          className={`px-6 py-3 rounded-lg transition font-semibold flex items-center space-x-2 ${
                            savedProducts.includes(selectedProduct.id)
                              ? 'bg-red-500 text-white hover:bg-red-600'
                              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                          }`}
                        >
                          <Heart
                            size={20}
                            fill={savedProducts.includes(selectedProduct.id) ? 'currentColor' : 'none'}
                          />
                          <span>{savedProducts.includes(selectedProduct.id) ? 'Saved' : 'Save'}</span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default Results;
