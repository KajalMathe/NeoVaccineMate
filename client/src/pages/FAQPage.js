import React, { useState } from 'react';
import PublicLayout from '../components/PublicLayout';
import { FaChevronDown } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';

const FaqItem = ({ question, answer }) => {
    const [isOpen, setIsOpen] = useState(false);
    return (
        <div className="border-b border-gray-200 py-6">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="w-full flex justify-between items-center text-left"
            >
                <h3 className="text-lg font-medium text-gray-900">{question}</h3>
                <FaChevronDown className={`transform transition-transform ${isOpen ? 'rotate-180' : ''}`} />
            </button>
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="overflow-hidden"
                    >
                        <p className="mt-4 text-gray-600">{answer}</p>
                    </motion.div>
                )}
            </AnimatePresence>
        </div>
    );
};

const FAQPage = () => {
    const faqs = [
        { question: 'Is NeoVaccineMate free to use?', answer: 'Yes, our core features for parents, including reminders and digital records, are completely free.' },
        { question: 'How is my data protected?', answer: 'We use industry-standard encryption for data storage and transmission. Your family\'s privacy and security are our top priorities.' },
        { question: 'Does the schedule follow the official guidelines?', answer: 'Absolutely. Our system generates schedules based on the National Immunization Schedule (NIS) recommended by the Indian Academy of Pediatrics (IAP).' },
        { question: 'Can I manage multiple children?', answer: 'Yes, you can create and manage profiles for all of your children under a single parent account.' },
    ];
    return (
        <PublicLayout>
            <div className="container mx-auto px-6 py-24">
                <div className="text-center mb-16">
                    <h1 className="text-4xl font-extrabold text-gray-900 sm:text-5xl">Frequently Asked Questions</h1>
                </div>
                <div className="max-w-3xl mx-auto">
                    {faqs.map((faq, index) => (
                        <FaqItem key={index} {...faq} />
                    ))}
                </div>
            </div>
        </PublicLayout>
    );
};

export default FAQPage;
