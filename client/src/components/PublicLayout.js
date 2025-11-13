import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { FaShieldAlt, FaPhone, FaEnvelope, FaMapMarkerAlt, FaBars, FaTimes } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';

const PublicLayout = ({ children }) => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const navLinks = [
        { name: 'Home', path: '/' },
        { name: 'About Us', path: '/about' },
        { name: 'Features', path: '/features' },
        { name: 'Contact Us', path: '/contact' },
    ];

    return (
        <div className="bg-white text-gray-800">
            {/* Header & Navbar */}
            <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg shadow-sm">
                <nav className="container mx-auto px-4 sm:px-6 py-4 flex justify-between items-center">
                    <Link to="/" className="flex items-center gap-2">
                        <FaShieldAlt className="text-3xl text-indigo-600" />
                        <span className="text-2xl font-bold text-gray-900">NeoVaccineMate</span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-8">
                        {navLinks.map((link) => (
                            <NavLink
                                key={link.name}
                                to={link.path}
                                className={({ isActive }) =>
                                    `text-gray-600 hover:text-indigo-600 font-medium transition-colors ${
                                        isActive ? 'text-indigo-600' : ''
                                    }`
                                }
                            >
                                {link.name}
                            </NavLink>
                        ))}
                    </div>
                    <div className="hidden md:flex items-center gap-x-4">
                        <Link to="/admin/login" className="text-sm font-semibold text-gray-700 hover:text-indigo-600">Admin</Link>
                        <Link to="/login" className="text-sm font-semibold text-gray-700 hover:text-indigo-600">Parent Login</Link>
                        <Link to="/register" className="rounded-md bg-indigo-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500">Register</Link>
                    </div>

                    {/* Mobile Menu Button */}
                    <div className="md:hidden">
                        <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} aria-label="Toggle menu">
                            {isMobileMenuOpen ? <FaTimes className="text-2xl" /> : <FaBars className="text-2xl" />}
                        </button>
                    </div>
                </nav>
            </header>

            {/* Mobile Menu Panel */}
            <AnimatePresence>
                {isMobileMenuOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: -20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="md:hidden absolute top-16 left-0 w-full bg-white shadow-lg z-40"
                    >
                        <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                            {navLinks.map(link => (
                                <NavLink key={link.path} to={link.path} onClick={() => setIsMobileMenuOpen(false)} className={({ isActive }) => `block px-3 py-2 rounded-md text-base font-medium ${isActive ? 'bg-indigo-50 text-indigo-700' : 'text-gray-600 hover:bg-gray-50'}`}>{link.name}</NavLink>
                            ))}
                        </div>
                        <div className="pt-4 pb-3 border-t border-gray-200">
                            <div className="flex items-center justify-center px-5 gap-4">
                                <Link to="/login" onClick={() => setIsMobileMenuOpen(false)} className="w-full text-center rounded-md border border-indigo-600 px-4 py-2 text-base font-medium text-indigo-600 hover:bg-indigo-50">Parent Login</Link>
                                <Link to="/register" onClick={() => setIsMobileMenuOpen(false)} className="w-full text-center rounded-md bg-indigo-600 px-4 py-2 text-base font-medium text-white shadow-sm hover:bg-indigo-500">Register</Link>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Main Page Content */}
            <main>{children}</main>

            {/* Footer (already responsive) */}
            <footer className="bg-gray-900 text-white">
                <div className="container mx-auto px-6 py-12">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 text-center md:text-left">
                        <div>
                            <h3 className="text-lg font-bold">NeoVaccineMate</h3>
                            <p className="mt-4 text-gray-400">Your digital shield for child immunization. Ensuring a healthier future, one vaccine at a time.</p>
                        </div>
                        <div>
                            <h3 className="text-lg font-semibold">Quick Links</h3>
                            <ul className="mt-4 space-y-2">
                                {navLinks.map(link => (
                                    <li key={link.path}><Link to={link.path} className="text-gray-400 hover:text-white">{link.name}</Link></li>
                                ))}
                            </ul>
                        </div>
                        <div>
                            <h3 className="text-lg font-semibold">Contact</h3>
                            <ul className="mt-4 space-y-2 text-gray-400">
                                <li className="flex items-center justify-center md:justify-start gap-2"><FaMapMarkerAlt /> Indore, MP, India</li>
                                <li className="flex items-center justify-center md:justify-start gap-2"><FaEnvelope /> contact@NeoVaccineMate.com</li>
                                <li className="flex items-center justify-center md:justify-start gap-2"><FaPhone /> +91 12345 67890</li>
                            </ul>
                        </div>
                        <div>
                            <h3 className="text-lg font-semibold">Legal</h3>
                            <ul className="mt-4 space-y-2">
                                <li><Link to="#" className="text-gray-400 hover:text-white">Privacy Policy</Link></li>
                                <li><Link to="#" className="text-gray-400 hover:text-white">Terms of Service</Link></li>
                            </ul>
                        </div>
                    </div>
                    <div className="mt-12 border-t border-gray-700 pt-8 text-center text-gray-500">
                        &copy; {new Date().getFullYear()} NeoVaccineMate. All rights reserved.
                    </div>
                </div>
            </footer>
        </div>
    );
};

export default PublicLayout;