import React, { useState, useEffect } from 'react';
import AdminLayout from '../../components/admin/AdminLayout';
import StatCard from '../../components/admin/StatCard';
import api from '../../services/api';
import { FaUsers, FaBaby, FaSyringe } from 'react-icons/fa';
import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts';

// Colors for the Pie Chart, matching the status colors on the parent side
const COLORS = { 'given': '#10B981', 'due': '#3B82F6', 'overdue': '#EF4444' };

const AdminDashboardPage = () => {
    const [stats, setStats] = useState({ userCount: 0, childCount: 0, vaccineCount: 0 });
    const [recentUsers, setRecentUsers] = useState([]);
    const [vaccineStats, setVaccineStats] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchDashboardData = async () => {
            try {
                // Fetch all data in parallel for better performance
                const [statsRes, usersRes, vaccineStatusRes] = await Promise.all([
                    api.get('/admin/stats'),
                    api.get('/admin/users'), // This fetches all users
                    api.get('/admin/reports/vaccination-status')
                ]);

                setStats(statsRes.data);
                setRecentUsers(usersRes.data.slice(0, 5)); // Get the 5 most recent users
                setVaccineStats(vaccineStatusRes.data.map(item => ({ name: item._id, value: item.count })));

            } catch (err) {
                console.error("Failed to fetch dashboard data", err);
            } finally {
                setLoading(false);
            }
        };
        fetchDashboardData();
    }, []);

    return (
        <AdminLayout>
            <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-8">Admin Dashboard</h1>
            
            {loading ? <p>Loading dashboard...</p> : (
                <>
                    {/* Stat Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
                        <StatCard icon={<FaUsers className="text-blue-500 text-3xl"/>} title="Total Users" value={stats.userCount} color="blue" />
                        <StatCard icon={<FaBaby className="text-green-500 text-3xl"/>} title="Registered Children" value={stats.childCount} color="green" />
                        <StatCard icon={<FaSyringe className="text-purple-500 text-3xl"/>} title="Master Vaccines" value={stats.vaccineCount} color="purple" />
                    </div>

                    {/* Charts and Recent Activity */}
                    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                        
                        {/* Vaccination Status Chart */}
                        <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-lg">
                            <h2 className="text-2xl font-bold text-gray-800 mb-4">System Vaccination Status</h2>
                            <ResponsiveContainer width="100%" height={300}>
                                <PieChart>
                                    <Pie data={vaccineStats} dataKey="value" nameKey="name" cx="50%" cy="50%" outerRadius={100} label>
                                        {vaccineStats.map((entry, index) => (
                                            <Cell key={`cell-${index}`} fill={COLORS[entry.name.toLowerCase()] || '#8884d8'} />
                                        ))}
                                    </Pie>
                                    <Tooltip formatter={(value, name) => [value, name.charAt(0).toUpperCase() + name.slice(1)]} />
                                    <Legend formatter={(value) => value.charAt(0).toUpperCase() + value.slice(1)} />
                                </PieChart>
                            </ResponsiveContainer>
                        </div>
                        
                        {/* Recent Registrations */}
                        <div className="bg-white p-6 rounded-lg shadow-lg">
                            <h2 className="text-2xl font-bold text-gray-800 mb-4">Recent Registrations</h2>
                            <div className="space-y-4">
                                {recentUsers.map(user => (
                                    <div key={user._id} className="flex items-center space-x-4">
                                        <div className="flex-shrink-0 h-10 w-10 rounded-full bg-gray-200 flex items-center justify-center">
                                            <span className="font-bold text-gray-600">{user.name.charAt(0)}</span>
                                        </div>
                                        <div>
                                            <p className="font-semibold text-gray-900">{user.name}</p>
                                            <p className="text-sm text-gray-500">{new Date(user.createdAt).toLocaleDateString()}</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>

                    </div>
                </>
            )}
        </AdminLayout>
    );
};

export default AdminDashboardPage;