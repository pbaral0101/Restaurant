
import React from 'react';

const Aboutp = () => {
  return (
    <div className="min-h-screen bg-gray-100 flex flex-col items-center">
      {/* Header Section */}
      <header className="w-full bg-amber-600 text-white py-6 text-center">
        <h1 className="text-4xl font-bold transition-transform duration-300 hover:scale-105">
          About Our Restaurant
        </h1>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto p-6">
        {/* Story Section */}
        <section className="mb-12">
          <h2 className="text-3xl font-semibold text-gray-800 mb-4 transition-colors duration-300 hover:text-amber-600">
            Our Story
          </h2>
          <p className="text-gray-600 leading-relaxed transition-all duration-300 hover:bg-gray-200 p-4 rounded-lg">
            Established in 2010, our restaurant has been a cornerstone of culinary excellence in the community. 
            We blend traditional recipes with modern innovation to craft dishes that delight the senses. 
            Our dedication to using fresh, locally-sourced ingredients ensures every meal is a celebration of flavor.
          </p>
        </section>

        {/* Mission Section */}
        <section className="mb-12">
          <h2 className="text-3xl font-semibold text-gray-800 mb-4 transition-colors duration-300 hover:text-amber-600">
            Our Mission
          </h2>
          <p className="text-gray-600 leading-relaxed transition-all duration-300 hover:bg-gray-200 p-4 rounded-lg">
            Our mission is to deliver an unforgettable dining experience through exceptional cuisine, warm hospitality, 
            and a welcoming atmosphere. We are committed to sustainability and making every guest feel like family.
          </p>
        </section>

        {/* Team Section */}
        <section className="mb-12">
          <h2 className="text-3xl font-semibold text-gray-800 mb-4 transition-colors duration-300 hover:text-amber-600">
            Meet Our Team
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Team Member 1 */}
            <div className="bg-white p-6 rounded-lg shadow-md transition-transform duration-300 hover:scale-105 hover:shadow-lg">
              <h3 className="text-xl font-medium text-gray-800">Chef Maria Gonzales</h3>
              <p className="text-gray-600">Head Chef</p>
              <p className="text-gray-600 mt-2">
                With over 20 years of experience, Chef Maria brings passion and creativity to every dish, 
                specializing in farm-to-table cuisine.
              </p>
            </div>
            {/* Team Member 2 */}
            <div className="bg-white p-6 rounded-lg shadow-md transition-transform duration-300 hover:scale-105 hover:shadow-lg">
              <h3 className="text-xl font-medium text-gray-800">John Patel</h3>
              <p className="text-gray-600">Restaurant Manager</p>
              <p className="text-gray-600 mt-2">
                John ensures every guest enjoys a seamless dining experience with his exceptional leadership 
                and dedication to hospitality.
              </p>
            </div>
          </div>
        </section>
      </main>

      {/* Footer Section */}
      <footer className="w-full bg-gray-800 text-white py-4 text-center">
        <p className="transition-colors duration-300 hover:text-amber-400">
          &copy; 2025 Our Restaurant. All rights reserved.
        </p>
      </footer>
    </div>
  );
};

export default Aboutp;

