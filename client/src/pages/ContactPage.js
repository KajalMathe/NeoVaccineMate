import React, { useState } from 'react';
import PublicLayout from '../components/PublicLayout';
import { FaEnvelope, FaPhone, FaMapMarkerAlt } from 'react-icons/fa';
import { motion } from 'framer-motion';
import api from '../services/api';

const ContactPage = () => {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });
    const [feedback, setFeedback] = useState({ type: '', text: '' });
    const [loading, setLoading] = useState(false);

    const onChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const onSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setFeedback({ type: '', text: '' });
        try {
            const res = await api.post('/contact', formData);
            setFeedback({ type: 'success', text: res.data.msg });
            setFormData({ name: '', email: '', message: '' }); // Clear form
        } catch (err) {
            const errorMsg = err.response?.data?.errors?.[0]?.msg || 'Failed to send message. Please try again later.';
            setFeedback({ type: 'error', text: errorMsg });
        } finally {
            setLoading(false);
        }
    };

    return (
        <PublicLayout>
            <div className="container mx-auto px-6 py-24">
                {/* (Header section remains the same) */}
                <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="text-center">
                    <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">Get in Touch</h1>
                    <p className="mt-4 text-lg text-gray-600">We'd love to hear from you. Please don't hesitate to reach out.</p>
                </motion.div>

                <div className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-12">
                    {/* Contact Form */}
                    <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.2 }} className="bg-white p-8 rounded-lg shadow-lg">
                        <h2 className="text-2xl font-bold text-gray-800 mb-6">Send us a Message</h2>
                        <form onSubmit={onSubmit} className="space-y-6">
                            {feedback.text && (
                                <div className={`p-3 rounded-md text-center text-sm ${feedback.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                    {feedback.text}
                                </div>
                            )}
                            <div>
                                <input type="text" name="name" value={formData.name} onChange={onChange} placeholder="Your Name" required className="w-full px-4 py-3 bg-gray-100 rounded-lg border-transparent focus:ring-2 focus:ring-indigo-500" />
                            </div>
                            <div>
                                <input type="email" name="email" value={formData.email} onChange={onChange} placeholder="Your Email" required className="w-full px-4 py-3 bg-gray-100 rounded-lg border-transparent focus:ring-2 focus:ring-indigo-500" />
                            </div>
                            <div>
                                <textarea name="message" value={formData.message} onChange={onChange} rows="5" placeholder="Your Message" required className="w-full px-4 py-3 bg-gray-100 rounded-lg border-transparent focus:ring-2 focus:ring-indigo-500"></textarea>
                            </div>
                            <button type="submit" disabled={loading} className="w-full bg-indigo-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-indigo-700 transition-colors disabled:opacity-50">
                                {loading ? 'Sending...' : 'Send Message'}
                            </button>
                        </form>
                    </motion.div>
                    
                    {/* (Contact Info section remains the same) */}
                    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.5, delay: 0.4 }}>
                        <h2 className="text-2xl font-bold text-gray-800 mb-6">Contact Information</h2>
                        <div className="space-y-6">
                            <div className="flex items-center gap-4"><FaMapMarkerAlt className="text-3xl text-indigo-500" /><p className="text-gray-600">Indore, Madhya Pradesh, India</p></div>
                            <div className="flex items-center gap-4"><FaEnvelope className="text-3xl text-indigo-500" /><p className="text-gray-600">contact@NeoVaccineMate.com</p></div>
                            <div className="flex items-center gap-4"><FaPhone className="text-3xl text-indigo-500" /><p className="text-gray-600">(+91) 123-456-7890</p></div>
                        </div>
                    </motion.div>
                </div>
            </div>
        </PublicLayout>
    );
};

export default ContactPage;