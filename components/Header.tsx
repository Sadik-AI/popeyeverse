import React from 'react';
import type { Page } from '../types';

interface HeaderProps {
  setCurrentPage: (page: Page) => void;
}

const Header: React.FC<HeaderProps> = ({ setCurrentPage }) => {
  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-4 py-4 flex justify-between items-center">
        <div className="flex items-center space-x-2 cursor-pointer" onClick={() => setCurrentPage('home')}>
          <div className="w-8 h-8 bg-popeye-blue rounded-full flex items-center justify-center text-white font-bold text-lg">
            P
          </div>
          <h1 className="text-xl md:text-2xl font-bold text-gray-800">PopeyeVerse AI</h1>
        </div>
        <nav>
          <ul className="flex space-x-4 md:space-x-6">
            <li>
              <button
                onClick={() => setCurrentPage('home')}
                className="text-gray-600 hover:text-popeye-blue transition-colors duration-300 font-medium"
              >
                Home
              </button>
            </li>
            <li>
              <button
                onClick={() => setCurrentPage('about')}
                className="text-gray-600 hover:text-popeye-blue transition-colors duration-300 font-medium"
              >
                About
              </button>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
};

export default Header;