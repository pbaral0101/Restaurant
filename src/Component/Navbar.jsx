import React from 'react';
import { Link } from 'react-router-dom';

const Navbar = () => {
  const navItems = [
    { name: 'Home', href: '/' },
    { name: 'Menu', href: '/menu' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' },
  ];

  return (
    <nav className="bg-gradient-to-r from-gray-800 to-gray-600 text-white fixed w-full top-0 z-50 shadow-lg">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0">
            <h1 className="text-2xl font-bold tracking-tight transition-transform duration-200 hover:scale-105 hover:text-gray-200">
              Karma Restro
            </h1>
          </div>
          <div className="flex space-x-8">
            {navItems.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className="text-lg font-medium relative group transition-colors duration-300 hover:text-gray-200"
              >
                {item.name}
                <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-gray-200 group-hover:w-full transition-all duration-300 ease-out"></span>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;