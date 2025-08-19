import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const AdminPanel = () => {
  const navigate = useNavigate();
  const [dishes, setDishes] = useState([]);
  const [categories, setCategories] = useState([]);

  useEffect(() => {
    const savedDishes = JSON.parse(localStorage.getItem('dishes')) || [];
    setDishes(savedDishes);
    const uniqueCategories = [...new Set(savedDishes.map(dish => dish.category))];
    setCategories(uniqueCategories);
  }, []);

  const handleDelete = (id) => {
    if (window.confirm('Are you sure you want to delete this dish?')) {
      const updatedDishes = dishes.filter(dish => dish.id !== id);
      setDishes(updatedDishes);
      localStorage.setItem('dishes', JSON.stringify(updatedDishes));
      alert('Dish deleted successfully!');
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="max-w-4xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-bold">Admin Panel</h1>
          <button
            onClick={() => navigate('/admin/add')}
            className="px-4 py-2 bg-blue-500 text-white rounded-md hover:bg-blue-600"
          >
            Add New Dish
          </button>
        </div>

        <div className="bg-white rounded-lg shadow">
          <div className="p-6">
            <h2 className="text-xl font-semibold mb-4">Manage Dishes</h2>
            <div className="space-y-4">
              {dishes.map(dish => (
                <div key={dish.id} className="bg-gray-50 p-4 rounded-lg">
                  <div className="flex justify-between items-start">
                    <div className="flex items-start space-x-4">
                      <img 
                        src={dish.image} 
                        alt={dish.name} 
                        className="w-20 h-20 object-cover rounded"
                      />
                      <div>
                        <h3 className="font-medium text-gray-900">{dish.name}</h3>
                        <p className="text-sm text-gray-500">{dish.category}</p>
                        <p className="text-sm font-medium">${dish.price}</p>
                        <p className="text-sm text-gray-600 mt-1 line-clamp-2">{dish.description}</p>
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      <button
                        onClick={() => navigate(`/admin/edit/${dish.id}`)}
                        className="px-3 py-1 bg-blue-500 text-white rounded-md hover:bg-blue-600 text-sm"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(dish.id)}
                        className="px-3 py-1 bg-red-500 text-white rounded-md hover:bg-red-600 text-sm"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminPanel; 