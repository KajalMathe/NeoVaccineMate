import React from 'react';
import { Link } from 'react-router-dom';
import { FaShieldAlt, FaBell, FaFileMedicalAlt, FaChartLine } from 'react-icons/fa';
import { motion } from 'framer-motion';
import PublicLayout from '../components/PublicLayout';
import FeatureCard3D from '../components/FeatureCard3D';

const HomePage = () => {
    return (
        <PublicLayout>
            {/* Hero Section */}
            <div className="relative isolate px-6 pt-14 lg:px-8 bg-gradient-to-br from-indigo-50 via-purple-50 to-white">
                {/* Adjusted vertical padding for better mobile view */}
                <div className="mx-auto max-w-3xl py-24 sm:py-32 lg:py-40">
                    <div className="text-center">
                        <motion.h1 
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5 }}
                            // Responsive font sizes
                            className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl lg:text-6xl"
                        >
                            Your Digital Shield for Child Immunization
                        </motion.h1>
                        <motion.p 
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.2 }}
                            className="mt-6 text-lg leading-8 text-gray-600"
                        >
                            Never miss a vaccine again. NeoVaccineMate provides automated reminders, digital records, and peace of mind for every parent.
                        </motion.p>
                        <motion.div 
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.5, delay: 0.4 }}
                            className="mt-10 flex items-center justify-center gap-x-6"
                        >
                            <Link
                                to="/register"
                                className="rounded-md bg-indigo-600 px-5 py-3 text-base font-semibold text-white shadow-lg hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
                            >
                                Get Started for Free
                            </Link>
                        </motion.div>
                    </div>
                </div>
            </div>

            {/* Features Section */}
            <div className="bg-gray-50 py-24 sm:py-32">
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="mx-auto max-w-2xl lg:text-center">
                        <h2 className="text-base font-semibold leading-7 text-indigo-600">Everything You Need</h2>
                        <p className="mt-2 text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                            A smarter way to manage your child's health
                        </p>
                    </div>
                    {/* This grid is already perfectly responsive: 1 col on mobile, 2 on tablets, 4 on desktops */}
                    <div className="mx-auto mt-16 grid max-w-2xl grid-cols-1 gap-8 md:grid-cols-2 lg:max-w-5xl lg:grid-cols-4">
                        <FeatureCard3D
                            icon={<FaBell className="text-3xl text-indigo-600" />}
                            title="Automated Reminders"
                            text="Receive timely email and SMS notifications so you never miss a due date."
                        />
                        <FeatureCard3D
                            icon={<FaFileMedicalAlt className="text-3xl text-indigo-600" />}
                            title="Digital Health Records"
                            text="Access a secure, digital copy of your child's vaccination history anytime."
                        />
                        <FeatureCard3D
                            icon={<FaShieldAlt className="text-3xl text-indigo-600" />}
                            title="Personalized Schedules"
                            text="Our system automatically generates a schedule based on your child's date of birth."
                        />
                        <FeatureCard3D
                            icon={<FaChartLine className="text-3xl text-indigo-600" />}
                            title="Growth Tracking"
                            text="Monitor your child's development by tracking growth milestones. (Coming Soon)"
                        />
                    </div>
                </div>
            </div>
        </PublicLayout>
    );
};

export default HomePage;