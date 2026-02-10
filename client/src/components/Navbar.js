import React, { useState, useContext } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Heart, 
  LogOut, 
  Menu, 
  X, 
  ChevronDown,
  Tag,
  BarChart3,
  Bell,
  HelpCircle,
  Info,
  Users,
  LayoutDashboard,
  Search,
  ShoppingBag
} from 'lucide-react';
import { AuthContext } from '../context/AuthContext';

const Navbar = () => {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const dropdowns = [
    {
      id: 'explore',
      label: 'Explore',
      icon: Search,
      items: [
        { to: '/', label: 'Home', icon: Search },
        { to: '/deals', label: 'Deals & Offers', icon: Tag },
        { to: '/compare', label: 'Compare Products', icon: BarChart3 },
        { to: '/store-comparison', label: 'Store Comparison', icon: ShoppingBag },
      ]
    },
    {
      id: 'categories',
      label: 'Categories',
      icon: ChevronDown,
      items: [
        { to: '/category/mobiles', label: 'Mobiles', icon: ShoppingBag },
        { to: '/category/laptops', label: 'Laptops', icon: ShoppingBag },
        { to: '/category/headphones', label: 'Headphones', icon: ShoppingBag },
        { to: '/category/smartwatches', label: 'Smartwatches', icon: ShoppingBag },
        { to: '/category/appliances', label: 'Appliances', icon: ShoppingBag },
      ]
    },
    {
      id: 'tools',
      label: 'Tools',
      icon: ChevronDown,
      items: [
        { to: '/price-history', label: 'Price History', icon: BarChart3 },
        { to: '/price-alert', label: 'Price Alerts', icon: Bell },
        { to: '/reviews', label: 'Reviews & Ratings', icon: Users },
      ]
    },
    {
      id: 'help',
      label: 'Help',
      icon: HelpCircle,
      items: [
        { to: '/about', label: 'About Us', icon: Info },
        { to: '/how-it-works', label: 'How It Works', icon: HelpCircle },
        { to: '/faq', label: 'FAQ', icon: HelpCircle },
        { to: '/contact', label: 'Contact Support', icon: Users },
      ]
    }
  ];

  return (
    <nav className="bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 
                    sticky top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">

          {/* LOGO */}
          <Link
            to="/"
            className="text-2xl font-bold text-white tracking-wide"
          >
            ShopSmart
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-1">
            {/* Dropdown Menus */}
            {dropdowns.map((dropdown) => (
              <div 
                key={dropdown.id}
                className="relative"
                onMouseEnter={() => setOpenDropdown(dropdown.id)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <button className="flex items-center gap-1 text-white/90 
                                 hover:text-white px-3 py-2 rounded-lg
                                 hover:bg-white/10 transition font-medium">
                  {dropdown.label}
                  <ChevronDown size={16} />
                </button>
                
                {openDropdown === dropdown.id && (
                  <div className="absolute top-full left-0 mt-1 w-56 bg-white rounded-lg shadow-xl py-2 z-50">
                    {dropdown.items.map((item) => (
                      <Link
                        key={item.to}
                        to={item.to}
                        className="flex items-center gap-3 px-4 py-2.5 text-gray-700
                                 hover:bg-blue-50 hover:text-blue-600 transition"
                      >
                        <item.icon size={18} />
                        <span className="font-medium">{item.label}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}

            {/* Admin Link (only for logged in users) */}
            {user && (
              <Link
                to="/admin"
                className="flex items-center gap-1 text-white/90 
                         hover:text-white px-3 py-2 rounded-lg
                         hover:bg-white/10 transition font-medium"
              >
                <LayoutDashboard size={18} />
                Admin
              </Link>
            )}

            {/* Divider */}
            <div className="w-px h-6 bg-white/30 mx-2"></div>

            {/* Auth Section */}
            {user ? (
              <div className="flex items-center space-x-3">
                <Link
                  to="/wishlist"
                  className="flex items-center gap-1 text-white/90 
                           hover:text-white px-3 py-2 rounded-lg
                           hover:bg-white/10 transition font-medium"
                >
                  <Heart size={18} />
                  Wishlist
                </Link>

                <Link
                  to="/profile"
                  className="text-white/90 hover:text-white px-3 py-2
                           font-medium transition"
                >
                  Hi, {user.name}
                </Link>

                <button
                  onClick={handleLogout}
                  className="flex items-center gap-1 bg-red-500 
                           hover:bg-red-600 text-white 
                           px-4 py-2 rounded-lg transition font-medium"
                >
                  <LogOut size={18} />
                  Logout
                </button>
              </div>
            ) : (
              <div className="flex items-center space-x-3">
                <Link
                  to="/login"
                  className="text-white/90 hover:text-white 
                           font-medium transition px-3 py-2"
                >
                  Login
                </Link>

                <Link
                  to="/signup"
                  className="bg-white text-blue-600 
                           hover:bg-gray-100 
                           px-5 py-2 rounded-lg 
                           font-medium transition"
                >
                  Sign Up
                </Link>
              </div>
            )}
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-white p-2 rounded-lg hover:bg-white/10 transition"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-4 border-t border-white/20">
            <div className="space-y-2">
              <Link
                to="/"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block text-white/90 hover:text-white px-3 py-2
                         hover:bg-white/10 rounded-lg font-medium"
              >
                Home
              </Link>
              <Link
                to="/deals"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block text-white/90 hover:text-white px-3 py-2
                         hover:bg-white/10 rounded-lg font-medium"
              >
                Deals & Offers
              </Link>
              <Link
                to="/compare"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block text-white/90 hover:text-white px-3 py-2
                         hover:bg-white/10 rounded-lg font-medium"
              >
                Compare Products
              </Link>
              <Link
                to="/price-history"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block text-white/90 hover:text-white px-3 py-2
                         hover:bg-white/10 rounded-lg font-medium"
              >
                Price History
              </Link>
              <Link
                to="/price-alert"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block text-white/90 hover:text-white px-3 py-2
                         hover:bg-white/10 rounded-lg font-medium"
              >
                Price Alerts
              </Link>
              <Link
                to="/reviews"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block text-white/90 hover:text-white px-3 py-2
                         hover:bg-white/10 rounded-lg font-medium"
              >
                Reviews & Ratings
              </Link>
              <Link
                to="/store-comparison"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block text-white/90 hover:text-white px-3 py-2
                         hover:bg-white/10 rounded-lg font-medium"
              >
                Store Comparison
              </Link>
              <Link
                to="/about"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block text-white/90 hover:text-white px-3 py-2
                         hover:bg-white/10 rounded-lg font-medium"
              >
                About Us
              </Link>
              <Link
                to="/how-it-works"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block text-white/90 hover:text-white px-3 py-2
                         hover:bg-white/10 rounded-lg font-medium"
              >
                How It Works
              </Link>
              <Link
                to="/faq"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block text-white/90 hover:text-white px-3 py-2
                         hover:bg-white/10 rounded-lg font-medium"
              >
                FAQ
              </Link>
              <Link
                to="/contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="block text-white/90 hover:text-white px-3 py-2
                         hover:bg-white/10 rounded-lg font-medium"
              >
                Contact Support
              </Link>

              {user ? (
                <>
                  <div className="border-t border-white/20 my-2"></div>
                  <Link
                    to="/wishlist"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block text-white/90 hover:text-white px-3 py-2
                             hover:bg-white/10 rounded-lg font-medium"
                  >
                    Wishlist
                  </Link>
                  <Link
                    to="/profile"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block text-white/90 hover:text-white px-3 py-2
                             hover:bg-white/10 rounded-lg font-medium"
                  >
                    Profile
                  </Link>
                  <Link
                    to="/admin"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block text-white/90 hover:text-white px-3 py-2
                             hover:bg-white/10 rounded-lg font-medium"
                  >
                    Admin Dashboard
                  </Link>
                  <button
                    onClick={() => {
                      handleLogout();
                      setIsMobileMenuOpen(false);
                    }}
                    className="w-full text-left text-red-200 hover:text-white px-3 py-2
                             hover:bg-red-500/20 rounded-lg font-medium"
                  >
                    Logout
                  </button>
                </>
              ) : (
                <>
                  <div className="border-t border-white/20 my-2"></div>
                  <Link
                    to="/login"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block text-white/90 hover:text-white px-3 py-2
                             hover:bg-white/10 rounded-lg font-medium"
                  >
                    Login
                  </Link>
                  <Link
                    to="/signup"
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="block bg-white text-blue-600 px-3 py-2
                             rounded-lg font-medium text-center mt-2"
                  >
                    Sign Up
                  </Link>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
