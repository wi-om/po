import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { Card, CardContent } from '../../components/ui/base';
import { PlusCircle, FileText, Upload, CheckCircle, Ban, TrendingUp } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { UserRole } from '../../types';

const Dashboard: React.FC = () => {
    const { user } = useAuth();
    const navigate = useNavigate();

    const stats = [
        { label: 'Total POs', value: 120, icon: TrendingUp, color: 'text-blue-600', bg: 'bg-blue-50', ring: 'group-hover:ring-blue-100', hover: 'hover:border-blue-200' },
        { label: 'Draft', value: 5, icon: FileText, color: 'text-slate-600', bg: 'bg-slate-100', ring: 'group-hover:ring-slate-200', hover: 'hover:border-slate-300' },
        { label: 'Submitted', value: 12, icon: Upload, color: 'text-amber-600', bg: 'bg-amber-50', ring: 'group-hover:ring-amber-100', hover: 'hover:border-amber-200' },
        { label: 'Approved', value: 85, icon: CheckCircle, color: 'text-emerald-600', bg: 'bg-emerald-50', ring: 'group-hover:ring-emerald-100', hover: 'hover:border-emerald-200' },
        { label: 'Rejected', value: 18, icon: Ban, color: 'text-rose-600', bg: 'bg-rose-50', ring: 'group-hover:ring-rose-100', hover: 'hover:border-rose-200' },
    ];

    return (
        <div className="space-y-8 animate-in fade-in duration-500 p-8 max-w-[1920px] mx-auto">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900 tracking-tight">Dashboard</h1>
                    <p className="text-slate-500 mt-1 font-medium text-sm">Overview of your activity</p>
                </div>
                <div className="flex items-center gap-3">
                    <button
                        onClick={() => navigate('/purchase-orders/create')}
                        className="inline-flex cursor-pointer items-center justify-center px-5 py-2.5 bg-slate-900 text-white text-sm font-semibold rounded-xl shadow-lg shadow-slate-900/10 hover:bg-slate-800 transition-all active:scale-95 duration-200"
                    >
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Create New PO
                    </button>
                    {user?.role !== UserRole.REQUESTER && (
                        <button
                            onClick={() => navigate('/approvals/pending')}
                            className="inline-flex cursor-pointer items-center justify-center px-5 py-2.5 bg-white border border-slate-200 text-slate-700 text-sm font-semibold rounded-xl hover:bg-slate-50 transition-all active:scale-95 duration-200"
                        >
                            <CheckCircle className="mr-2 h-4 w-4 text-slate-400" />
                            View Approvals
                        </button>
                    )}
                </div>
            </div>

            {/* Stats Grid */}
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
                {stats.map((stat, index) => (
                    <div key={index} className={`bg-white rounded-2xl border border-slate-100 p-6 shadow-[0_2px_15px_-3px_rgba(0,0,0,0.02)] hover:shadow-lg transition-all duration-300 group cursor-default ${stat.hover}`}>
                        <div className="flex items-center gap-5">
                            <div className={`h-14 w-14 rounded-2xl flex items-center justify-center flex-shrink-0 ${stat.bg} ${stat.ring} ring-4 ring-transparent transition-all duration-300 transform group-hover:scale-110`}>
                                <stat.icon className={`h-7 w-7 ${stat.color} transition-colors`} />
                            </div>
                            <div className="space-y-1">
                                <p className="text-xs font-semibold uppercase tracking-wider text-slate-400 group-hover:text-slate-500 transition-colors">{stat.label}</p>
                                <h3 className="text-3xl font-bold text-slate-900 leading-none">{stat.value}</h3>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Dashboard;
