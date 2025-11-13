import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import api from '../services/api';
import PublicLayout from '../components/PublicLayout'; // Use the main public layout for navbar and footer
import { motion } from 'framer-motion';

const RegisterPage = () => {
    // All of your existing state and logic is preserved
    const [formData, setFormData] = useState({ name: '', email: '', password: '', password2: '' });
    const [otp, setOtp] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [step, setStep] = useState(1);
    const navigate = useNavigate();

    const { name, email, password, password2 } = formData;

    const onChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const onRegisterSubmit = async (e) => {
        e.preventDefault();
        if (password !== password2) {
            return setError('Passwords do not match');
        }
        setError('');
        setLoading(true);
        try {
            await api.post('/auth/register', { name, email, password });
            setStep(2); // Move to OTP step
        } catch (err) {
            setError(err.response?.data?.msg || 'Registration failed.');
        } finally {
            setLoading(false);
        }
    };
    
    const onOtpSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);
        try {
            const res = await api.post('/auth/verify-otp', { email, otp });
            localStorage.setItem('token', res.data.token);
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.msg || 'OTP verification failed.');
        } finally {
            setLoading(false);
        }
    };

    // New stunning styles for inputs and buttons
    const inputStyle = "w-full px-4 py-3 bg-white/70 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition";
    const buttonStyle = "w-full flex justify-center items-center bg-indigo-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-indigo-700 transition-colors disabled:opacity-70";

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
                            {step === 1 ? 'Create Your Account' : 'Verify Your Email'}
                        </h2>
                        <p className="mt-2 text-center text-sm text-gray-600">
                            {step === 1 ? (
                                <>
                                    Already have an account?{' '}
                                    <Link to="/login" className="font-medium text-indigo-600 hover:text-indigo-500">
                                        Sign in
                                    </Link>
                                </>
                            ) : (
                                <>An OTP has been sent to <strong>{email}</strong></>
                            )}
                        </p>
                    </div>

                    <form className="mt-8 space-y-6" onSubmit={step === 1 ? onRegisterSubmit : onOtpSubmit}>
                        {error && <div className="p-3 bg-red-100 text-red-700 rounded-md text-center">{error}</div>}
                        
                        {step === 1 ? (
                            <div className="space-y-4">
                                <input type="text" name="name" value={name} onChange={onChange} required placeholder="Full Name" className={inputStyle} />
                                <input type="email" name="email" value={email} onChange={onChange} required placeholder="Email Address" className={inputStyle} />
                                <input type="password" name="password" value={password} onChange={onChange} required minLength="6" placeholder="Password" className={inputStyle} />
                                <input type="password" name="password2" value={password2} onChange={onChange} required minLength="6" placeholder="Confirm Password" className={inputStyle} />
                            </div>
                        ) : (
                            <input
                                type="text"
                                value={otp}
                                onChange={(e) => setOtp(e.target.value)}
                                required
                                placeholder="Enter 6-Digit OTP"
                                className={inputStyle + " text-center tracking-[0.5em] font-semibold"} // Added styles for OTP input
                                maxLength="6"
                            />
                        )}
                        
                        <button type="submit" className={buttonStyle} disabled={loading}>
                            {loading ? (step === 1 ? 'Creating Account...' : 'Verifying...') : (step === 1 ? 'Create Account' : 'Verify & Continue')}
                        </button>
                    </form>
                </motion.div>
            </div>
        </PublicLayout>
    );
};

export default RegisterPage;