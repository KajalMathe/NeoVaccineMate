import React from 'react';
import PublicLayout from '../components/PublicLayout';
import { FaBell, FaFileMedicalAlt, FaRobot, FaChartPie, FaDownload } from 'react-icons/fa';

const FeatureDetail = ({ icon, title, text }) => (
    <div className="flex items-start gap-6 p-6 bg-gray-50 rounded-lg">
        <div className="flex-shrink-0 text-3xl text-indigo-500">{icon}</div>
        <div>
            <h3 className="text-xl font-bold text-gray-900">{title}</h3>
            <p className="mt-2 text-gray-600">{text}</p>
        </div>
    </div>
);

const FeaturesPage = () => {
    return (
        <PublicLayout>
            <div className="container mx-auto px-6 py-24">
                <div className="text-center mb-16">
                    <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">Powerful Features, Simple Interface</h1>
                    <p className="mt-4 text-lg text-gray-600 max-w-3xl mx-auto">
                        NeoVaccineMate is packed with tools designed to make managing your child's health effortless and stress-free.
                    </p>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <FeatureDetail icon={<FaBell />} title="Automated Reminders" text="Never worry about forgetting a vaccine. Our system sends timely email and SMS alerts for all upcoming and overdue immunizations." />
                    <FeatureDetail icon={<FaFileMedicalAlt />} title="Digital Health Records" text="Your child's complete vaccination history is securely stored and accessible 24/7. No more lost paper records." />
                    <FeatureDetail icon={<FaDownload />} title="Downloadable Reports" text="Generate a professional PDF of your child's vaccination history with a single click, perfect for school admissions or doctor visits." />
                    <FeatureDetail icon={<FaChartPie />} title="Immunization Analytics" text="Visualize your child's progress with a clear overview of administered and upcoming vaccines, helping you stay on track." />
                    <FeatureDetail icon={<FaRobot />} title="AI-Powered Assistant" text="Our friendly chatbot is available 24/7 to answer your questions about vaccines, schedules, and common side effects." />
                </div>
            </div>
        </PublicLayout>
    );
};

export default FeaturesPage;
