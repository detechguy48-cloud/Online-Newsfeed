import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Search, Menu, X, Moon, Sun, User } from 'lucide-react';
import { useTheme } from '../../hooks/useTheme';
const CATEGORIES = [
'World',
'Business',
'Technology',
'Politics',
'Health',
'Entertainment'];

export function Header() {
  const { theme, toggleTheme } = useTheme();
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  // Close mobile menu on route change
  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);
  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-surface-light/95 dark:bg-surface-dark/95 backdrop-blur-md border-b border-border-light dark:border-border-dark shadow-sm' : 'bg-surface-light dark:bg-surface-dark border-b border-border-light dark:border-border-dark'}`}>
      
      {/* Top Bar - Logo & Utilities */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Mobile Menu Button */}
          <button
            className="md:hidden p-2 -ml-2 text-primary-600 dark:text-gray-300"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            
            {mobileMenuOpen ?
            <X className="w-6 h-6" /> :

            <Menu className="w-6 h-6" />
            }
          </button>

          {/* Logo */}
          <Link to="/" className="flex-shrink-0 flex items-center">
            <span className="font-serif text-3xl font-bold tracking-tighter text-primary-900 dark:text-white">
              Pulse<span className="text-accent">Today</span>
            </span>
          </Link>

          {/* Desktop Utilities */}
          <div className="hidden md:flex items-center space-x-6">
            <div className="relative group">
              <input
                type="text"
                placeholder="Search news..."
                className="w-64 pl-10 pr-4 py-2 rounded-full bg-gray-100 dark:bg-primary-800 border-transparent focus:bg-white dark:focus:bg-primary-900 focus:border-accent focus:ring-1 focus:ring-accent text-sm transition-all duration-200 outline-none" />
              
              <Search className="w-4 h-4 absolute left-4 top-1/2 -translate-y-1/2 text-gray-400 group-focus-within:text-accent" />
            </div>

            <button
              onClick={toggleTheme}
              className="p-2 rounded-full hover:bg-gray-100 dark:hover:bg-primary-800 transition-colors text-primary-600 dark:text-gray-300"
              aria-label="Toggle theme">
              
              {theme === 'dark' ?
              <Sun className="w-5 h-5" /> :

              <Moon className="w-5 h-5" />
              }
            </button>

            <button className="flex items-center space-x-2 text-sm font-medium text-primary-600 dark:text-gray-300 hover:text-accent dark:hover:text-accent transition-colors">
              <User className="w-5 h-5" />
              <span>Sign In</span>
            </button>
          </div>

          {/* Mobile Utilities */}
          <div className="flex md:hidden items-center space-x-4">
            <button
              onClick={toggleTheme}
              className="text-primary-600 dark:text-gray-300">
              
              {theme === 'dark' ?
              <Sun className="w-5 h-5" /> :

              <Moon className="w-5 h-5" />
              }
            </button>
            <Search className="w-5 h-5 text-primary-600 dark:text-gray-300" />
          </div>
        </div>
      </div>

      {/* Desktop Navigation */}
      <nav className="hidden md:block border-t border-border-light dark:border-border-dark">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <ul className="flex space-x-8 h-12 items-center overflow-x-auto scrollbar-hide">
            <li>
              <Link
                to="/"
                className={`text-sm font-medium whitespace-nowrap transition-colors hover:text-accent ${location.pathname === '/' ? 'text-accent border-b-2 border-accent py-3.5' : 'text-primary-600 dark:text-gray-400'}`}>
                
                Top Stories
              </Link>
            </li>
            {CATEGORIES.map((category) =>
            <li key={category}>
                <Link
                to={`/category/${category.toLowerCase()}`}
                className={`text-sm font-medium whitespace-nowrap transition-colors hover:text-accent ${location.pathname === `/category/${category.toLowerCase()}` ? 'text-accent border-b-2 border-accent py-3.5' : 'text-primary-600 dark:text-gray-400'}`}>
                
                  {category}
                </Link>
              </li>
            )}
            <li>
              <Link
                to="/about"
                className={`text-sm font-medium whitespace-nowrap transition-colors hover:text-accent ${location.pathname === '/about' ? 'text-accent border-b-2 border-accent py-3.5' : 'text-primary-600 dark:text-gray-400'}`}>
                
                About
              </Link>
            </li>
          </ul>
        </div>
      </nav>

      {/* Mobile Navigation Menu */}
      {mobileMenuOpen &&
      <div className="md:hidden absolute top-full left-0 w-full bg-surface-light dark:bg-surface-dark border-b border-border-light dark:border-border-dark shadow-lg">
          <div className="px-4 pt-2 pb-4 space-y-1">
            <Link
            to="/"
            className="block px-3 py-2 rounded-md text-base font-medium text-primary-900 dark:text-white hover:bg-gray-50 dark:hover:bg-primary-800">
            
              Top Stories
            </Link>
            {CATEGORIES.map((category) =>
          <Link
            key={category}
            to={`/category/${category.toLowerCase()}`}
            className="block px-3 py-2 rounded-md text-base font-medium text-primary-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-primary-800">
            
                {category}
              </Link>
          )}
          </div>
        </div>
      }
    </header>);

}