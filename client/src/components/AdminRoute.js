import React from 'react';
import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { jwtDecode } from 'jwt-decode';

const AdminRoute = ({ children }) => {
  const { isAuthenticated, token, loading } = useAuth();

  // Show a loading indicator while auth state is being determined
  if (loading) {
    return <div className="flex justify-center items-center h-screen">Loading...</div>;
  }

  // If user is not logged in, redirect to login page
  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  try {
    // Decode the token to check the user's role
    const decoded = jwtDecode(token);
    if (decoded.user.role !== 'admin') {
      // If the user is not an admin, redirect them to their regular dashboard
      return <Navigate to="/dashboard" />;
    }
  } catch (error) {
    console.error("Invalid token:", error);
    // If token is invalid, force a logout by redirecting to login
    return <Navigate to="/login" />;
  }
  
  // If all checks pass, render the requested admin page
  return children;
};

export default AdminRoute;