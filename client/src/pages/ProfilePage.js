import React, { useState, useEffect } from 'react';
import ParentLayout from '../components/ParentLayout';
import api from '../services/api';
import { FaUserEdit, FaLock } from 'react-icons/fa';

const ProfilePage = () => {
    const [user, setUser] = useState({ name: '', email: '' });
    const [passwordData, setPasswordData] = useState({ currentPassword: '', newPassword: '', confirmNewPassword: '' });
    
    // State for feedback messages
    const [detailsMessage, setDetailsMessage] = useState({ type: '', text: '' });
    const [passwordMessage, setPasswordMessage] = useState({ type: '', text: '' });

    useEffect(() => {
        const fetchUser = async () => {
            try {
                const res = await api.get('/users/me');
                setUser(res.data);
            } catch (err) {
                console.error("Failed to fetch user data", err);
            }
        };
        fetchUser();
    }, []);

    const onDetailsChange = (e) => setUser({ ...user, [e.target.name]: e.target.value });
    const onPasswordChange = (e) => setPasswordData({ ...passwordData, [e.target.name]: e.target.value });

    const handleUpdateDetails = async (e) => {
        e.preventDefault();
        setDetailsMessage({ type: '', text: '' });
        try {
            const res = await api.put('/users/update-details', { name: user.name });
            setDetailsMessage({ type: 'success', text: res.data.msg });
        } catch (err) {
            const errorMsg = err.response?.data?.errors?.[0]?.msg || err.response?.data?.msg || 'Failed to update profile.';
            setDetailsMessage({ type: 'error', text: errorMsg });
        }
    };

    const handleChangePassword = async (e) => {
        e.preventDefault();
        setPasswordMessage({ type: '', text: '' });
        if (passwordData.newPassword !== passwordData.confirmNewPassword) {
            return setPasswordMessage({ type: 'error', text: 'New passwords do not match.' });
        }
        try {
            const res = await api.put('/users/change-password', {
                currentPassword: passwordData.currentPassword,
                newPassword: passwordData.newPassword,
            });
            setPasswordMessage({ type: 'success', text: res.data.msg });
            setPasswordData({ currentPassword: '', newPassword: '', confirmNewPassword: '' }); // Clear fields
        } catch (err) {
            const errorMsg = err.response?.data?.msg || 'Failed to change password.';
            setPasswordMessage({ type: 'error', text: errorMsg });
        }
    };
    
    const inputStyle = "block w-full px-4 py-3 text-base text-gray-700 bg-gray-100 border border-transparent rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500";
    const buttonStyle = "w-full bg-indigo-600 text-white font-bold py-3 px-4 rounded-lg hover:bg-indigo-700 transition-colors";

    return (
        <ParentLayout>
            <h1 className="text-4xl font-extrabold text-gray-900 mb-8">My Profile</h1>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Update Details Card */}
                <div className="bg-white p-8 rounded-lg shadow-lg">
                    <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3"><FaUserEdit /> Update Your Details</h2>
                    <form onSubmit={handleUpdateDetails} className="space-y-4">
                        <div>
                            <label className="text-sm font-medium text-gray-600">Full Name</label>
                            <input type="text" name="name" value={user.name} onChange={onDetailsChange} className={inputStyle} />
                        </div>
                        <div>
                            <label className="text-sm font-medium text-gray-600">Email Address (cannot be changed)</label>
                            <input type="email" name="email" value={user.email} disabled className={inputStyle + " cursor-not-allowed bg-gray-200"} />
                        </div>
                        {detailsMessage.text && (
                            <div className={`p-3 rounded-md text-center text-sm ${detailsMessage.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                {detailsMessage.text}
                            </div>
                        )}
                        <button type="submit" className={buttonStyle}>Save Changes</button>
                    </form>
                </div>

                {/* Change Password Card */}
                <div className="bg-white p-8 rounded-lg shadow-lg">
                    <h2 className="text-2xl font-bold text-gray-800 mb-6 flex items-center gap-3"><FaLock /> Change Password</h2>
                    <form onSubmit={handleChangePassword} className="space-y-4">
                        <div>
                            <label className="text-sm font-medium text-gray-600">Current Password</label>
                            <input type="password" name="currentPassword" value={passwordData.currentPassword} onChange={onPasswordChange} required className={inputStyle} />
                        </div>
                        <div>
                            <label className="text-sm font-medium text-gray-600">New Password</label>
                            <input type="password" name="newPassword" value={passwordData.newPassword} onChange={onPasswordChange} required className={inputStyle} />
                        </div>
                        <div>
                            <label className="text-sm font-medium text-gray-600">Confirm New Password</label>
                            <input type="password" name="confirmNewPassword" value={passwordData.confirmNewPassword} onChange={onPasswordChange} required className={inputStyle} />
                        </div>
                        {passwordMessage.text && (
                            <div className={`p-3 rounded-md text-center text-sm ${passwordMessage.type === 'success' ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                                {passwordMessage.text}
                            </div>
                        )}
                        <button type="submit" className={buttonStyle}>Update Password</button>
                    </form>
                </div>
            </div>
        </ParentLayout>
    );
};

export default ProfilePage;