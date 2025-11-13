import React, { useState, useEffect, useCallback } from 'react';
import { useParams, Link } from 'react-router-dom';
import ParentLayout from '../components/ParentLayout';
import api from '../services/api';
import { FaSyringe, FaCheckCircle, FaExclamationTriangle, FaDownload, FaChartPie } from 'react-icons/fa';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';

const ChildDetailPage = () => {
    const { id } = useParams();
    const [child, setChild] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');

    const fetchChild = useCallback(async () => {
        try {
            setLoading(true);
            const res = await api.get(`/children/${id}`);
            setChild(res.data);
        } catch (err) {
            console.error('Failed to fetch child details', err);
            setError('Could not load child data.');
        } finally {
            setLoading(false);
        }
    }, [id]);

    useEffect(() => {
        fetchChild();
    }, [fetchChild]);

    const handleMarkAsGiven = async (vaccineName) => {
        try {
            const res = await api.patch(`/children/${id}/vaccine/${vaccineName}`);
            setChild(res.data);
        } catch (err) {
            console.error('Failed to update vaccine status', err);
            alert('Could not update vaccine status. Please try again.');
        }
    };

    const downloadReport = () => {
        if (!child) return;
        const doc = new jsPDF();
        doc.setFontSize(22);
        doc.text("Vaccination Report", 14, 20);
        doc.setFontSize(16);
        doc.text(`Child Name: ${child.name}`, 14, 30);
        doc.text(`Date of Birth: ${new Date(child.dateOfBirth).toLocaleDateString()}`, 14, 38);
        const tableColumn = ["Vaccine", "Due Date", "Status", "Given On"];
        const tableRows = [];
        child.vaccinationSchedule.forEach(vaccine => {
            tableRows.push([
                vaccine.vaccineName,
                new Date(vaccine.dueDate).toLocaleDateString(),
                vaccine.status.charAt(0).toUpperCase() + vaccine.status.slice(1),
                vaccine.givenDate ? new Date(vaccine.givenDate).toLocaleDateString() : 'N/A'
            ]);
        });
        autoTable(doc, { head: [tableColumn], body: tableRows, startY: 50 });
        doc.save(`${child.name}_vaccination_report.pdf`);
    };
    
    const getStatusInfo = (status, dueDate) => {
        const isOverdue = new Date(dueDate) < new Date() && status !== 'given';
        if (isOverdue) return { icon: <FaExclamationTriangle className="text-red-500" />, text: 'Overdue', color: 'text-red-500' };
        if (status === 'given') return { icon: <FaCheckCircle className="text-green-500" />, text: 'Given', color: 'text-green-500' };
        return { icon: <FaSyringe className="text-blue-500" />, text: 'Due', color: 'text-blue-500' };
    };

    if (loading) return <ParentLayout><div>Loading...</div></ParentLayout>;
    if (error) return <ParentLayout><div className="text-center text-red-500 mt-10">{error}</div></ParentLayout>;
    if (!child) return <ParentLayout><div>Child not found.</div></ParentLayout>;

    const completedVaccines = child.vaccinationSchedule.filter(v => v.status === 'given').length;
    const totalVaccines = child.vaccinationSchedule.length;
    const completionPercentage = totalVaccines > 0 ? Math.round((completedVaccines / totalVaccines) * 100) : 0;

    return (
        <ParentLayout>
            {/* Responsive Header */}
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center mb-6 gap-4">
                <div>
                    <Link to="/dashboard" className="text-indigo-600 hover:underline mb-2 inline-block">&larr; Back to Dashboard</Link>
                    <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900">{child.name}'s Schedule</h1>
                    <p className="text-gray-600 mt-1">Date of Birth: {new Date(child.dateOfBirth).toLocaleDateString()}</p>
                </div>
                <button onClick={downloadReport} className="flex-shrink-0 flex items-center justify-center gap-2 bg-green-500 text-white font-bold py-2 px-4 rounded-lg hover:bg-green-600 transition-colors w-full sm:w-auto">
                    <FaDownload /> Download Report
                </button>
            </div>

            {/* Analytics Card (already responsive) */}
            <div className="bg-white p-6 rounded-lg shadow-lg mb-10">
                <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-3"><FaChartPie /> Immunization Progress</h2>
                <div className="w-full bg-gray-200 rounded-full h-4"><div className="bg-indigo-600 h-4 rounded-full" style={{ width: `${completionPercentage}%` }}></div></div>
                <p className="text-right font-semibold text-indigo-600 mt-2">{completionPercentage}% Complete</p>
                <p className="text-center text-gray-600 mt-1">{completedVaccines} of {totalVaccines} vaccines administered.</p>
            </div>
            
            <div className="bg-white rounded-lg shadow-lg">
                {/* --- DESKTOP TABLE (Hidden on Mobile) --- */}
                <div className="hidden md:block overflow-x-auto">
                    <table className="min-w-full divide-y divide-gray-200">
                        <thead className="bg-gray-50">
                            <tr>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Vaccine</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Due Date</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
                                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Action</th>
                            </tr>
                        </thead>
                        <tbody className="bg-white divide-y divide-gray-200">
                            {child.vaccinationSchedule.map((vaccine, index) => {
                                const statusInfo = getStatusInfo(vaccine.status, vaccine.dueDate);
                                return (
                                    <tr key={index}>
                                        <td className="px-6 py-4 whitespace-nowrap font-medium text-gray-900">{vaccine.vaccineName}</td>
                                        <td className="px-6 py-4 whitespace-nowrap text-gray-600">{new Date(vaccine.dueDate).toLocaleDateString()}</td>
                                        <td className={`px-6 py-4 whitespace-nowrap font-semibold ${statusInfo.color}`}><div className="flex items-center gap-2">{statusInfo.icon}<span>{statusInfo.text}</span></div></td>
                                        <td className="px-6 py-4 whitespace-nowrap">{vaccine.status === 'given' ? (<span className="text-gray-400 italic">Administered on {vaccine.givenDate ? new Date(vaccine.givenDate).toLocaleDateString() : ''}</span>) : (<button onClick={() => handleMarkAsGiven(vaccine.vaccineName)} className="bg-blue-500 text-white text-xs font-bold py-1 px-3 rounded-full hover:bg-blue-600">Mark as Given</button>)}</td>
                                    </tr>
                                );
                            })}
                        </tbody>
                    </table>
                </div>

                {/* --- MOBILE CARD LIST (Visible on Mobile Only) --- */}
                <div className="md:hidden divide-y divide-gray-200">
                    {child.vaccinationSchedule.map((vaccine, index) => {
                        const statusInfo = getStatusInfo(vaccine.status, vaccine.dueDate);
                        return (
                            <div key={index} className="p-4">
                                <div className="flex justify-between items-center">
                                    <span className="font-medium text-gray-900">{vaccine.vaccineName}</span>
                                    <div className={`flex items-center gap-2 text-sm font-semibold ${statusInfo.color}`}>{statusInfo.icon}<span>{statusInfo.text}</span></div>
                                </div>
                                <div className="mt-2 flex justify-between items-center">
                                    <p className="text-sm text-gray-600">Due: {new Date(vaccine.dueDate).toLocaleDateString()}</p>
                                    <div>{vaccine.status === 'given' ? (<span className="text-xs text-gray-400 italic">Given: {vaccine.givenDate ? new Date(vaccine.givenDate).toLocaleDateString() : ''}</span>) : (<button onClick={() => handleMarkAsGiven(vaccine.vaccineName)} className="bg-blue-500 text-white text-xs font-bold py-1 px-3 rounded-full hover:bg-blue-600">Mark as Given</button>)}</div>
                                </div>
                            </div>
                        );
                    })}
                </div>
            </div>
        </ParentLayout>
    );
};

export default ChildDetailPage;