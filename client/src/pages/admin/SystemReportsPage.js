import React, { useState, useEffect } from 'react';
import AdminLayout from '../../components/admin/AdminLayout';
import api from '../../services/api';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer, BarChart, Bar, XAxis, YAxis, CartesianGrid } from 'recharts';

// Colors for the Pie Chart
const COLORS = { 'given': '#10B981', 'due': '#3B82F6', 'overdue': '#EF4444' };

const SystemReportsPage = () => {
    const [vaccineStats, setVaccineStats] = useState([]);
    const [registrationStats, setRegistrationStats] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchReports = async () => {
            try {
                // Fetch both sets of data in parallel
                const [vaccineRes, registrationRes] = await Promise.all([
                    api.get('/admin/reports/vaccination-status'),
                    api.get('/admin/reports/registrations')
                ]);
                
                setVaccineStats(vaccineRes.data.map(item => ({ name: item._id, value: item.count })));
                setRegistrationStats(registrationRes.data);
            } catch (err) {
                console.error("Failed to fetch reports", err);
            } finally {
                setLoading(false);
            }
        };
        fetchReports();
    }, []);

    if (loading) {
        return <AdminLayout><p>Loading reports...</p></AdminLayout>;
    }

    return (
        <AdminLayout>
            <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-8">System Reports</h1>
            
            {/* Responsive grid: 1 column on mobile, 2 on large screens */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                
                {/* Vaccination Status Pie Chart */}
                <div className="bg-white p-6 rounded-lg shadow-lg">
                    <h2 className="text-2xl font-bold text-gray-800 mb-4">Vaccination Status Distribution</h2>
                    <ResponsiveContainer width="100%" height={400}>
                        <PieChart>
                            <Pie data={vaccineStats} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={120} fill="#8884d8" label>
                                {vaccineStats.map((entry, index) => (
                                    <Cell key={`cell-${index}`} fill={COLORS[entry.name]} />
                                ))}
                            </Pie>
                            <Tooltip formatter={(value, name) => [value, name.charAt(0).toUpperCase() + name.slice(1)]} />
                            <Legend formatter={(value) => value.charAt(0).toUpperCase() + value.slice(1)} />
                        </PieChart>
                    </ResponsiveContainer>
                </div>

                {/* User Registrations Bar Chart */}
                <div className="bg-white p-6 rounded-lg shadow-lg">
                    <h2 className="text-2xl font-bold text-gray-800 mb-4">User Registrations by Month</h2>
                    <ResponsiveContainer width="100%" height={400}>
                        <BarChart data={registrationStats} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                            <CartesianGrid strokeDasharray="3 3" />
                            <XAxis dataKey="name" />
                            <YAxis />
                            <Tooltip />
                            <Legend />
                            <Bar dataKey="New Users" fill="#8884d8" />
                        </BarChart>
                    </ResponsiveContainer>
                </div>
                
            </div>
        </AdminLayout>
    );
};

export default SystemReportsPage;