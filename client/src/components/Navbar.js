import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FaSignOutAlt } from 'react-icons/fa';

const Navbar = () => {
  const { isAuthenticated, logout, user } = useAuth();

  // 1. Determine the correct dashboard path based on the user's role
  let dashboardPath = '/'; // Default to homepage for visitors
  if (isAuthenticated && user) {
    dashboardPath = user.role === 'admin' ? '/admin/dashboard' : '/dashboard';
  }

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* 2. Use the dynamic path for the link */}
          <Link to={dashboardPath} className="text-2xl font-bold text-indigo-600">
            NeoVaccineMate
          </Link>
          {isAuthenticated && (
            <div className="flex items-center gap-4">
              <span className="text-gray-700 font-medium hidden sm:block">
                Welcome, {user?.name.split(' ')[0]}!
              </span>
              <button
                onClick={logout}
                className="flex items-center gap-2 bg-red-500 text-white font-bold py-2 px-4 rounded-md hover:bg-red-600 transition-colors"
              >
                <FaSignOutAlt />
                <span className="hidden sm:inline">Logout</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
};

export default Navbar;