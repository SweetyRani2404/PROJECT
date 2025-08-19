import React, { useState } from 'react';

const FilterSection = ({ 
  categories, 
  selectedCategory, 
  onCategoryChange,
  onFilterChange,
  priceRange,
  dietaryPreferences
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const handlePriceChange = (e) => {
    onFilterChange('price', e.target.value);
  };

  const handleDietaryChange = (preference) => {
    onFilterChange('dietary', preference);
  };

  return (
    <div className="bg-white rounded-xl shadow-lg p-4 mb-8">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-lg font-semibold text-gray-800">Filter Options</h2>
        <button
          onClick={() => setIsExpanded(!isExpanded)}
          className="text-indigo-600 hover:text-indigo-800 transition duration-300 text-sm"
        >
          {isExpanded ? 'Hide Filters' : 'Show Filters'}
        </button>
      </div>

      <div className={`space-y-4 ${isExpanded ? 'block' : 'hidden'}`}>
        {/* Cuisine Type Filter */}
        <div>
          <h3 className="text-base font-medium text-gray-700 mb-2">Cuisine Type</h3>
          <div className="flex flex-wrap gap-3">
            {categories.map(category => (
              <button
                key={category}
                onClick={() => onCategoryChange(category)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category === 'all' ? 'All Dishes' : category}
              </button>
            ))}
          </div>
        </div>

        {/* Price Range Filter */}
        <div>
          <h3 className="text-base font-medium text-gray-700 mb-2">Price Range</h3>
          <div className="flex items-center space-x-4">
            <select
              value={priceRange}
              onChange={handlePriceChange}
              className="w-full max-w-xs rounded-lg border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
            >
              <option value="all">All Prices</option>
              <option value="budget">Under $15</option>
              <option value="medium">$15 - $25</option>
              <option value="premium">Over $25</option>
            </select>
          </div>
        </div>

        {/* Dietary Preferences */}
        <div>
          <h3 className="text-base font-medium text-gray-700 mb-2">Dietary Preferences</h3>
          <div className="flex flex-wrap gap-3">
            {['Vegetarian', 'Vegan', 'Gluten-Free', 'Spicy'].map(preference => (
              <button
                key={preference}
                onClick={() => handleDietaryChange(preference)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  dietaryPreferences.includes(preference)
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {preference}
              </button>
            ))}
          </div>
        </div>

        {/* Reset Filters */}
        <div className="pt-4 border-t border-gray-100">
          <button
            onClick={() => {
              onCategoryChange('all');
              onFilterChange('price', 'all');
              onFilterChange('dietary', []);
            }}
            className="text-indigo-600 hover:text-indigo-800 font-medium transition duration-300"
          >
            Reset All Filters
          </button>
        </div>
      </div>
    </div>
  );
};

export default FilterSection; 