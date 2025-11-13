import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import PublicLayout from '../../components/PublicLayout'; // <-- 1. Use PublicLayout for the navbar
import { FaUserShield } from 'react-icons/fa';
import { motion } from 'framer-motion';

const AdminLoginPage = () => {
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const { login } = useAuth();
    const navigate = useNavigate();

    const onChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const onSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            // Pass 'true' to the login function to use the admin endpoint
            await login(formData.email, formData.password, true);
            navigate('/admin/dashboard');
        } catch (err) {
            setError(err.response?.data?.msg || 'Admin login failed. Please check your credentials.');
        } finally {
            setLoading(false);
        }
    };

    const inputStyle = "w-full px-4 py-3 bg-white/70 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition";
    const buttonStyle = "w-full flex justify-center items-center gap-2 bg-indigo-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-indigo-700 transition-colors disabled:opacity-70";

    return (
        // 2. Wrap the page content with PublicLayout
        <PublicLayout>
            <div className="flex items-center justify-center bg-gradient-to-br from-indigo-100 via-purple-50 to-white py-24 px-4">
                <motion.div
                    initial={{ opacity: 0, y: -20, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    transition={{ duration: 0.5 }}
                    className="w-full max-w-md space-y-8 p-10 bg-white/70 backdrop-blur-xl rounded-2xl shadow-2xl"
                >
                    <div>
                        <h2 className="text-center text-3xl font-bold tracking-tight text-gray-900">
                            Administrator Login
                        </h2>
                        <p className="mt-2 text-center text-sm text-gray-600">
                            Access for authorized personnel only.
                        </p>
                    </div>
                    <form className="mt-8 space-y-6" onSubmit={onSubmit}>
                        {error && <div className="p-3 bg-red-100 text-red-700 rounded-md text-center">{error}</div>}
                        <div className="space-y-4">
                            <input name="email" type="email" value={formData.email} onChange={onChange} required className={inputStyle} placeholder="Admin Email" />
                            <input name="password" type="password" value={formData.password} onChange={onChange} required className={inputStyle} placeholder="Password" />
                        </div>
                        <div>
                            <button type="submit" className={buttonStyle} disabled={loading}>
                                <FaUserShield />
                                {loading ? 'Authenticating...' : 'Login as Admin'}
                            </button>
                        </div>
                    </form>
                </motion.div>
            </div>
        </PublicLayout>
    );
};

export default AdminLoginPage;