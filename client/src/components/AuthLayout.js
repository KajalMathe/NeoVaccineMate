import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const AuthLayout = ({ children, title, subtitle, linkTo, linkText }) => {
    return (
        <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-100 via-purple-50 to-white py-12 px-4 sm:px-6 lg:px-8">
            <motion.div
                initial={{ opacity: 0, y: -20, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.5 }}
                className="w-full max-w-md space-y-8 p-10 bg-white/70 backdrop-blur-xl rounded-2xl shadow-2xl"
            >
                <div>
                    <Link to="/">
                        <h1 className="text-3xl font-extrabold text-center text-indigo-600 hover:opacity-80 transition-opacity">
                            NeoVaccineMate
                        </h1>
                    </Link>
                    <h2 className="mt-6 text-center text-3xl font-bold tracking-tight text-gray-900">
                        {title}
                    </h2>
                    <p className="mt-2 text-center text-sm text-gray-600">
                        {subtitle}{' '}
                        {linkTo && (
                            <Link to={linkTo} className="font-medium text-indigo-600 hover:text-indigo-500">
                                {linkText}
                            </Link>
                        )}
                    </p>
                </div>
                {children}
            </motion.div>
        </div>
    );
};

export default AuthLayout;