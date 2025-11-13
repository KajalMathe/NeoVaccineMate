import React, { useState, useEffect, useCallback } from 'react';
import ParentLayout from '../components/ParentLayout';
import api from '../services/api';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { FaPlus, FaRulerVertical, FaWeight } from 'react-icons/fa';

const GrowthTrackerPage = () => {
    const [children, setChildren] = useState([]);
    const [selectedChildId, setSelectedChildId] = useState('');
    const [records, setRecords] = useState([]);
    const [formData, setFormData] = useState({ date: '', weight: '', height: '' });
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const fetchChildren = useCallback(async () => {
        try {
            const res = await api.get('/children');
            setChildren(res.data);
            if (res.data.length > 0) {
                setSelectedChildId(res.data[0]._id);
            } else {
                setLoading(false);
            }
        } catch (err) {
            setError('Could not load children data.');
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchChildren();
    }, [fetchChildren]);

    const fetchRecords = useCallback(async () => {
        if (selectedChildId) {
            try {
                const res = await api.get(`/children/${selectedChildId}/growth`);
                setRecords(res.data.map(r => ({ ...r, date: new Date(r.date).toLocaleDateString() })));
            } catch (err) {
                setError('Could not load growth records.');
            } finally {
                setLoading(false);
            }
        }
    }, [selectedChildId]);

    useEffect(() => {
        fetchRecords();
    }, [fetchRecords]);

    const onChange = (e) => setFormData({ ...formData, [e.target.name]: e.target.value });

    const onSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post(`/children/${selectedChildId}/growth`, formData);
            fetchRecords(); // Re-fetch records to update the chart and table
            setFormData({ date: '', weight: '', height: '' });
        } catch (err) {
            setError(err.response?.data?.errors?.[0]?.msg || 'Failed to add record.');
        }
    };
    
    const inputStyle = "block w-full px-4 py-3 text-base text-gray-700 bg-gray-100 border border-transparent rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500";
    const buttonStyle = "w-full flex items-center justify-center gap-2 bg-indigo-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-indigo-700";

    return (
        <ParentLayout>
            <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-8">Growth Tracker</h1>
            
            {loading ? <p>Loading data...</p> : error ? <div className="p-4 bg-red-100 text-red-700 rounded-md">{error}</div> : children.length === 0 ? (
                <div className="bg-white p-10 rounded-lg shadow-lg text-center">
                    <h2 className="text-2xl font-bold text-gray-800">No Children Found</h2>
                    <p className="text-gray-600 mt-2">Please add a child on the dashboard to start tracking their growth.</p>
                </div>
            ) : (
                <>
                    <div className="mb-6">
                        <label htmlFor="childSelect" className="text-sm font-medium text-gray-600">Select a Child:</label>
                        <select id="childSelect" value={selectedChildId} onChange={(e) => setSelectedChildId(e.target.value)} className="mt-1 block w-full md:w-1/3 px-4 py-3 bg-white border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500">
                            {children.map(c => <option key={c._id} value={c._id}>{c.name}</option>)}
                        </select>
                    </div>

                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        {/* Chart and Data Table */}
                        <div className="lg:col-span-2 space-y-8">
                            <div className="bg-white p-6 rounded-lg shadow-lg">
                                <h2 className="text-2xl font-bold text-gray-800 mb-4">Growth Chart</h2>
                                {records.length > 0 ? (
                                    <ResponsiveContainer width="100%" height={400}>
                                        <LineChart data={records}>
                                            <CartesianGrid strokeDasharray="3 3" />
                                            <XAxis dataKey="date" />
                                            <YAxis yAxisId="left" label={{ value: 'Weight (kg)', angle: -90, position: 'insideLeft' }} />
                                            <YAxis yAxisId="right" orientation="right" label={{ value: 'Height (cm)', angle: -90, position: 'insideRight' }} />
                                            <Tooltip />
                                            <Legend />
                                            <Line yAxisId="left" type="monotone" dataKey="weight" stroke="#8884d8" name="Weight (kg)" activeDot={{ r: 8 }} />
                                            <Line yAxisId="right" type="monotone" dataKey="height" stroke="#82ca9d" name="Height (cm)" />
                                        </LineChart>
                                    </ResponsiveContainer>
                                ) : (
                                    <p className="text-center text-gray-500 py-16">No growth records found for this child. Add a record to see the chart.</p>
                                )}
                            </div>

                            <div className="bg-white p-6 rounded-lg shadow-lg">
                                <h2 className="text-2xl font-bold text-gray-800 mb-4">Growth Records</h2>
                                <div className="hidden md:block overflow-x-auto">
                                    <table className="min-w-full divide-y divide-gray-200">
                                        {/* Desktop Table */}
                                    </table>
                                </div>
                                <div className="md:hidden space-y-3">
                                    {records.map(r => (
                                        <div key={r._id} className="bg-gray-50 p-3 rounded-lg flex justify-between items-center">
                                            <span className="font-medium">{r.date}</span>
                                            <div className="flex gap-4">
                                                <span className="text-sm flex items-center gap-1"><FaWeight className="text-indigo-500"/> {r.weight} kg</span>
                                                <span className="text-sm flex items-center gap-1"><FaRulerVertical className="text-green-500"/> {r.height} cm</span>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                        
                        {/* Add Record Form */}
                        <div className="bg-white p-6 rounded-lg shadow-lg h-fit">
                            <h2 className="text-2xl font-bold text-gray-800 mb-4">Add New Record</h2>
                            <form onSubmit={onSubmit} className="space-y-4">
                                <input type="date" name="date" value={formData.date} onChange={onChange} required className={inputStyle}/>
                                <input type="number" step="0.01" name="weight" value={formData.weight} onChange={onChange} required placeholder="Weight (kg)" className={inputStyle}/>
                                <input type="number" step="0.1" name="height" value={formData.height} onChange={onChange} required placeholder="Height (cm)" className={inputStyle}/>
                                <button type="submit" className={buttonStyle}><FaPlus /> Add Record</button>
                            </form>
                        </div>
                    </div>
                </>
            )}
        </ParentLayout>
    );
};

export default GrowthTrackerPage;