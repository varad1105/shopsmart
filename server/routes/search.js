const express = require('express');
const axios = require('axios');

const router = express.Router();

// Search products using SERP API
router.get('/', async (req, res) => {
  try {
    const { query } = req.query;

    if (!query) {
      return res.status(400).json({ message: 'Search query is required' });
    }

    const response = await axios.get('https://serpapi.com/search', {
      params: {
        q: query,
        engine: 'google_shopping',
        google_domain: 'google.co.in',
        gl: 'in',
        hl: 'en',
        api_key: process.env.SERP_API_KEY,
      },
    });

    const products = response.data.shopping_results || [];

    if (products.length === 0) {
      return res.status(404).json({ message: 'No products found' });
    }

    // Format results with proper price handling
    const formattedProducts = products.slice(0, 10).map((product) => {
      // Extract price and currency info
      let price = product.price || '0';
      let currency = product.currency || 'INR';
      
      // If price contains currency symbol, extract just the number
      if (typeof price === 'string') {
        price = price.replace(/[^\d.]/g, '');
      }
      
      // Convert to number
      let numPrice = parseFloat(price) || 0;
      
      // Only convert if currency is USD (1 USD ≈ 83 INR)
      if (currency && currency.toUpperCase() === 'USD' && numPrice > 0) {
        numPrice = Math.round(numPrice * 83);
      }
      
      return {
        id: product.product_id,
        name: product.title,
        price: numPrice.toString(),
        image: product.image || product.thumbnail,
        link: product.link,
        store: product.source || 'Unknown',
        rating: product.rating,
      };
    });

    res.json({
      query,
      results: formattedProducts,
      totalResults: products.length,
    });
  } catch (error) {
    console.error('Search error:', error.message);
    res.status(500).json({ message: 'Search failed', error: error.message });
  }
});

module.exports = router;
