import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import DishCard from './DishCard';
import FilterSection from './FilterSection';

const Menu = () => {
  const navigate = useNavigate();
  const [dishes, setDishes] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [categories, setCategories] = useState([]);
  const [priceRange, setPriceRange] = useState('all');
  const [dietaryPreferences, setDietaryPreferences] = useState([]);

  const initializeSampleDishes = () => {
    const sampleDishes = [
      // Indian Cuisine
      {
        id: 1,
        name: 'Butter Chicken',
        category: 'Indian',
        price: 19.99,
        description: 'Tender chicken pieces in a rich, creamy tomato sauce with aromatic spices, served with naan bread.',
        image: 'https://images.pexels.com/photos/2474661/pexels-photo-2474661.jpeg',
        ingredients: ['Chicken', 'Tomatoes', 'Cream', 'Butter', 'Garam masala', 'Ginger', 'Garlic', 'Naan bread']
      },
      {
        id: 2,
        name: 'Vegetable Biryani',
        category: 'Indian',
        price: 16.99,
        description: 'Fragrant basmati rice cooked with mixed vegetables, saffron, and aromatic spices.',
        image: 'https://sandhyahariharan.co.uk/wp-content/uploads/2015/12/vegetable-biryani-1-of-3.jpg',
        ingredients: ['Basmati rice', 'Mixed vegetables', 'Saffron', 'Yogurt', 'Spices', 'Cashews', 'Raisins']
      },
      {
        id: 3,
        name: 'Palak Paneer',
        category: 'Indian',
        price: 15.99,
        description: 'Fresh spinach cooked with Indian cottage cheese in a creamy, spiced gravy.',
        image: 'https://www.marionskitchen.com/wp-content/uploads/2021/08/Paneer-Curry8278-1200x1500.jpg',
        ingredients: ['Spinach', 'Paneer', 'Cream', 'Onions', 'Tomatoes', 'Ginger', 'Garlic', 'Spices']
      },
      // Italian Cuisine
      {
        id: 4,
        name: 'Margherita Pizza',
        category: 'Italian',
        price: 14.99,
        description: 'Classic Neapolitan pizza with San Marzano tomatoes, fresh mozzarella, basil, and extra virgin olive oil.',
        image: 'https://images.pexels.com/photos/2147491/pexels-photo-2147491.jpeg',
        ingredients: ['Pizza dough', 'San Marzano tomatoes', 'Fresh mozzarella', 'Basil', 'Olive oil', 'Salt']
      },
      {
        id: 5,
        name: 'Fettuccine Alfredo',
        category: 'Italian',
        price: 17.99,
        description: 'Fresh fettuccine pasta tossed in a rich, creamy parmesan sauce with black pepper.',
        image: 'https://ohsnapmacros.com/wp-content/uploads/2023/04/instantpotfettuccinealfredo-12-1200x1800.jpg',
        ingredients: ['Fresh fettuccine', 'Heavy cream', 'Parmesan cheese', 'Butter', 'Black pepper', 'Parsley']
      },
      {
        id: 6,
        name: 'Risotto ai Funghi',
        category: 'Italian',
        price: 18.99,
        description: 'Creamy Arborio rice cooked with wild mushrooms, white wine, and parmesan cheese.',
        image: 'https://images.squarespace-cdn.com/content/v1/50106d5684aed4702b7242ed/1586960457052-Q6D241245NWYJQJQ34Q8/image-asset.jpeg',
        ingredients: ['Arborio rice', 'Wild mushrooms', 'White wine', 'Parmesan', 'Onion', 'Garlic', 'Vegetable stock']
      },
      // Chinese Cuisine
      {
        id: 7,
        name: 'Kung Pao Chicken',
        category: 'Chinese',
        price: 16.99,
        description: 'Stir-fried chicken with peanuts, vegetables, and chili peppers in a savory sauce.',
        image: 'https://www.kitchensanctuary.com/wp-content/uploads/2019/10/Kung-Pao-Chicken-square-FS-39-new.jpg',
        ingredients: ['Chicken', 'Peanuts', 'Bell peppers', 'Chili peppers', 'Soy sauce', 'Rice wine', 'Ginger', 'Garlic']
      },
      {
        id: 8,
        name: 'Vegetable Spring Rolls',
        category: 'Chinese',
        price: 8.99,
        description: 'Crispy spring rolls filled with fresh vegetables, served with sweet chili sauce.',
        image: 'https://d1mxd7n691o8sz.cloudfront.net/static/recipe/recipe/2023-12/Vegetable-Spring-Rolls-2-1-906001560ca545c8bc72baf473f230b4_thumbnail_170.jpeg',
        ingredients: ['Spring roll wrappers', 'Cabbage', 'Carrots', 'Bean sprouts', 'Mushrooms', 'Sweet chili sauce']
      },
      {
        id: 9,
        name: 'Mapo Tofu',
        category: 'Chinese',
        price: 14.99,
        description: 'Spicy Sichuan dish with soft tofu in a chili and bean-based sauce, topped with minced pork.',
        image: 'https://omnivorescookbook.com/wp-content/uploads/2022/05/220510_Mapo-Tofu_550-500x500.jpg',
        ingredients: ['Soft tofu', 'Ground pork', 'Sichuan peppercorns', 'Chili bean paste', 'Garlic', 'Ginger', 'Green onions']
      },
      // Desserts
      {
        id: 10,
        name: 'Gulab Jamun',
        category: 'Desserts',
        price: 6.99,
        description: 'Soft, melt-in-your-mouth milk dumplings soaked in rose-flavored sugar syrup.',
        image: 'https://almondhouse.com/cdn/shop/files/1_IMG_9491_1e1968b7-b144-49ba-a4ed-2659e95a3bcb.jpg?v=1703680462',
        ingredients: ['Milk powder', 'Flour', 'Ghee', 'Sugar', 'Rose water', 'Cardamom', 'Saffron']
      },
      {
        id: 11,
        name: 'Tiramisu',
        category: 'Desserts',
        price: 8.99,
        description: 'Classic Italian dessert with layers of coffee-soaked ladyfingers and mascarpone cream.',
        image: 'https://staticcookist.akamaized.net/wp-content/uploads/sites/22/2024/09/THUMB-VIDEO-2_rev1-56.jpeg',
        ingredients: ['Ladyfingers', 'Mascarpone cheese', 'Espresso', 'Cocoa powder', 'Eggs', 'Sugar']
      },
      {
        id: 12,
        name: 'Mango Pudding',
        category: 'Desserts',
        price: 7.99,
        description: 'Creamy Hong Kong-style mango pudding served with fresh mango pieces.',
        image: 'https://www.yummytummyaarthi.com/wp-content/uploads/2012/05/mango-pudding-1-.jpg',
        ingredients: ['Mango puree', 'Cream', 'Gelatin', 'Sugar', 'Fresh mango', 'Whipped cream']
      }
    ];
    localStorage.setItem('dishes', JSON.stringify(sampleDishes));
    return sampleDishes;
  };

  useEffect(() => {
    let savedDishes = JSON.parse(localStorage.getItem('dishes'));
    if (!savedDishes || savedDishes.length === 0) {
      savedDishes = initializeSampleDishes();
    }
    setDishes(savedDishes);
    
    const uniqueCategories = ['all', ...new Set(savedDishes.map(dish => dish.category))];
    setCategories(uniqueCategories);
  }, []);

  const handleFilterChange = (type, value) => {
    if (type === 'price') {
      setPriceRange(value);
    } else if (type === 'dietary') {
      setDietaryPreferences(prev => {
        if (prev.includes(value)) {
          return prev.filter(p => p !== value);
        } else {
          return [...prev, value];
        }
      });
    }
  };

  const filterDishes = () => {
    return dishes.filter(dish => {
      // Category filter
      if (selectedCategory !== 'all' && dish.category !== selectedCategory) {
        return false;
      }

      // Price range filter
      if (priceRange !== 'all') {
        const price = dish.price;
        switch (priceRange) {
          case 'budget':
            if (price >= 15) return false;
            break;
          case 'medium':
            if (price < 15 || price > 25) return false;
            break;
          case 'premium':
            if (price <= 25) return false;
            break;
        }
      }

      // Dietary preferences filter
      if (dietaryPreferences.length > 0) {
        const ingredients = dish.ingredients.map(ing => ing.toLowerCase());
        const isVegetarian = !ingredients.some(ing => 
          ['chicken', 'meat', 'pork', 'beef', 'fish', 'seafood'].includes(ing)
        );
        const isVegan = isVegetarian && !ingredients.some(ing => 
          ['cheese', 'butter', 'cream', 'milk', 'egg'].includes(ing)
        );
        const isGlutenFree = !ingredients.some(ing => 
          ['wheat', 'flour', 'bread', 'pasta'].includes(ing)
        );
        const isSpicy = ingredients.some(ing => 
          ['chili', 'pepper', 'spicy'].includes(ing)
        );

        if (dietaryPreferences.includes('Vegetarian') && !isVegetarian) return false;
        if (dietaryPreferences.includes('Vegan') && !isVegan) return false;
        if (dietaryPreferences.includes('Gluten-Free') && !isGlutenFree) return false;
        if (dietaryPreferences.includes('Spicy') && !isSpicy) return false;
      }

      return true;
    });
  };

  const filteredDishes = filterDishes();

  const handleDishClick = (dishId) => {
    navigate(`/dish/${dishId}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      <div className="container mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h1 className="text-5xl font-bold text-gray-800 mb-4">Our Menu</h1>
          <p className="text-xl text-gray-600">Discover our exquisite selection of dishes from around the world</p>
        </div>
        
        <FilterSection 
          categories={categories}
          selectedCategory={selectedCategory}
          onCategoryChange={setSelectedCategory}
          onFilterChange={handleFilterChange}
          priceRange={priceRange}
          dietaryPreferences={dietaryPreferences}
        />
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredDishes.map(dish => (
            <div 
              key={dish.id}
              onClick={() => handleDishClick(dish.id)}
              className="transform transition duration-300 hover:scale-105 cursor-pointer"
            >
              <DishCard dish={dish} />
            </div>
          ))}
        </div>

        {filteredDishes.length === 0 && (
          <div className="text-center py-12">
            <p className="text-2xl text-gray-600">No dishes found matching your criteria.</p>
            <p className="text-gray-500 mt-2">Please try adjusting your filters or check back later.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Menu; 