import React from 'react';

const Banner = () => {
  return (
    <div className="relative bg-cover bg-center h-96 flex items-center justify-center" style={{ backgroundImage: `url('https://images.unsplash.com/photo-1414235077428-338989a2e8c0?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80')` }}>
      {/* Overlay for better text readability */}
      <div className="absolute inset-0 bg-black opacity-50"></div>
      
      {/* Content */}
      <div className="relative z-10 text-center text-white">
        <h1 className="text-4xl md:text-5xl font-bold mb-4 transition duration-300 ease-in-out hover:text-indigo-300">
          Welcome to Our Restaurant
        </h1>
        <p className="text-lg md:text-xl mb-6">
          Experience culinary excellence with our finest dishes
        </p>
        <a
          href="#reservations"
          className="inline-block bg-indigo-600 text-white py-3 px-6 rounded-md text-lg font-semibold transition duration-300 ease-in-out hover:bg-indigo-700 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        >
          Reserve a Table
        </a>
      </div>
    </div>
  );
};

export default Banner;
