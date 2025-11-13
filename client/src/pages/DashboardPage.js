import React, { useState, useEffect } from 'react';
import ParentLayout from '../components/ParentLayout';
import api from '../services/api';
import { Link } from 'react-router-dom';
import { FaPlus, FaBaby, FaSyringe } from 'react-icons/fa';

const DashboardPage = () => {
    const [children, setChildren] = useState([]);
    const [formData, setFormData] = useState({ name: '', dateOfBirth: '', gender: 'Male' });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    useEffect(() => {
        const fetchChildren = async () => {
            try {
                const res = await api.get('/children');
                setChildren(res.data);
            } catch (err) {
                console.error('Failed to fetch children', err);
                setError('Could not load child data.');
            } finally {
                setLoading(false);
            }
        };
        fetchChildren();
    }, []);

    const onChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const onSubmit = async (e) => {
        e.preventDefault();
        setError('');
        try {
            const res = await api.post('/children', formData);
            setChildren([res.data, ...children]);
            setFormData({ name: '', dateOfBirth: '', gender: 'Male' });
        } catch (err) {
            const errorMsg =
                err.response?.data?.errors?.[0]?.msg ||
                err.response?.data?.msg ||
                'Failed to add child.';
            setError(errorMsg);
        }
    };

    const getUpcomingVaccinesCount = () => {
        return children.reduce((count, child) => {
            return count + child.vaccinationSchedule.filter(v => v.status === 'due' && new Date(v.dueDate) >= new Date()).length;
        }, 0);
    };

    const inputStyle = "block w-full px-4 py-3 text-base text-gray-700 bg-gray-100 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500";

    return (
        <ParentLayout>
            <header className="mb-8 md:mb-10">
                {/* Responsive font size for the header */}
                <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">Dashboard</h1>
            </header>

            {/* Stats Cards (already responsive) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
                <div className="bg-white p-6 rounded-lg shadow-lg flex items-center space-x-4">
                    <div className="bg-blue-100 p-3 rounded-full"><FaBaby className="text-blue-500 text-2xl" /></div>
                    <div>
                        <p className="text-sm font-medium text-gray-500">Total Children</p>
                        <p className="text-3xl font-bold text-gray-900">{children.length}</p>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-lg flex items-center space-x-4">
                    <div className="bg-green-100 p-3 rounded-full"><FaSyringe className="text-green-500 text-2xl" /></div>
                    <div>
                        <p className="text-sm font-medium text-gray-500">Upcoming Vaccinations</p>
                        <p className="text-3xl font-bold text-gray-900">{getUpcomingVaccinesCount()}</p>
                    </div>
                </div>
            </div>

            {/* Add Child Form (now fully responsive) */}
            <div className="bg-white p-6 md:p-8 rounded-lg shadow-lg mb-10">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Add a New Child</h2>
                {error && <div className="text-red-500 bg-red-100 p-3 rounded-md mb-4">{error}</div>}
                {/* Stacks on mobile, 2 columns on small screens, 4 on large */}
                <form onSubmit={onSubmit} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-center">
                    <input type="text" name="name" value={formData.name} onChange={onChange} placeholder="Child's Full Name" required className={inputStyle + " lg:col-span-2"} />
                    <input type="date" name="dateOfBirth" value={formData.dateOfBirth} onChange={onChange} required className={inputStyle} />
                    <select name="gender" value={formData.gender} onChange={onChange} className={inputStyle}>
                        <option>Male</option>
                        <option>Female</option>
                        <option>Other</option>
                    </select>
                    <button type="submit" className="flex items-center justify-center gap-2 w-full bg-indigo-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-indigo-700 transition-colors sm:col-span-2 lg:col-span-4">
                        <FaPlus /> Add Child
                    </button>
                </form>
            </div>

            {/* Children List (now responsive) */}
            <div className="bg-white p-6 md:p-8 rounded-lg shadow-lg">
                <h2 className="text-2xl font-bold text-gray-800 mb-6">Your Children</h2>
                {loading ? <p>Loading...</p> : children.length > 0 ? (
                    <div className="space-y-4">
                        {children.map(child => (
                            <div key={child._id} className="bg-gray-50 p-4 rounded-md flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4 transition-shadow hover:shadow-md">
                                <div className="text-center sm:text-left">
                                    <p className="font-bold text-lg text-gray-900">{child.name}</p>
                                    <p className="text-sm text-gray-600">DOB: {new Date(child.dateOfBirth).toLocaleDateString()}</p>
                                </div>
                                <Link to={`/child/${child._id}`} className="w-full sm:w-auto text-center bg-indigo-600 text-white font-semibold px-5 py-2 rounded-lg hover:bg-indigo-700 transition-colors">
                                    View Schedule
                                </Link>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className="text-gray-500">You have not added any children yet. Use the form above to get started.</p>
                )}
            </div>
        </ParentLayout>
    );
};

export default DashboardPage;