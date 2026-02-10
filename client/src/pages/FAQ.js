import React, { useState } from 'react';
import { 
  ChevronDown, 
  ChevronUp, 
  HelpCircle, 
  Search,
  MessageCircle,
  Mail,
  ArrowRight
} from 'lucide-react';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'All Questions', count: 20 },
    { id: 'general', label: 'General', count: 5 },
    { id: 'pricing', label: 'Pricing & Data', count: 5 },
    { id: 'alerts', label: 'Price Alerts', count: 5 },
    { id: 'account', label: 'Account', count: 5 }
  ];

  const faqs = [
    // General
    {
      category: 'general',
      question: 'What is ShopSmart?',
      answer: 'ShopSmart is an intelligent price comparison platform that helps you make informed purchasing decisions by aggregating real-time pricing data from multiple e-commerce platforms like Amazon, Flipkart, Croma, Reliance Digital, and Samsung.'
    },
    {
      category: 'general',
      question: 'How does ShopSmart work?',
      answer: 'Our system uses advanced web scraping technology and APIs to collect product data from various e-commerce platforms. We normalize the data, compare prices in real-time, and present you with the best deals available. You can set price alerts, compare products side-by-side, and track price history.'
    },
    {
      category: 'general',
      question: 'Is ShopSmart free to use?',
      answer: 'Yes! ShopSmart is completely free for all users. You can search for products, compare prices, view price history, and set price alerts without any charges. We may introduce premium features in the future, but the core comparison service will always remain free.'
    },
    {
      category: 'general',
      question: 'Which e-commerce platforms do you support?',
      answer: 'Currently, we support major platforms including Amazon India, Flipkart, Croma, Reliance Digital, Samsung India, and Tata Cliq. We are constantly working to add more platforms to give you comprehensive price comparisons.'
    },
    {
      category: 'general',
      question: 'Is ShopSmart available as a mobile app?',
      answer: 'Currently, ShopSmart is available as a responsive web application that works perfectly on mobile browsers. We are planning to launch dedicated iOS and Android apps in the near future.'
    },

    // Pricing & Data
    {
      category: 'pricing',
      question: 'How often are prices updated?',
      answer: 'Our system updates prices every 30 minutes for most products. During major sale events like Big Billion Days or Prime Day, we increase the frequency to every 10-15 minutes to ensure you get the most accurate and current pricing information.'
    },
    {
      category: 'pricing',
      question: 'Are the prices shown accurate?',
      answer: 'We strive to provide 100% accurate pricing information. However, prices on e-commerce platforms can change rapidly. We recommend verifying the final price on the retailer\'s website before making a purchase. Our data accuracy is typically above 98%.'
    },
    {
      category: 'pricing',
      question: 'Do you include bank offers and discounts?',
      answer: 'Yes! We show base prices as well as applicable bank offers, card discounts, and promotional codes. Check the "Deals" page for current bank offers from HDFC, SBI, ICICI, and other major banks.'
    },
    {
      category: 'pricing',
      question: 'What is price history and how does it help?',
      answer: 'Price history shows how a product\'s price has changed over time (30/60/90 days). This helps you identify the best time to buy, understand price trends, and avoid purchasing when prices are at their peak.'
    },
    {
      category: 'pricing',
      question: 'How do you calculate the "Best Time to Buy"?',
      answer: 'Our algorithm analyzes historical price data, seasonal trends, upcoming sale events, and price volatility to suggest the optimal time for purchase. We consider factors like festival sales, clearance events, and typical discount periods.'
    },

    // Price Alerts
    {
      category: 'alerts',
      question: 'How do price alerts work?',
      answer: 'You can set a target price for any product, and we\'ll notify you via email or WhatsApp when the price drops to or below your target. Simply click "Set Price Alert" on any product page and enter your desired price.'
    },
    {
      category: 'alerts',
      question: 'How will I receive price drop notifications?',
      answer: 'We send notifications via email (default) and WhatsApp (optional). You can configure your notification preferences in your profile settings. Premium users can also receive SMS alerts.'
    },
    {
      category: 'alerts',
      question: 'Can I set multiple price alerts?',
      answer: 'Yes! You can set alerts for as many products as you want. Free users can set up to 10 active alerts, while premium users get unlimited alerts.'
    },
    {
      category: 'alerts',
      question: 'Will I get notified about stock availability?',
      answer: 'Yes, if a product goes out of stock, you can set a "Back in Stock" alert. We\'ll notify you as soon as the product becomes available again on any of the tracked platforms.'
    },
    {
      category: 'alerts',
      question: 'Can I pause or delete price alerts?',
      answer: 'Absolutely! You can manage all your active alerts from your profile dashboard. You can pause, edit, or delete any alert at any time.'
    },

    // Account
    {
      category: 'account',
      question: 'Do I need to create an account to use ShopSmart?',
      answer: 'No, you can browse and compare products without an account. However, you\'ll need to sign up to set price alerts, save products to your wishlist, and access personalized features.'
    },
    {
      category: 'account',
      question: 'How do I create an account?',
      answer: 'Click on "Sign Up" in the top right corner, enter your email and password, or use Google Sign-In for faster registration. The process takes less than a minute.'
    },
    {
      category: 'account',
      question: 'Is my personal information secure?',
      answer: 'Absolutely! We use industry-standard encryption (AES-256) for all data transmission and storage. We never share your personal information with third parties without your explicit consent. Read our Privacy Policy for more details.'
    },
    {
      category: 'account',
      question: 'How do I delete my account?',
      answer: 'Go to your Profile Settings, scroll to the bottom, and click "Delete Account." All your data will be permanently removed from our servers within 30 days as per our data retention policy.'
    },
    {
      category: 'account',
      question: 'Can I export my wishlist or price history?',
      answer: 'Yes! From your profile dashboard, you can export your saved products and price alert history as CSV or PDF files for your records.'
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  const filteredFAQs = faqs.filter(faq => {
    const matchesSearch = faq.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         faq.answer.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = activeCategory === 'all' || faq.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
          <div className="text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-4">Frequently Asked Questions</h1>
            <p className="text-xl text-white/90 max-w-2xl mx-auto mb-8">
              Find answers to common questions about ShopSmart, price tracking, and getting the best deals.
            </p>
            
            {/* Search Bar */}
            <div className="relative max-w-xl mx-auto">
              <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search for answers..."
                className="w-full pl-12 pr-4 py-4 rounded-xl text-gray-900 placeholder-gray-500 focus:outline-none focus:ring-4 focus:ring-white/30"
              />
            </div>
          </div>
        </div>
      </div>

      {/* Category Tabs */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 -mt-6">
        <div className="bg-white rounded-xl shadow-lg p-2 flex flex-wrap gap-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-lg text-sm font-medium transition
                ${activeCategory === cat.id 
                  ? 'bg-blue-600 text-white' 
                  : 'text-gray-600 hover:bg-gray-100'}`}
            >
              {cat.label}
              <span className={`ml-2 text-xs ${activeCategory === cat.id ? 'text-blue-200' : 'text-gray-400'}`}>
                ({cat.count})
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* FAQ List */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="space-y-4">
          {filteredFAQs.map((faq, index) => (
            <div 
              key={index}
              className="bg-white rounded-xl shadow-md overflow-hidden"
            >
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full px-6 py-5 text-left flex items-center justify-between hover:bg-gray-50 transition"
              >
                <span className="font-semibold text-gray-900 pr-4">{faq.question}</span>
                {openIndex === index ? (
                  <ChevronUp className="text-blue-600 flex-shrink-0" size={24} />
                ) : (
                  <ChevronDown className="text-gray-400 flex-shrink-0" size={24} />
                )}
              </button>
              
              {openIndex === index && (
                <div className="px-6 pb-5">
                  <div className="border-t pt-4">
                    <p className="text-gray-600 leading-relaxed">{faq.answer}</p>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        {filteredFAQs.length === 0 && (
          <div className="text-center py-12">
            <HelpCircle className="mx-auto text-gray-300 mb-4" size={48} />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No questions found</h3>
            <p className="text-gray-500">Try adjusting your search or category filter.</p>
          </div>
        )}
      </div>

      {/* Contact CTA */}
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        <div className="bg-gradient-to-r from-blue-600 to-indigo-600 rounded-xl p-8 text-white text-center">
          <MessageCircle className="mx-auto mb-4" size={48} />
          <h2 className="text-2xl font-bold mb-2">Still have questions?</h2>
          <p className="text-white/90 mb-6 max-w-xl mx-auto">
            Can not find the answer you are looking for? Our support team is here to help!
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a 
              href="/contact" 
              className="inline-flex items-center justify-center gap-2 bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-gray-100 transition"
            >
              Contact Support
              <ArrowRight size={18} />
            </a>
            <a 
              href="mailto:support@shopsmart.com" 
              className="inline-flex items-center justify-center gap-2 bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-800 transition"
            >
              <Mail size={18} />
              Email Us
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQ;
