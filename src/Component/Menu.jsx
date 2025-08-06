import React from 'react';

const Menu = () => {
  const menuItems = [
    {
      category: 'Appetizers',
      items: [
        { name: 'Bruschetta', description: 'Toasted bread topped with fresh tomatoes, basil, and olive oil', price: '$8' },
        { name: 'Calamari Fritti', description: 'Crispy fried calamari served with marinara sauce', price: '$12' },
      ],
    },
    {
      category: 'Main Courses',
      items: [
        { name: 'Grilled Salmon', description: 'Fresh salmon fillet with lemon herb sauce', price: '$22' },
        { name: 'Pasta Primavera', description: 'Seasonal vegetables with linguine in a light cream sauce', price: '$18' },
      ],
    },
    {
      category: 'Desserts',
      items: [
        { name: 'Tiramisu', description: 'Classic Italian dessert with mascarpone and espresso', price: '$7' },
        { name: 'Cheesecake', description: 'Creamy New York-style cheesecake with berry compote', price: '$8' },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <h1 className="text-4xl font-bold text-center text-gray-800 mb-10">Restaurant Menu</h1>
      <div className="max-w-4xl mx-auto">
        {menuItems.map((category, index) => (
          <div key={index} className="mb-8">
            <h2 className="text-2xl font-semibold text-gray-700 mb-4">{category.category}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {category.items.map((item, itemIndex) => (
                <div
                  key={itemIndex}
                  className="p-4 bg-white rounded-lg shadow-md hover:shadow-lg hover:bg-gray-50 hover:scale-105 transform transition duration-300"
                >
                  <h3 className="text-lg font-medium text-gray-800">{item.name}</h3>
                  <p className="text-gray-600 text-sm mt-1">{item.description}</p>
                  <p className="text-gray-800 font-bold mt-2">{item.price}</p>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Menu;



