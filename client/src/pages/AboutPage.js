import React from 'react';
import PublicLayout from '../components/PublicLayout';
import { FaUsers, FaBullseye, FaHeart } from 'react-icons/fa';

const AboutPage = () => {
    return (
        <PublicLayout>
            <div className="container mx-auto px-6 py-24 text-center">
                <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">About NeoVaccineMate</h1>
                <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
                    We are dedicated to safeguarding the health of the next generation through technology, ensuring no child misses a critical immunization.
                </p>

                <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-12">
                    <div className="p-8">
                        <FaBullseye className="text-5xl text-indigo-500 mx-auto mb-4" />
                        <h2 className="text-2xl font-bold text-gray-800">Our Mission</h2>
                        <p className="text-gray-600 mt-2">To provide a simple, reliable, and accessible digital platform for parents to manage their child's vaccination schedule, reducing missed vaccines and preventing disease.</p>
                    </div>
                    <div className="p-8">
                        <FaUsers className="text-5xl text-indigo-500 mx-auto mb-4" />
                        <h2 className="text-2xl font-bold text-gray-800">Who We Are</h2>
                        <p className="text-gray-600 mt-2">We are a team of passionate developers and health advocates committed to leveraging technology for public health, inspired by the need for a modern solution to an age-old challenge.</p>
                    </div>
                    <div className="p-8">
                        <FaHeart className="text-5xl text-indigo-500 mx-auto mb-4" />
                        <h2 className="text-2xl font-bold text-gray-800">Our Vision</h2>
                        <p className="text-gray-600 mt-2">We envision a future where every child is protected from preventable diseases, with parents empowered by technology to be proactive about their family's health.</p>
                    </div>
                </div>
            </div>
        </PublicLayout>
    );
};

export default AboutPage;
