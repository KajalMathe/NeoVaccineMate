import React from 'react';

const StatCard = ({ icon, title, value, color }) => (
    <div className="bg-white p-6 rounded-lg shadow-lg flex items-center space-x-4 transition-transform transform hover:-translate-y-1">
        <div className={`bg-${color}-100 p-4 rounded-full`}>{icon}</div>
        <div>
            <p className="text-sm font-medium text-gray-500">{title}</p>
            <p className="text-3xl font-bold text-gray-900">{value}</p>
        </div>
    </div>
);

export default StatCard;