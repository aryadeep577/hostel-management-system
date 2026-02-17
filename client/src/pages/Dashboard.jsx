import React from 'react';
import { motion } from 'framer-motion';
import { Users, Bed, DollarSign, Activity } from 'lucide-react';

const Card = ({ title, value, icon: Icon, color }) => (
    <motion.div
        whileHover={{ scale: 1.05 }}
        className={`bg-white p-6 rounded-lg shadow-md border-l-4 ${color}`}
    >
        <div className="flex items-center">
            <div className={`p-3 rounded-full ${color.replace('border-', 'bg-').replace('-500', '-100')} text-${color.replace('border-', '')}`}>
                <Icon size={24} />
            </div>
            <div className="ml-4">
                <p className="text-gray-500 text-sm font-medium">{title}</p>
                <p className="text-2xl font-bold text-gray-800">{value}</p>
            </div>
        </div>
    </motion.div>
);

const Dashboard = () => {
    // Placeholder data
    const stats = [
        { title: 'Total Students', value: '150', icon: Users, color: 'border-blue-500' },
        { title: 'Available Rooms', value: '12', icon: Bed, color: 'border-green-500' },
        { title: 'Revenue', value: '$12,500', icon: DollarSign, color: 'border-yellow-500' },
        { title: 'Pending Complaints', value: '5', icon: Activity, color: 'border-red-500' },
    ];

    return (
        <div>
            <h1 className="text-3xl font-semibold text-gray-800 mb-6">Dashboard</h1>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {stats.map((stat, index) => (
                    <Card key={index} {...stat} />
                ))}
            </div>
            {/* Add graphs or recent activity here */}
        </div>
    );
};

export default Dashboard;
