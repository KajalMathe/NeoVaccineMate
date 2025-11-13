import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import api from '../services/api';
import PublicLayout from '../components/PublicLayout';
import { motion } from 'framer-motion';

const ResetPasswordPage = () => {
    const [formData, setFormData] = useState({ otp: '', password: '', confirmPassword: '' });
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();
    const email = location.state?.email;

    useEffect(() => {
        // Redirect if user lands here without an email from the previous step
        if (!email) {
            navigate('/forgot-password');
        }
    }, [email, navigate]);

    const onChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const onSubmit = async (e) => {
        e.preventDefault();
        if (formData.password !== formData.confirmPassword) {
            return setError('Passwords do not match.');
        }
        setError('');
        setMessage('');
        setLoading(true);
        try {
            const res = await api.post('/auth/reset-password', {
                email,
                otp: formData.otp,
                password: formData.password
            });
            setMessage(res.data.msg);
            setTimeout(() => navigate('/login'), 3000); // Redirect to login after 3 seconds
        } catch (err) {
            setError(err.response?.data?.msg || 'Failed to reset password. The OTP may be invalid or expired.');
        } finally {
            setLoading(false);
        }
    };

    const inputStyle = "w-full px-4 py-3 bg-white/70 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition";
    const buttonStyle = "w-full bg-indigo-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-indigo-700 transition-colors disabled:opacity-70";

    return (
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
                            Set a New Password
                        </h2>
                        <p className="mt-2 text-center text-sm text-gray-600">
                            An OTP has been sent to <strong>{email || 'your email'}</strong>.
                        </p>
                    </div>

                    <form className="mt-8 space-y-6" onSubmit={onSubmit}>
                        {error && <div className="p-3 bg-red-100 text-red-700 rounded-md text-center">{error}</div>}
                        {message && <div className="p-3 bg-green-100 text-green-700 rounded-md text-center">{message}</div>}
                        
                        {!message && (
                            <div className="space-y-4">
                                <input
                                    type="text"
                                    name="otp"
                                    value={formData.otp}
                                    onChange={onChange}
                                    required
                                    placeholder="Enter 6-Digit OTP"
                                    className={inputStyle + " text-center tracking-[0.5em] font-semibold"}
                                    maxLength="6"
                                />
                                <input type="password" name="password" value={formData.password} onChange={onChange} required placeholder="New Password" className={inputStyle} />
                                <input type="password" name="confirmPassword" value={formData.confirmPassword} onChange={onChange} required placeholder="Confirm New Password" className={inputStyle} />
                                <button type="submit" className={buttonStyle} disabled={loading}>
                                    {loading ? 'Resetting...' : 'Reset Password'}
                                </button>
                            </div>
                        )}
                    </form>

                    {/* --- ADDED THIS SECTION FOR CONSISTENCY --- */}
                    <div className="text-center text-sm">
                        <Link to="/login" className="font-medium text-indigo-600 hover:text-indigo-500">
                            &larr; Back to Login
                        </Link>
                    </div>
                </motion.div>
            </div>
        </PublicLayout>
    );
};

export default ResetPasswordPage;