import React, { useState } from 'react';
import { Search, Database, Zap, Shield, Code, Globe, Clock, AlertCircle, CheckCircle, ArrowRight, Play, Pause, RotateCw } from 'lucide-react';

const HowItWorks = () => {
  const [activeStep, setActiveStep] = useState(0);

  const steps = [
    {
      id: 1,
      title: 'Data Collection',
      icon: Database,
      description: 'Our automated scrapers continuously collect pricing data from multiple e-commerce platforms.',
      details: [
        'Web scrapers run every 30 minutes',
        'Extract product names, prices, and specifications',
        'Monitor Amazon, Flipkart, Croma, Reliance Digital, and Samsung Store',
        'Handle anti-scraping measures and rate limits'
      ],
      tech: ['Python', 'Selenium', 'BeautifulSoup', 'Scrapy']
    },
    {
      id: 2,
      title: 'Data Processing',
      icon: Code,
      description: 'Raw data is cleaned, normalized, and standardized to ensure consistency across platforms.',
      details: [
        'Remove duplicates and irrelevant products',
        'Standardize product names and specifications',
        'Convert prices to common currency format',
        'Validate data quality and accuracy'
      ],
      tech: ['Node.js', 'MongoDB', 'Redis', 'Express.js']
    },
    {
      id: 3,
      title: 'Price Comparison',
      icon: Search,
      description: 'Our intelligent comparison engine analyzes prices and identifies the best deals for users.',
      details: [
        'Compare prices across all platforms',
        'Calculate total cost including shipping and taxes',
        'Identify price drops and special offers',
        'Rank products by value for money'
      ],
      tech: ['React', 'JavaScript', 'REST APIs', 'WebSocket']
    },
    {
      id: 4,
      title: 'Real-time Updates',
      icon: Zap,
      description: 'Users receive instant notifications about price changes and new deals.',
      details: [
        'Push notifications for price drops',
        'Email alerts for target prices',
        'WhatsApp notifications for urgent deals',
        'Real-time dashboard updates'
      ],
      tech: ['WebSocket', 'Email Service', 'SMS Gateway', 'Push Notifications']
    }
  ];

  const architecture = [
    {
      layer: 'Frontend',
      components: ['React Components', 'User Interface', 'Search & Filters', 'Comparison Tables'],
      color: 'bg-blue-500'
    },
    {
      layer: 'Backend API',
      components: ['REST Endpoints', 'Authentication', 'Data Processing', 'Business Logic'],
      color: 'bg-green-500'
    },
    {
      layer: 'Data Layer',
      components: ['MongoDB', 'Redis Cache', 'Price History', 'User Data'],
      color: 'bg-purple-500'
    },
    {
      layer: 'Scraping Layer',
      components: ['Web Scrapers', 'Data Extractors', 'Rate Limiting', 'Error Handling'],
      color: 'bg-orange-500'
    }
  ];

  const features = [
    {
      icon: Clock,
      title: 'Real-time Updates',
      description: 'Prices are updated every 30 minutes to ensure you get the latest information.'
    },
    {
      icon: Shield,
      title: 'Secure & Private',
      description: 'Your data is encrypted and we never share your personal information with third parties.'
    },
    {
      icon: Globe,
      title: 'Multi-Platform',
      description: 'We aggregate data from 5+ major e-commerce platforms for comprehensive comparison.'
    },
    {
      icon: Zap,
      title: 'Lightning Fast',
      description: 'Our optimized algorithms deliver results in milliseconds, not seconds.'
    }
  ];

  const workflow = [
    {
      title: 'User Searches',
      description: 'User enters product name or category',
      duration: 'Instant'
    },
    {
      title: 'API Request',
      description: 'Frontend sends request to backend API',
      duration: '50ms'
    },
    {
      title: 'Database Query',
      description: 'Backend queries MongoDB for matching products',
      duration: '100ms'
    },
    {
      title: 'Price Comparison',
      description: 'System compares prices across platforms',
      duration: '200ms'
    },
    {
      title: 'Response Sent',
      description: 'Results formatted and sent to frontend',
      duration: '50ms'
    },
    {
      title: 'Display Results',
      description: 'User sees comparison results',
      duration: 'Instant'
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      
      <div className="bg-gradient-to-r from-teal-600 to-cyan-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-6">How ShopSmart Works</h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto mb-8">
              Discover the technology behind our intelligent price comparison platform and how we help you save money on every purchase.
            </p>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Process</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              From data collection to delivering insights, here's how our platform works
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="space-y-4">
              {steps.map((step, index) => {
                const Icon = step.icon;
                return (
                  <div
                    key={step.id}
                    onClick={() => setActiveStep(index)}
                    className={`bg-white rounded-xl shadow-sm p-6 cursor-pointer transition-all ${
                      activeStep === index ? 'ring-2 ring-blue-500 shadow-lg' : 'hover:shadow-md'
                    }`}
                  >
                    <div className="flex items-start gap-4">
                      <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${
                        activeStep === index ? 'bg-blue-600' : 'bg-gray-100'
                      }`}>
                        <Icon className={activeStep === index ? 'text-white' : 'text-gray-600'} size={24} />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">{step.title}</h3>
                        <p className="text-gray-600 mb-3">{step.description}</p>
                        <div className="flex flex-wrap gap-2">
                          {step.tech.map((tech, techIndex) => (
                            <span key={techIndex} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                              {tech}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="bg-white rounded-xl shadow-sm p-8">
              <div className="mb-6">
                <div className="flex items-center gap-3 mb-4">
                  {(() => {
                    const Icon = steps[activeStep].icon;
                    return <Icon className="text-blue-600" size={32} />;
                  })()}
                  <h3 className="text-2xl font-bold text-gray-900">{steps[activeStep].title}</h3>
                </div>
                <p className="text-gray-600 mb-6">{steps[activeStep].description}</p>
              </div>

              <div className="space-y-3">
                <h4 className="font-semibold text-gray-900 mb-3">Key Features:</h4>
                {steps[activeStep].details.map((detail, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <CheckCircle className="text-green-500 mt-0.5" size={20} />
                    <span className="text-gray-700">{detail}</span>
                  </div>
                ))}
              </div>

              <div className="mt-8 flex items-center justify-between">
                <button
                  onClick={() => setActiveStep(Math.max(0, activeStep - 1))}
                  disabled={activeStep === 0}
                  className="flex items-center gap-2 px-4 py-2 text-gray-600 hover:text-gray-900 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <ArrowRight className="rotate-180" size={16} />
                  Previous
                </button>
                <span className="text-sm text-gray-500">
                  Step {activeStep + 1} of {steps.length}
                </span>
                <button
                  onClick={() => setActiveStep(Math.min(steps.length - 1, activeStep + 1))}
                  disabled={activeStep === steps.length - 1}
                  className="flex items-center gap-2 px-4 py-2 text-blue-600 hover:text-blue-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Next
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">System Architecture</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our platform is built with a scalable and robust architecture
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {architecture.map((layer, index) => (
              <div key={index} className="bg-white rounded-xl shadow-sm p-6">
                <div className={`w-12 h-12 ${layer.color} rounded-lg flex items-center justify-center mb-4`}>
                  <span className="text-white font-bold text-lg">{index + 1}</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-3">{layer.layer}</h3>
                <ul className="space-y-2">
                  {layer.components.map((component, compIndex) => (
                    <li key={compIndex} className="flex items-start gap-2">
                      <div className="w-2 h-2 bg-gray-300 rounded-full mt-1.5"></div>
                      <span className="text-sm text-gray-600">{component}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-16">
          <div className="bg-white rounded-xl shadow-sm p-8">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">Request Workflow</h2>
              <p className="text-gray-600">See how quickly we process your search requests</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-6 gap-4">
              {workflow.map((step, index) => (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <span className="text-blue-600 font-bold text-lg">{index + 1}</span>
                  </div>
                  <h4 className="font-semibold text-gray-900 mb-2">{step.title}</h4>
                  <p className="text-sm text-gray-600 mb-2">{step.description}</p>
                  <span className="text-xs bg-green-100 text-green-700 px-2 py-1 rounded-full">
                    {step.duration}
                  </span>
                  {index < workflow.length - 1 && (
                    <ArrowRight className="text-gray-400 mx-auto mt-3 hidden lg:block" size={20} />
                  )}
                </div>
              ))}
            </div>

            <div className="mt-8 text-center">
              <div className="inline-flex items-center gap-2 bg-blue-50 rounded-lg px-4 py-2">
                <Zap className="text-blue-600" size={20} />
                <span className="text-blue-900 font-medium">Total Response Time: ~400ms</span>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Key Features</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              What makes ShopSmart the best price comparison platform
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="text-center">
                  <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Icon className="text-blue-600" size={32} />
                  </div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              );
            })}
          </div>
        </div>

        <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-8 border border-blue-200">
          <div className="flex items-start gap-3">
            <AlertCircle className="text-blue-600 mt-1" size={20} />
            <div>
              <h3 className="font-semibold text-blue-900 mb-2">🔍 Behind the Scenes</h3>
              <ul className="text-blue-800 space-y-1 text-sm">
                <li>• Our scrapers process over 50,000 products every 30 minutes</li>
                <li>• Machine learning algorithms detect and filter fake reviews</li>
                <li>• Advanced caching ensures sub-second response times</li>
                <li>• 99.9% uptime guarantee with redundant systems</li>
                <li>• All data is encrypted and stored securely in compliance with privacy regulations</li>
              </ul>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default HowItWorks;
