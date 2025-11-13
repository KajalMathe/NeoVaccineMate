import React, { createContext, useState, useEffect, useContext } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../services/api';
import { jwtDecode } from 'jwt-decode';

// Create the context
const AuthContext = createContext();

// Create a custom hook to use the context easily
export const useAuth = () => {
    return useContext(AuthContext);
};

// Create the AuthProvider component
export const AuthProvider = ({ children }) => {
    const [token, setToken] = useState(localStorage.getItem('token'));
    const [user, setUser] = useState(null);
    const [isAuthenticated, setIsAuthenticated] = useState(false);
    const [loading, setLoading] = useState(true);
    const navigate = useNavigate();

    useEffect(() => {
        const validateToken = async () => {
            const storedToken = localStorage.getItem('token');
            if (storedToken) {
                try {
                    // 1. Decode token to check for expiration
                    const decoded = jwtDecode(storedToken);
                    if (decoded.exp * 1000 < Date.now()) {
                        throw new Error("Token expired");
                    }
                    
                    // 2. Token is valid, set auth state and fetch user data
                    api.defaults.headers.common['x-auth-token'] = storedToken;
                    const res = await api.get('/users/me'); // Fetch full user profile
                    setUser(res.data);
                    setToken(storedToken);
                    setIsAuthenticated(true);
                } catch (error) {
                    // 3. If token is invalid/expired, clear it
                    console.error("Auth validation error:", error);
                    localStorage.removeItem('token');
                    setUser(null);
                    setToken(null);
                    setIsAuthenticated(false);
                }
            }
            // Finished checking, stop loading
            setLoading(false);
        };

        validateToken();
    }, []);

    // Implemented login function as requested
    const login = async (email, password, isAdmin = false) => {
        try {
            // Determine which API endpoint to call based on the isAdmin flag
            const url = isAdmin ? '/auth/admin/login' : '/auth/login';
            const res = await api.post(url, { email, password });
            
            const newToken = res.data.token;
            localStorage.setItem('token', newToken);
            api.defaults.headers.common['x-auth-token'] = newToken; // Set token for future requests

            // Fetch user profile after login to populate user state
            const userRes = await api.get('/users/me');
            
            setToken(newToken);
            setUser(userRes.data);
            setIsAuthenticated(true);

        } catch (err) {
            // Let the component that called login handle displaying the error message
            throw err;
        }
    };

    const logout = () => {
        localStorage.removeItem('token');
        delete api.defaults.headers.common['x-auth-token'];
        setToken(null);
        setUser(null);
        setIsAuthenticated(false);
        // Redirect to login page to clear all state and prevent accessing protected routes
        navigate('/login');
    };

    const value = {
        token,
        user,
        isAuthenticated,
        loading,
        login,
        logout,
    };

    // Only render the application when the initial authentication check is complete
    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
};

