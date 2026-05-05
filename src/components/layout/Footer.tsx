import React from 'react';
import { Link } from 'react-router-dom';
export function Footer() {
  return (
    <footer className="bg-primary text-white pt-16 pb-8 border-t border-primary-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div className="col-span-1 md:col-span-2">
            <Link to="/" className="inline-block mb-6">
              <span className="font-serif text-3xl font-bold tracking-tighter text-white">
                Pulse<span className="text-accent">Today</span>
              </span>
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed max-w-md">
              Delivering premium, data-driven journalism to millions globally.
              Unbiased reporting, deep analysis, and breaking news that matters.
            </p>
          </div>

          <div>
            <h4 className="font-serif font-semibold text-lg mb-4">Sections</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li>
                <Link
                  to="/category/world"
                  className="hover:text-white transition-colors">
                  
                  World
                </Link>
              </li>
              <li>
                <Link
                  to="/category/business"
                  className="hover:text-white transition-colors">
                  
                  Business
                </Link>
              </li>
              <li>
                <Link
                  to="/category/technology"
                  className="hover:text-white transition-colors">
                  
                  Technology
                </Link>
              </li>
              <li>
                <Link
                  to="/category/politics"
                  className="hover:text-white transition-colors">
                  
                  Politics
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="font-serif font-semibold text-lg mb-4">Company</h4>
            <ul className="space-y-3 text-sm text-gray-400">
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  About Us
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Careers
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Editorial Guidelines
                </a>
              </li>
              <li>
                <a href="#" className="hover:text-white transition-colors">
                  Contact
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-primary-800 flex flex-col md:flex-row justify-between items-center text-xs text-gray-500">
          <p>
            &copy; {new Date().getFullYear()} PulseToday Media. All rights
            reserved.
          </p>
          <div className="flex space-x-6 mt-4 md:mt-0">
            <a href="#" className="hover:text-white transition-colors">
              Privacy Policy
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Terms of Service
            </a>
            <a href="#" className="hover:text-white transition-colors">
              Cookie Settings
            </a>
          </div>
        </div>
      </div>
    </footer>);

}