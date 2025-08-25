import React, { useState } from 'react';
import { Search, MapPin, User, ShoppingCart, Menu, X, LogOut } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isUserMenuOpen, setIsUserMenuOpen] = useState(false);
  const { user, logout } = useAuth();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className="bg-white shadow-sm sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <Link to="/" className="text-2xl font-bold text-orange-500 hover:text-orange-600 transition-colors duration-200">
              Fired & iced
            </Link>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex space-x-8">
            <Link 
              to="/" 
              className={`transition-colors duration-200 ${isActive('/') ? 'text-orange-500 font-semibold' : 'text-gray-700 hover:text-orange-500'}`}
            >
              Home
            </Link>
            <Link 
              to="/restaurants" 
              className={`transition-colors duration-200 ${isActive('/restaurants') ? 'text-orange-500 font-semibold' : 'text-gray-700 hover:text-orange-500'}`}
            >
              Restaurants
            </Link>
            <Link 
              to="/deals" 
              className={`transition-colors duration-200 ${isActive('/deals') ? 'text-orange-500 font-semibold' : 'text-gray-700 hover:text-orange-500'}`}
            >
              Deals
            </Link>
            <Link 
              to="/contact" 
              className={`transition-colors duration-200 ${isActive('/contact') ? 'text-orange-500 font-semibold' : 'text-gray-700 hover:text-orange-500'}`}
            >
              Contact
            </Link>
          </nav>

          {/* Desktop Actions */}
          <div className="hidden md:flex items-center space-x-4">
            <Link 
              to="/location" 
              className="flex items-center space-x-1 text-gray-700 hover:text-orange-500 transition-colors duration-200"
            >
              <MapPin className="h-5 w-5" />
              <span>Location</span>
            </Link>
            
            {user ? (
              <div className="relative">
                <button 
                  onClick={() => setIsUserMenuOpen(!isUserMenuOpen)}
                  className="flex items-center space-x-2 text-gray-700 hover:text-orange-500 transition-colors duration-200"
                >
                  {user.avatar ? (
                    <img src={user.avatar} alt={user.name} className="w-8 h-8 rounded-full object-cover" />
                  ) : (
                    <User className="h-5 w-5" />
                  )}
                  <span className="max-w-24 truncate">{user.name}</span>
                </button>
                
                {isUserMenuOpen && (
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 py-2 z-50">
                    <Link 
                      to="/profile" 
                      className="block px-4 py-2 text-gray-700 hover:bg-orange-50 hover:text-orange-500 transition-colors duration-200"
                      onClick={() => setIsUserMenuOpen(false)}
                    >
                      Profile
                    </Link>
                    <button 
                      onClick={() => {
                        logout();
                        setIsUserMenuOpen(false);
                      }}
                      className="w-full text-left px-4 py-2 text-gray-700 hover:bg-orange-50 hover:text-orange-500 transition-colors duration-200 flex items-center"
                    >
                      <LogOut className="w-4 h-4 mr-2" />
                      Sign Out
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link 
                to="/signin" 
                className="flex items-center space-x-1 text-gray-700 hover:text-orange-500 transition-colors duration-200"
              >
                <User className="h-5 w-5" />
                <span>Sign In</span>
              </Link>
            )}
            
            <button className="relative p-2 text-gray-700 hover:text-orange-500 transition-colors duration-200">
              <ShoppingCart className="h-5 w-5" />
              <span className="absolute -top-1 -right-1 bg-orange-500 text-white rounded-full w-5 h-5 text-xs flex items-center justify-center">0</span>
            </button>
          </div>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden p-2"
          >
            {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {isMenuOpen && (
          <div className="md:hidden border-t border-gray-200">
            <nav className="py-4 space-y-2">
              <Link 
                to="/" 
                className={`block px-4 py-2 transition-colors duration-200 ${isActive('/') ? 'text-orange-500 font-semibold' : 'text-gray-700 hover:text-orange-500'}`}
                onClick={() => setIsMenuOpen(false)}
              >
                Home
              </Link>
              <Link 
                to="/restaurants" 
                className={`block px-4 py-2 transition-colors duration-200 ${isActive('/restaurants') ? 'text-orange-500 font-semibold' : 'text-gray-700 hover:text-orange-500'}`}
                onClick={() => setIsMenuOpen(false)}
              >
                Restaurants
              </Link>
              <Link 
                to="/deals" 
                className={`block px-4 py-2 transition-colors duration-200 ${isActive('/deals') ? 'text-orange-500 font-semibold' : 'text-gray-700 hover:text-orange-500'}`}
                onClick={() => setIsMenuOpen(false)}
              >
                Deals
              </Link>
              <Link 
                to="/contact" 
                className={`block px-4 py-2 transition-colors duration-200 ${isActive('/contact') ? 'text-orange-500 font-semibold' : 'text-gray-700 hover:text-orange-500'}`}
                onClick={() => setIsMenuOpen(false)}
              >
                Contact
              </Link>
              <div className="border-t border-gray-200 pt-2">
                <Link 
                  to="/location" 
                  className="block px-4 py-2 text-gray-700 hover:text-orange-500 transition-colors duration-200"
                  onClick={() => setIsMenuOpen(false)}
                >
                  <MapPin className="inline h-4 w-4 mr-2" />Location
                </Link>
                {user ? (
                  <>
                    <Link 
                      to="/profile" 
                      className="block px-4 py-2 text-gray-700 hover:text-orange-500 transition-colors duration-200"
                      onClick={() => setIsMenuOpen(false)}
                    >
                      <User className="inline h-4 w-4 mr-2" />Profile ({user.name})
                    </Link>
                    <button 
                      onClick={() => {
                        logout();
                        setIsMenuOpen(false);
                      }}
                      className="block w-full text-left px-4 py-2 text-gray-700 hover:text-orange-500 transition-colors duration-200"
                    >
                      <LogOut className="inline h-4 w-4 mr-2" />Sign Out
                    </button>
                  </>
                ) : (
                  <Link 
                    to="/signin" 
                    className="block px-4 py-2 text-gray-700 hover:text-orange-500 transition-colors duration-200"
                    onClick={() => setIsMenuOpen(false)}
                  >
                    <User className="inline h-4 w-4 mr-2" />Sign In
                  </Link>
                )}
                <a href="#" className="block px-4 py-2 text-gray-700 hover:text-orange-500 transition-colors duration-200">
                  <ShoppingCart className="inline h-4 w-4 mr-2" />Cart (0)
                </a>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};

export default Header;