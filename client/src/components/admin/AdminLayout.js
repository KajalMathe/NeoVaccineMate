import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { FaTachometerAlt, FaSyringe, FaUsers, FaChartBar, FaCogs, FaSignOutAlt, FaBars, FaTimes } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';

const AdminLayout = ({ children }) => {
    const { logout, user } = useAuth();
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    const navLinks = [
        { to: '/admin/dashboard', icon: <FaTachometerAlt />, name: 'Dashboard' },
        { to: '/admin/vaccines', icon: <FaSyringe />, name: 'Manage Vaccines' },
        { to: '/admin/users', icon: <FaUsers />, name: 'User Management' },
        { to: '/admin/reports', icon: <FaChartBar />, name: 'System Reports' },
        { to: '/admin/settings', icon: <FaCogs />, name: 'Settings' },
    ];
    
    const SidebarContent = () => (
        <nav className="mt-5">
            <ul>
                {navLinks.map((link) => (
                    <li key={link.to}>
                        <NavLink
                            to={link.to}
                            onClick={() => setIsMobileMenuOpen(false)} // Close menu on link click
                            className={({ isActive }) =>
                                `flex items-center gap-4 px-5 py-3 text-gray-700 hover:bg-indigo-50 hover:text-indigo-600 transition-colors ${
                                    isActive ? 'bg-indigo-100 text-indigo-700 border-r-4 border-indigo-500 font-semibold' : ''
                                }`
                            }
                        >
                            {link.icon}
                            <span>{link.name}</span>
                        </NavLink>
                    </li>
                ))}
            </ul>
        </nav>
    );

    return (
        <div className="bg-gray-100 min-h-screen">
            {/* Top Navbar */}
            <header className="bg-white shadow-md sticky top-0 z-30">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <div className="flex items-center gap-4">
                            {/* Mobile Hamburger Button */}
                            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)} className="md:hidden text-gray-600">
                                <FaBars size={20} />
                            </button>
                            <Link to="/admin/dashboard" className="text-2xl font-bold text-indigo-600">
                                NeoVaccineMate
                            </Link>
                        </div>
                        <div className="flex items-center gap-4">
                            <span className="text-gray-700 font-medium hidden sm:block">Admin: {user?.name.split(' ')[0]}</span>
                            <button onClick={logout} className="flex items-center gap-2 bg-red-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-red-600">
                                <FaSignOutAlt />
                                <span className="hidden sm:inline">Logout</span>
                            </button>
                        </div>
                    </div>
                </div>
            </header>

            <div className="flex">
                {/* --- DESKTOP SIDEBAR --- */}
                <aside className="hidden md:flex w-64 bg-white h-[calc(100vh-4rem)] shadow-md sticky top-16 flex-shrink-0 flex-col">
                    <div className="p-5 border-b">
                        <h2 className="text-xl font-bold text-gray-800">Admin Panel</h2>
                    </div>
                    <SidebarContent />
                </aside>

                {/* --- MOBILE SIDEBAR (Slide-in Menu) --- */}
                <AnimatePresence>
                    {isMobileMenuOpen && (
                        <>
                            {/* Backdrop */}
                            <motion.div
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                onClick={() => setIsMobileMenuOpen(false)}
                                className="fixed inset-0 bg-black/30 z-40 md:hidden"
                            />
                            {/* Menu */}
                            <motion.aside
                                initial={{ x: "-100%" }}
                                animate={{ x: 0 }}
                                exit={{ x: "-100%" }}
                                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                                className="fixed top-0 left-0 h-full w-64 bg-white z-50 shadow-xl md:hidden"
                            >
                                <div className="p-5 border-b flex justify-between items-center">
                                    <h2 className="text-xl font-bold text-gray-800">Admin Panel</h2>
                                    <button onClick={() => setIsMobileMenuOpen(false)}><FaTimes /></button>
                                </div>
                                <SidebarContent />
                            </motion.aside>
                        </>
                    )}
                </AnimatePresence>

                {/* --- MAIN CONTENT --- */}
                <main className="flex-1 p-4 md:p-10">
                    {children}
                </main>
            </div>
        </div>
    );
};

export default AdminLayout;