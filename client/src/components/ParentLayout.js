import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FaTachometerAlt, FaSyringe, FaChartLine, FaBookMedical, FaUserCircle, FaSignOutAlt, FaBars, FaTimes } from 'react-icons/fa';

const ParentLayout = ({ children }) => {
    const { logout, user } = useAuth();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const navLinks = [
        { to: '/dashboard', icon: <FaTachometerAlt />, name: 'Dashboard' },
        { to: '/schedule', icon: <FaSyringe />, name: 'Full Schedule' },
        { to: '/growth-tracker', icon: <FaChartLine />, name: 'Growth Tracker' },
        { to: '/resources', icon: <FaBookMedical />, name: 'Resources' },
        { to: '/profile', icon: <FaUserCircle />, name: 'My Profile' },
    ];

    return (
        <div className="bg-gray-100 min-h-screen">
            <header className="bg-white shadow-md sticky top-0 z-40">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <Link to="/dashboard" className="text-2xl font-bold text-indigo-600">
                            NeoVaccineMate
                        </Link>
                        {/* Desktop Navigation */}
                        <nav className="hidden md:flex items-center space-x-4">
                            {navLinks.map((link) => (
                                <NavLink key={link.to} to={link.to} className={({ isActive }) => `flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium transition-colors ${isActive ? 'bg-indigo-100 text-indigo-700' : 'text-gray-600 hover:bg-gray-100'}`}>
                                    {link.icon}<span>{link.name}</span>
                                </NavLink>
                            ))}
                        </nav>
                        <div className="flex items-center gap-4">
                            <span className="text-gray-700 font-medium hidden sm:block">Welcome, {user?.name.split(' ')[0]}!</span>
                            <button onClick={logout} className="hidden sm:flex items-center gap-2 bg-red-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-red-600">
                                <FaSignOutAlt /><span>Logout</span>
                            </button>
                            {/* Mobile Menu Button */}
                            <div className="md:hidden">
                                <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
                                    {isMobileMenuOpen ? <FaTimes className="text-2xl" /> : <FaBars className="text-2xl" />}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
                {/* Mobile Menu */}
                {isMobileMenuOpen && (
                    <div className="md:hidden bg-white border-t">
                        <nav className="pt-2 pb-4 space-y-1">
                            {navLinks.map((link) => (
                                <NavLink key={link.to} to={link.to} className={({ isActive }) => `block pl-3 pr-4 py-2 border-l-4 text-base font-medium ${isActive ? 'bg-indigo-50 border-indigo-500 text-indigo-700' : 'border-transparent text-gray-600 hover:bg-gray-50 hover:border-gray-300'}`}>
                                    {link.name}
                                </NavLink>
                            ))}
                            <button onClick={logout} className="block w-full text-left pl-3 pr-4 py-2 border-l-4 border-transparent text-base font-medium text-red-600 hover:bg-red-50">
                                Logout
                            </button>
                        </nav>
                    </div>
                )}
            </header>
            <main className="p-4 sm:p-6 lg:p-10">{children}</main>
        </div>
    );
};

export default ParentLayout;