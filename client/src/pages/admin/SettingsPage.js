import React, { useState, useEffect } from 'react';
import AdminLayout from '../../components/admin/AdminLayout';
import api from '../../services/api';
import { FaSave } from 'react-icons/fa';

const SettingsPage = () => {
    const [settings, setSettings] = useState({
        maintenanceMode: false,
        disableRegistrations: false,
        reminderLeadTime: 3,
    });
    const [loading, setLoading] = useState(true);
    const [message, setMessage] = useState('');

    useEffect(() => {
        const fetchSettings = async () => {
            try {
                const res = await api.get('/api/settings');
                setSettings(res.data);
            } catch (err) {
                console.error("Failed to fetch settings", err);
            } finally {
                setLoading(false);
            }
        };
        fetchSettings();
    }, []);

    const handleChange = (e) => {
        const { name, type, checked, value } = e.target;
        setSettings(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setMessage('');
        try {
            await api.put('/api/settings', settings);
            setMessage('Settings saved successfully!');
            setTimeout(() => setMessage(''), 3000); // Clear message after 3s
        } catch (err) {
            setMessage('Failed to save settings.');
            console.error(err);
        }
    };

    const Toggle = ({ label, name, checked, onChange, description }) => (
        <div className="flex items-center justify-between py-4">
            <div>
                <label htmlFor={name} className="font-medium text-gray-800">{label}</label>
                <p className="text-sm text-gray-500">{description}</p>
            </div>
            <label htmlFor={name} className="relative inline-flex items-center cursor-pointer">
                <input type="checkbox" id={name} name={name} checked={checked} onChange={onChange} className="sr-only peer" />
                <div className="w-11 h-6 bg-gray-200 rounded-full peer peer-focus:ring-4 peer-focus:ring-indigo-300 peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-indigo-600"></div>
            </label>
        </div>
    );

    if (loading) {
        return <AdminLayout><p>Loading settings...</p></AdminLayout>;
    }

    return (
        <AdminLayout>
            <h1 className="text-4xl font-extrabold text-gray-900 mb-8">System Settings</h1>

            <div className="bg-white p-8 rounded-lg shadow-lg max-w-2xl">
                <form onSubmit={handleSubmit}>
                    <div className="divide-y divide-gray-200">
                        <Toggle
                            label="Maintenance Mode"
                            name="maintenanceMode"
                            checked={settings.maintenanceMode}
                            onChange={handleChange}
                            description="Temporarily disable access to the parent dashboard."
                        />
                        <Toggle
                            label="Disable New Registrations"
                            name="disableRegistrations"
                            checked={settings.disableRegistrations}
                            onChange={handleChange}
                            description="Prevent new users from signing up."
                        />
                        <div className="py-4">
                            <label htmlFor="reminderLeadTime" className="font-medium text-gray-800">Reminder Lead Time (Days)</label>
                            <p className="text-sm text-gray-500 mb-2">How many days in advance should email reminders be sent?</p>
                            <input
                                type="number"
                                id="reminderLeadTime"
                                name="reminderLeadTime"
                                value={settings.reminderLeadTime}
                                onChange={handleChange}
                                className="w-full px-4 py-2 bg-gray-100 border rounded-lg"
                            />
                        </div>
                    </div>

                    <div className="mt-6 flex items-center gap-4">
                        <button type="submit" className="flex items-center gap-2 bg-indigo-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-indigo-700">
                            <FaSave /> Save Settings
                        </button>
                        {message && <p className="text-green-600 font-medium">{message}</p>}
                    </div>
                </form>
            </div>
        </AdminLayout>
    );
};

export default SettingsPage;