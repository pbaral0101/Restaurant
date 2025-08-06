import React, { useEffect, useState } from 'react';

const Api = () => {
  const [foods, setFoods] = useState([]);

  useEffect(() => {
    fetch('https://www.themealdb.com/api/json/v1/1/search.php?s=chicken')
      .then((response) => response.json())
      .then((data) => setFoods(data.meals || [])) // Extract meals array, default to empty array if null
      .catch((error) => console.log('Error fetching posts:', error));
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 p-6">
  <h1 className="bg-amber-200 text-4xl font-bold text-center text-gray-800 py-4 mb-8 rounded-lg shadow-md">
    RECIPE
  </h1>
  {foods.length === 0 ? (
    <p className="text-center text-gray-500 text-lg">Loading recipes...</p>
  ) : (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 max-w-6xl mx-auto">
      {foods.map((food) => (
        <li
          key={food.idMeal}
          className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300"
        >
            <li>{food.strArea}</li>
          <img
            src={food.strMealThumb}
            alt={food.strMeal}
            className="w-full h-48 object-cover"
          />
          <div className="p-4">
            <h2 className="text-xl font-semibold text-gray-800 truncate">
              {food.strMeal}
            </h2>
            <a href={food.strYoutube} target='_blank'>youtube</a>
          </div>
        </li>
      ))}
    </ul>
  )}
</div>
  );
};

export default Api;