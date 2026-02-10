import React from 'react';
import { Code, Database, Globe, Shield, Zap, Users, Target, Award, Github, ExternalLink, Mail, Phone, MapPin } from 'lucide-react';

const AboutUs = () => {
  const features = [
    {
      icon: Code,
      title: 'Web Scraping Technology',
      description: 'Advanced web scraping algorithms that extract real-time pricing data from multiple e-commerce platforms.',
      technologies: ['Python', 'BeautifulSoup', 'Selenium', 'Scrapy']
    },
    {
      icon: Database,
      title: 'Data Normalization',
      description: 'Sophisticated data processing pipeline that normalizes and standardizes product information across platforms.',
      technologies: ['MongoDB', 'Redis', 'Node.js', 'Express.js']
    },
    {
      icon: Globe,
      title: 'Real-time Comparison',
      description: 'Lightning-fast comparison engine that processes thousands of products and delivers instant results.',
      technologies: ['React', 'JavaScript', 'REST APIs', 'WebSocket']
    },
    {
      icon: Shield,
      title: 'Secure & Reliable',
      description: 'Enterprise-grade security with encrypted data transmission and 99.9% uptime guarantee.',
      technologies: ['JWT', 'HTTPS', 'Cloudflare', 'Docker']
    }
  ];

  const teamMembers = [
    {
      name: 'Alex Chen',
      role: 'Lead Developer & Backend Architect',
      expertise: 'Web Scraping, API Development, Database Design',
      contribution: 'Built the core scraping infrastructure and data processing pipeline'
    },
    {
      name: 'Sarah Johnson',
      role: 'Frontend Developer & UI/UX Designer',
      expertise: 'React, Tailwind CSS, User Experience Design',
      contribution: 'Designed and implemented the responsive user interface'
    },
    {
      name: 'Mike Rodriguez',
      role: 'Full Stack Developer',
      expertise: 'MERN Stack, System Architecture, DevOps',
      contribution: 'Developed the comparison algorithm and system integration'
    },
    {
      name: 'Emily Wang',
      role: 'Data Scientist & Analyst',
      expertise: 'Machine Learning, Data Analysis, Price Prediction',
      contribution: 'Implemented price trend analysis and recommendation engine'
    }
  ];

  const techStack = {
    frontend: ['React', 'JavaScript', 'Tailwind CSS', 'Lucide Icons', 'React Router'],
    backend: ['Node.js', 'Express.js', 'MongoDB', 'Redis', 'JWT Authentication'],
    scraping: ['Python', 'BeautifulSoup', 'Selenium', 'Scrapy', 'Puppeteer'],
    deployment: ['Docker', 'Nginx', 'Cloudflare', 'GitHub Actions', 'Vercel']
  };

  const achievements = [
    { number: '50K+', label: 'Products Tracked' },
    { number: '5+', label: 'Platforms Integrated' },
    { number: '99.9%', label: 'Uptime' },
    { number: '24/7', label: 'Price Updates' }
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      
      <div className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="text-center">
            <h1 className="text-5xl font-bold mb-6">About ShopSmart</h1>
            <p className="text-xl text-white/90 max-w-3xl mx-auto mb-8">
              Your intelligent price comparison platform that helps you make informed purchasing decisions 
              by aggregating real-time data from multiple e-commerce platforms.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <div className="bg-white/20 backdrop-blur-sm rounded-lg px-6 py-3">
                <div className="text-2xl font-bold">Final Year Project</div>
                <div className="text-sm text-white/80">Computer Engineering</div>
              </div>
              <div className="bg-white/20 backdrop-blur-sm rounded-lg px-6 py-3">
                <div className="text-2xl font-bold">2024</div>
                <div className="text-sm text-white/80">Academic Year</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {achievements.map((achievement, index) => (
            <div key={index} className="text-center">
              <div className="text-4xl font-bold text-blue-600 mb-2">{achievement.number}</div>
              <div className="text-gray-600">{achievement.label}</div>
            </div>
          ))}
        </div>

        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Our Technology Stack</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Built with cutting-edge technologies to ensure reliability, scalability, and performance
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <div key={index} className="bg-white rounded-xl shadow-sm p-6 hover:shadow-lg transition-shadow">
                  <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-4">
                    <Icon className="text-blue-600" size={24} />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-900 mb-3">{feature.title}</h3>
                  <p className="text-gray-600 mb-4">{feature.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {feature.technologies.map((tech, techIndex) => (
                      <span key={techIndex} className="text-xs bg-gray-100 text-gray-700 px-2 py-1 rounded">
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">System Architecture</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              How our platform works behind the scenes to deliver accurate price comparisons
            </p>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Database className="text-blue-600" size={32} />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Data Collection</h3>
                <p className="text-sm text-gray-600">
                  Automated scrapers collect pricing data from Amazon, Flipkart, Croma, and other platforms
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Zap className="text-green-600" size={32} />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Data Processing</h3>
                <p className="text-sm text-gray-600">
                  Raw data is cleaned, normalized, and stored in our optimized database structure
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Target className="text-purple-600" size={32} />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Comparison Engine</h3>
                <p className="text-sm text-gray-600">
                  Advanced algorithms compare prices and identify the best deals across platforms
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-orange-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="text-orange-600" size={32} />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">User Interface</h3>
                <p className="text-sm text-gray-600">
                  Clean, responsive interface presents data in an easy-to-understand format
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Technical Specifications</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Detailed breakdown of our technology stack and implementation
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {Object.entries(techStack).map(([category, technologies]) => (
              <div key={category} className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-lg font-semibold text-gray-900 mb-4 capitalize">
                  {category.replace(/([A-Z])/g, ' $1').trim()}
                </h3>
                <div className="grid grid-cols-2 gap-3">
                  {technologies.map((tech, index) => (
                    <div key={index} className="flex items-center gap-2">
                      <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                      <span className="text-gray-700">{tech}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-16">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Development Team</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Meet the talented students who built this comprehensive price comparison platform
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {teamMembers.map((member, index) => (
              <div key={index} className="bg-white rounded-xl shadow-sm p-6">
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center text-white font-bold text-xl">
                    {member.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className="flex-1">
                    <h3 className="text-xl font-semibold text-gray-900 mb-1">{member.name}</h3>
                    <p className="text-blue-600 font-medium mb-2">{member.role}</p>
                    <p className="text-gray-600 text-sm mb-3">{member.expertise}</p>
                    <div className="bg-gray-50 rounded-lg p-3">
                      <p className="text-sm text-gray-700">
                        <span className="font-medium">Key Contribution:</span> {member.contribution}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mb-16">
          <div className="bg-gradient-to-r from-blue-50 to-indigo-50 rounded-xl p-8 border border-blue-200">
            <div className="text-center mb-8">
              <Award className="text-blue-600 mx-auto mb-4" size={48} />
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Project Highlights</h2>
              <p className="text-gray-600">Key features and innovations that make ShopSmart stand out</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="text-3xl font-bold text-blue-600 mb-2">Real-time Data</div>
                <p className="text-gray-600">Live price updates every 30 minutes from all major platforms</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-600 mb-2">Smart Alerts</div>
                <p className="text-gray-600">AI-powered price drop notifications and deal recommendations</p>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-600 mb-2">Comprehensive</div>
                <p className="text-gray-600">50,000+ products across 5+ major e-commerce platforms</p>
              </div>
            </div>
          </div>
        </div>

        <div className="bg-gray-900 text-white rounded-xl p-8">
          <div className="text-center mb-8">
            <h2 className="text-2xl font-bold mb-4">Open Source & Academic Project</h2>
            <p className="text-gray-300 mb-6">
              This project is developed as part of our Computer Engineering curriculum and is available for educational purposes.
            </p>
            <div className="flex justify-center gap-4">
              <a href="#" className="flex items-center gap-2 bg-white text-gray-900 px-6 py-3 rounded-lg hover:bg-gray-100 transition">
                <Github size={20} />
                View on GitHub
              </a>
              <a href="#" className="flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition">
                <ExternalLink size={20} />
                Live Demo
              </a>
            </div>
          </div>
          
          <div className="border-t border-gray-700 pt-8 mt-8">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
              <div>
                <Mail className="text-blue-400 mx-auto mb-2" size={20} />
                <p className="text-sm text-gray-400">contact@shopsmart.com</p>
              </div>
              <div>
                <Phone className="text-green-400 mx-auto mb-2" size={20} />
                <p className="text-sm text-gray-400">+91 98765 43210</p>
              </div>
              <div>
                <MapPin className="text-purple-400 mx-auto mb-2" size={20} />
                <p className="text-sm text-gray-400">Mumbai, India</p>
              </div>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default AboutUs;
