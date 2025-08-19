import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';

const DishDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [dish, setDish] = useState(null);

  useEffect(() => {
    // TODO: Fetch dish details from API or local storage
    const fetchDish = () => {
      const dishes = JSON.parse(localStorage.getItem('dishes')) || [];
      const foundDish = dishes.find(d => d.id === parseInt(id));
      setDish(foundDish);
    };

    fetchDish();
  }, [id]);

  if (!dish) {
    return (
      <div className="container mx-auto px-4 py-8">
        <p className="text-center text-gray-600">Dish not found</p>
        <button
          onClick={() => navigate('/')}
          className="mt-4 mx-auto block bg-blue-500 text-white px-4 py-2 rounded-md hover:bg-blue-600"
        >
          Back to Menu
        </button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg overflow-hidden">
        <img
          src={dish.image}
          alt={dish.name}
          className="w-full h-96 object-cover"
        />
        <div className="p-6">
          <div className="flex justify-between items-start mb-4">
            <h1 className="text-3xl font-bold text-gray-800">{dish.name}</h1>
            <span className="text-2xl font-bold text-green-600">${dish.price}</span>
          </div>
          <p className="text-gray-600 mb-2">Category: {dish.category}</p>
          <div className="mb-6">
            <h2 className="text-xl font-semibold mb-2">Description</h2>
            <p className="text-gray-700">{dish.description}</p>
          </div>
          {dish.ingredients && (
            <div className="mb-6">
              <h2 className="text-xl font-semibold mb-2">Ingredients</h2>
              <ul className="list-disc list-inside text-gray-700">
                {dish.ingredients.map((ingredient, index) => (
                  <li key={index}>{ingredient}</li>
                ))}
              </ul>
            </div>
          )}
          <button
            onClick={() => navigate('/')}
            className="bg-blue-500 text-white px-6 py-2 rounded-md hover:bg-blue-600 transition-colors duration-200"
          >
            Back to Menu
          </button>
        </div>
      </div>
    </div>
  );
};

export default DishDetails; 