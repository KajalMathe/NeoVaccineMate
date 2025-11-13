import React from 'react';
import ParentLayout from '../components/ParentLayout';
import { FaExternalLinkAlt } from 'react-icons/fa';
import { motion } from 'framer-motion';

const ResourceCard = ({ title, description, link }) => (
    <motion.a
        href={link}
        target="_blank"
        rel="noopener noreferrer"
        className="block bg-white p-6 rounded-lg shadow-md transition-all hover:shadow-xl hover:-translate-y-1"
        whileHover={{ scale: 1.03 }}
    >
        <div className="flex justify-between items-start">
            <div>
                <h3 className="text-lg font-bold text-indigo-700">{title}</h3>
                <p className="text-gray-600 mt-1">{description}</p>
            </div>
            <FaExternalLinkAlt className="text-gray-400 flex-shrink-0 ml-4 mt-1" />
        </div>
    </motion.a>
);

const ResourcesPage = () => {
    const resources = [
        { title: 'IAP Immunization Guide', description: 'The official guide from the Indian Academy of Pediatrics.', link: 'https://iapindia.org/' },
        { title: 'WHO on Vaccines', description: 'Global information and safety notes from the World Health Organization.', link: 'https://www.who.int/health-topics/vaccines-and-immunization' },
        { title: 'CDC Vaccine Information', description: 'Detailed vaccine information statements from the Centers for Disease Control.', link: 'https://www.cdc.gov/vaccines/hcp/vis/index.html' },
        { title: 'Post-Vaccination Care', description: 'Tips on how to care for your child after they receive a vaccine.', link: 'https://www.healthychildren.org/English/safety-prevention/immunizations/Pages/After-the-Shots.aspx' }
    ];

    return (
        <ParentLayout>
            <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-8">Health Resources</h1>
            <p className="text-lg text-gray-600 mb-8 max-w-3xl">
                Stay informed with these trusted sources for vaccination and child health information.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {resources.map((res, index) => (
                    <ResourceCard key={index} {...res} />
                ))}
            </div>
        </ParentLayout>
    );
};

export default ResourcesPage;