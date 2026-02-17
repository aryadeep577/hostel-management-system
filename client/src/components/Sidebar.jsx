import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Home, Users, Bed, AlertCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const Sidebar = () => {
    const location = useLocation();

    const links = [
        { path: '/', name: 'Dashboard', icon: Home },
        { path: '/students', name: 'Students', icon: Users },
        { path: '/rooms', name: 'Rooms', icon: Bed },
        { path: '/complaints', name: 'Complaints', icon: AlertCircle },
    ];

    return (
        <div className="hidden md:flex flex-col w-64 bg-white border-r">
            <div className="flex items-center justify-center h-16 border-b">
                <span className="text-xl font-bold text-indigo-600">HostelManager</span>
            </div>
            <div className="flex-1 overflow-y-auto py-4">
                <nav className="px-2 space-y-1">
                    {links.map((item) => {
                        const Icon = item.icon;
                        const isActive = location.pathname === item.path;
                        return (
                            <Link
                                key={item.name}
                                to={item.path}
                                className={`flex items-center px-4 py-2 text-sm font-medium rounded-md transition-colors duration-200 ${isActive
                                        ? 'bg-indigo-50 text-indigo-600'
                                        : 'text-gray-600 hover:bg-gray-50 hover:text-gray-900'
                                    }`}
                            >
                                <Icon className="mr-3 h-5 w-5" />
                                {item.name}
                                {isActive && (
                                    <motion.div
                                        layoutId="sidebar-active"
                                        className="absolute left-0 w-1 h-8 bg-indigo-600 rounded-r-full"
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        exit={{ opacity: 0 }}
                                    />
                                )}
                            </Link>
                        );
                    })}
                </nav>
            </div>
        </div>
    );
};

export default Sidebar;
