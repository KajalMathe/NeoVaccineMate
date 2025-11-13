import React, { useState, useEffect } from 'react';
import AdminLayout from '../../components/admin/AdminLayout';
import api from '../../services/api';
import { FaEdit, FaTrash, FaPlus, FaTimes } from 'react-icons/fa';
import { motion, AnimatePresence } from 'framer-motion';

const ManageVaccinesPage = () => {
    const [vaccines, setVaccines] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    
    // State for the modal
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isEditing, setIsEditing] = useState(false);
    const [currentVaccine, setCurrentVaccine] = useState({ name: '', description: '', dueInDays: 0 });

    const fetchVaccines = async () => {
        try {
            setLoading(true);
            const res = await api.get('/admin/vaccines');
            setVaccines(res.data);
        } catch (err) {
            setError('Failed to fetch vaccines.');
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchVaccines();
    }, []);

    const handleOpenModalForAdd = () => {
        setIsEditing(false);
        setCurrentVaccine({ name: '', description: '', dueInDays: 0 });
        setIsModalOpen(true);
    };

    const handleOpenModalForEdit = (vaccine) => {
        setIsEditing(true);
        setCurrentVaccine(vaccine);
        setIsModalOpen(true);
    };

    const handleCloseModal = () => setIsModalOpen(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setCurrentVaccine({ ...currentVaccine, [name]: value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            if (isEditing) {
                await api.put(`/admin/vaccines/${currentVaccine._id}`, currentVaccine);
            } else {
                await api.post('/admin/vaccines', currentVaccine);
            }
            fetchVaccines();
            handleCloseModal();
        } catch (err) {
            setError(err.response?.data?.msg || 'Failed to save vaccine.');
            console.error(err);
        }
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this vaccine? This action cannot be undone.')) {
            try {
                await api.delete(`/admin/vaccines/${id}`);
                fetchVaccines();
            } catch (err) {
                setError('Failed to delete vaccine.');
            }
        }
    };

    return (
        <AdminLayout>
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-8 gap-4">
                <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900">Manage Vaccines</h1>
                <button
                    onClick={handleOpenModalForAdd}
                    className="flex items-center justify-center gap-2 bg-indigo-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-indigo-700 transition-colors w-full sm:w-auto"
                >
                    <FaPlus /> Add New Vaccine
                </button>
            </div>
            
            {error && <div className="text-red-500 bg-red-100 p-3 rounded-md mb-4">{error}</div>}

            {loading ? ( <p>Loading vaccines...</p> ) : (
                <>
                    {/* --- DESKTOP TABLE (Hidden on Mobile) --- */}
                    <div className="hidden md:block bg-white rounded-lg shadow-lg overflow-x-auto">
                        <table className="min-w-full divide-y divide-gray-200">
                            <thead className="bg-gray-50">
                                <tr>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Name</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Due (Days After Birth)</th>
                                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Description</th>
                                    <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 uppercase tracking-wider">Actions</th>
                                </tr>
                            </thead>
                            <tbody className="bg-white divide-y divide-gray-200">
                                {vaccines.map((vaccine) => (
                                    <tr key={vaccine._id} className="hover:bg-gray-50">
                                        <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">{vaccine.name}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-gray-600">{vaccine.dueInDays}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-gray-600 truncate max-w-sm">{vaccine.description}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                                            <button onClick={() => handleOpenModalForEdit(vaccine)} className="text-indigo-600 hover:text-indigo-900 mr-4" aria-label={`Edit ${vaccine.name}`}><FaEdit /></button>
                                            <button onClick={() => handleDelete(vaccine._id)} className="text-red-600 hover:text-red-900" aria-label={`Delete ${vaccine.name}`}><FaTrash /></button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>

                    {/* --- MOBILE CARD LIST (Visible on Mobile Only) --- */}
                    <div className="md:hidden space-y-4">
                        {vaccines.map(vaccine => (
                            <div key={vaccine._id} className="bg-white p-4 rounded-lg shadow-md">
                                <div className="font-bold text-gray-900">{vaccine.name}</div>
                                <p className="text-sm text-gray-600 mt-1">Due: {vaccine.dueInDays} days after birth</p>
                                <p className="text-sm text-gray-500 mt-2 truncate">{vaccine.description}</p>
                                <div className="mt-4 flex justify-end gap-4 border-t pt-3">
                                    <button onClick={() => handleOpenModalForEdit(vaccine)} className="flex items-center gap-2 text-indigo-600 font-semibold" aria-label={`Edit ${vaccine.name}`}><FaEdit /> Edit</button>
                                    <button onClick={() => handleDelete(vaccine._id)} className="flex items-center gap-2 text-red-600 font-semibold" aria-label={`Delete ${vaccine.name}`}><FaTrash /> Delete</button>
                                </div>
                            </div>
                        ))}
                    </div>
                </>
            )}

            {/* Add/Edit Modal (already responsive) */}
            <AnimatePresence>
                {isModalOpen && (
                    <motion.div
                        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                        className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4"
                    >
                        <motion.div
                            initial={{ scale: 0.9, y: -20 }} animate={{ scale: 1, y: 0 }} exit={{ scale: 0.9, y: -20 }}
                            className="bg-white rounded-lg shadow-xl p-6 sm:p-8 w-full max-w-lg"
                        >
                            <div className="flex justify-between items-center mb-6">
                                <h2 className="text-2xl font-bold text-gray-800">{isEditing ? 'Edit Vaccine' : 'Add New Vaccine'}</h2>
                                <button onClick={handleCloseModal} className="text-gray-500 hover:text-gray-800"><FaTimes size={20} /></button>
                            </div>
                            <form onSubmit={handleSubmit} className="space-y-4">
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Vaccine Name</label>
                                    <input type="text" name="name" value={currentVaccine.name} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Due In Days (After Birth)</label>
                                    <input type="number" name="dueInDays" value={currentVaccine.dueInDays} onChange={handleChange} required className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500" />
                                </div>
                                <div>
                                    <label className="block text-sm font-medium text-gray-700">Description</label>
                                    <textarea name="description" value={currentVaccine.description} onChange={handleChange} rows="3" className="mt-1 block w-full px-3 py-2 bg-white border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-indigo-500"></textarea>
                                </div>
                                <div className="flex justify-end pt-4">
                                    <button type="button" onClick={handleCloseModal} className="bg-gray-200 text-gray-800 font-bold py-2 px-4 rounded-lg mr-2 hover:bg-gray-300">Cancel</button>
                                    <button type="submit" className="bg-indigo-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-indigo-700">Save Changes</button>
                                </div>
                            </form>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </AdminLayout>
    );
};

export default ManageVaccinesPage;