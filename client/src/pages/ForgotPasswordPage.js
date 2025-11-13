import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import PublicLayout from '../components/PublicLayout';
import { motion } from 'framer-motion';

const ForgotPasswordPage = () => {
    const [email, setEmail] = useState('');
    const [message, setMessage] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const navigate = useNavigate();

    const onSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setMessage('');
        setLoading(true);
        try {
            const res = await api.post('/auth/forgot-password', { email });
            setMessage(res.data.msg);
            // On success, we can also navigate to the next step, passing the email
            // This is a good UX improvement for the OTP flow.
            setTimeout(() => {
                navigate('/reset-password', { state: { email } });
            }, 2000); // Wait 2 seconds so the user can read the message
        } catch (err) {
            setError('An error occurred. Please try again.');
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
                            Reset Your Password
                        </h2>
                        <p className="mt-2 text-center text-sm text-gray-600">
                            Remembered it?{' '}
                            <Link to="/login" className="font-medium text-indigo-600 hover:text-indigo-500">
                                Back to Login
                            </Link>
                        </p>
                    </div>
                    <form className="mt-8 space-y-6" onSubmit={onSubmit}>
                        {error && <div className="p-3 bg-red-100 text-red-700 rounded-md text-center">{error}</div>}
                        {message && <div className="p-3 bg-green-100 text-green-700 rounded-md text-center">{message}</div>}
                        
                        {/* The form stays visible to show the success message */}
                        <div className="space-y-4">
                            <p className="text-center text-sm text-gray-600">Enter your registered email address to receive a password reset OTP.</p>
                            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} required placeholder="Email Address" className={inputStyle} />
                            <button type="submit" className={buttonStyle} disabled={loading || message}>
                                {loading ? 'Sending OTP...' : 'Send Reset OTP'}
                            </button>
                        </div>
                    </form>
                </motion.div>
            </div>
        </PublicLayout>
    );
};

export default ForgotPasswordPage;