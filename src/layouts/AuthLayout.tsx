
import React from 'react';
import { Outlet } from 'react-router-dom';

const AuthLayout: React.FC = () => {
    return (
        <div className="flex items-center justify-center h-screen bg-gray-50 dark:bg-gray-900">
            <div className="w-full max-w-md p-8 bg-white dark:bg-gray-800 rounded-lg shadow-lg">
                <div className="flex justify-center mb-6">
                    <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center">
                        <span className="text-white font-bold text-3xl">P</span>
                    </div>
                </div>
                <h2 className="text-2xl font-bold text-center text-gray-900 dark:text-white mb-8">Purchase Order Management System</h2>
                <Outlet />
            </div>
        </div>
    );
};

export default AuthLayout;
