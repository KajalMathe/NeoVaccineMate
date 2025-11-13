import React, { useState, useEffect } from 'react';
import ParentLayout from '../components/ParentLayout';
import api from '../services/api';
import { FaSyringe, FaCheckCircle, FaExclamationTriangle } from 'react-icons/fa';

const FullSchedulePage = () => {
    const [children, setChildren] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchChildren = async () => {
            try {
                const res = await api.get('/children');
                setChildren(res.data);
            } catch (err) {
                setError("Failed to load schedules. Please try again later.");
                console.error("Failed to fetch children's schedules", err);
            } finally {
                setLoading(false);
            }
        };
        fetchChildren();
    }, []);

    const getStatusInfo = (status, dueDate) => {
        const isOverdue = new Date(dueDate) < new Date() && status !== 'given';
        if (isOverdue) return { icon: <FaExclamationTriangle className="text-red-500" />, text: 'Overdue', color: 'text-red-500' };
        if (status === 'given') return { icon: <FaCheckCircle className="text-green-500" />, text: 'Given', color: 'text-green-500' };
        return { icon: <FaSyringe className="text-blue-500" />, text: 'Due', color: 'text-blue-500' };
    };

    return (
        <ParentLayout>
            <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-8">Full Immunization Schedule</h1>

            {loading ? (
                <p>Loading schedules...</p>
            ) : error ? (
                <div className="p-4 bg-red-100 text-red-700 rounded-md">{error}</div>
            ) : children.length > 0 ? (
                <div className="space-y-10">
                    {children.map(child => (
                        <div key={child._id} className="bg-white p-6 rounded-lg shadow-lg">
                            <h2 className="text-2xl font-bold text-gray-800 mb-4">{child.name}'s Schedule</h2>
                            
                            {/* --- DESKTOP TABLE (Hidden on Mobile) --- */}
                            <div className="hidden md:block overflow-x-auto">
                                <table className="min-w-full divide-y divide-gray-200">
                                    <thead className="bg-gray-50">
                                        <tr>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Vaccine</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Due Date</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                                        </tr>
                                    </thead>
                                    <tbody className="bg-white divide-y divide-gray-200">
                                        {child.vaccinationSchedule.map((vaccine, index) => {
                                            const statusInfo = getStatusInfo(vaccine.status, vaccine.dueDate);
                                            return (
                                                <tr key={index}>
                                                    <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">{vaccine.vaccineName}</td>
                                                    <td className="px-6 py-4 whitespace-nowrap text-gray-600">{new Date(vaccine.dueDate).toLocaleDateString()}</td>
                                                    <td className={`px-6 py-4 whitespace-nowrap font-semibold ${statusInfo.color}`}>
                                                        <div className="flex items-center gap-2">{statusInfo.icon}<span>{statusInfo.text}</span></div>
                                                    </td>
                                                </tr>
                                            );
                                        })}
                                    </tbody>
                                </table>
                            </div>

                            {/* --- MOBILE CARD LIST (Visible on Mobile Only) --- */}
                            <div className="md:hidden space-y-3">
                                {child.vaccinationSchedule.map((vaccine, index) => {
                                    const statusInfo = getStatusInfo(vaccine.status, vaccine.dueDate);
                                    return (
                                        <div key={index} className="bg-gray-50 p-4 rounded-lg">
                                            <div className="flex justify-between items-center">
                                                <span className="font-medium text-gray-900">{vaccine.vaccineName}</span>
                                                <div className={`flex items-center gap-2 text-sm font-semibold ${statusInfo.color}`}>
                                                    {statusInfo.icon}
                                                    <span>{statusInfo.text}</span>
                                                </div>
                                            </div>
                                            <p className="text-sm text-gray-600 mt-1">
                                                Due: {new Date(vaccine.dueDate).toLocaleDateString()}
                                            </p>
                                        </div>
                                    );
                                })}
                            </div>
                        </div>
                    ))}
                </div>
            ) : (
                <div className="bg-white p-10 rounded-lg shadow-lg text-center">
                    <h2 className="text-2xl font-bold text-gray-800">No Children Found</h2>
                    <p className="text-gray-600 mt-2">Please add a child on the dashboard to view their schedule.</p>
                </div>
            )}
        </ParentLayout>
    );
};

export default FullSchedulePage;