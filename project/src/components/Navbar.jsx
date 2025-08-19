import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();
  const [isAdmin, setIsAdmin] = useState(localStorage.getItem('isAdmin') === 'true');

  const handleAdminLogin = () => {
    const password = prompt('Enter admin password:');
    if (password === 'admin123') { // In production, use a more secure method
      localStorage.setItem('isAdmin', 'true');
      setIsAdmin(true);
      navigate('/admin');
    } else {
      alert('Invalid password');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('isAdmin');
    setIsAdmin(false);
    navigate('/');
  };

  return (
    <nav className="bg-gradient-to-r from-orange-50 to-red-50 shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex justify-between items-center h-16">
          <Link to="/" className="flex items-center space-x-3">
            <div className="relative">
              {/* Main logo circle */}
              <div className="w-12 h-12 bg-gradient-to-br from-orange-400 via-red-500 to-orange-400 rounded-full flex items-center justify-center shadow-lg">
                {/* Inner decorative elements */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-8 h-8 border-2 border-orange-300/30 rounded-full"></div>
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-6 h-6 border-2 border-orange-300/50 rounded-full"></div>
                </div>
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-4 h-4 bg-orange-300 rounded-full"></div>
                </div>
                {/* Knife and Fork */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="relative w-6 h-6">
                    {/* Fork */}
                    <div className="absolute left-0 top-0 w-1 h-4 bg-orange-300 rounded-full transform -rotate-45"></div>
                    <div className="absolute left-0 top-0 w-1 h-4 bg-orange-300 rounded-full transform rotate-45"></div>
                    <div className="absolute left-0 top-0 w-1 h-4 bg-orange-300 rounded-full"></div>
                    {/* Knife */}
                    <div className="absolute right-0 top-0 w-1 h-4 bg-orange-300 rounded-full transform rotate-12"></div>
                    <div className="absolute right-0 top-0 w-1 h-1 bg-orange-300 rounded-full transform translate-x-1/2"></div>
                  </div>
                </div>
                {/* Spice dots */}
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-orange-300 rounded-full shadow-md"></div>
                <div className="absolute -bottom-1 -left-1 w-2 h-2 bg-orange-200 rounded-full shadow-md"></div>
              </div>
            </div>
            {/* Text logo */}
            <div className="flex flex-col">
              <div className="flex items-baseline">
                <span className="text-2xl font-serif font-bold tracking-tight bg-gradient-to-r from-orange-500 via-red-500 to-orange-500 bg-clip-text text-transparent">
                  Flavor
                </span>
                <span className="text-3xl font-cursive font-extrabold tracking-tight bg-gradient-to-r from-orange-500 via-red-500 to-orange-500 bg-clip-text text-transparent ml-1">
                  Fusion
                </span>
              </div>
              <span className="text-xs text-orange-600/70 tracking-widest font-light">
                CULINARY EXCELLENCE
              </span>
            </div>
          </Link>

          <div className="flex items-center space-x-4">
            <Link
              to="/"
              className="text-orange-700 hover:text-orange-500 transition duration-300"
            >
              Menu
            </Link>
            {isAdmin ? (
              <>
                <Link
                  to="/admin"
                  className="text-orange-700 hover:text-orange-500 transition duration-300"
                >
                  Admin
                </Link>
                <button
                  onClick={handleLogout}
                  className="px-3 py-1 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-md hover:from-orange-600 hover:to-red-600 transition duration-300"
                >
                  Logout
                </button>
              </>
            ) : (
              <button
                onClick={handleAdminLogin}
                className="px-3 py-1 bg-gradient-to-r from-orange-500 to-red-500 text-white rounded-md hover:from-orange-600 hover:to-red-600 transition duration-300"
              >
                Admin Login
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar; 