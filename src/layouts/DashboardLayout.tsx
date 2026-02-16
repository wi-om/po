import React, { useState } from 'react';
import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { UserRole } from '../types';
import {
    LayoutDashboard,
    FileText,
    CheckCircle,
    Settings,
    Users,
    Building,
    LogOut,
    Menu,
    X,
    Bell,
    Briefcase,
    ChevronRight,
    Search
} from 'lucide-react';
import { Button } from '../components/ui/base';

const DashboardLayout: React.FC = () => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const [sidebarOpen, setSidebarOpen] = useState(true);

    React.useEffect(() => {
        if (!user) {
            navigate('/login');
        }
    }, [user, navigate]);

    if (!user) return null;

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const NavItem = ({ to, icon: Icon, label, badge }: { to: string, icon: any, label: string, badge?: number }) => (
        <NavLink
            to={to}
            className={({ isActive }) =>
                `group flex items-center justify-between px-4 py-3 rounded-xl transition-all duration-200 mx-2 mb-1 ${isActive
                    ? 'bg-blue-50 text-blue-700 shadow-sm shadow-blue-100/50'
                    : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'
                }`
            }
        >
            {({ isActive }) => (
                <>
                    <div className="flex items-center space-x-3">
                        <Icon className={`w-5 h-5 transition-transform group-hover:scale-110 ${isActive ? 'text-blue-600' : 'text-slate-400 group-hover:text-slate-600'}`} />
                        <span className="font-semibold text-sm tracking-wide">{label}</span>
                    </div>
                    {badge && (
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${isActive ? 'bg-blue-100 text-blue-700' : 'bg-slate-100 text-slate-500'}`}>
                            {badge}
                        </span>
                    )}
                    {!isActive && !badge && (
                        <ChevronRight className="w-3 h-3 text-slate-300 opacity-0 group-hover:opacity-100 transition-opacity" />
                    )}
                </>
            )}
        </NavLink>
    );

    return (
        <div className="flex h-screen bg-[#FDFDFD]">
            {/* Sidebar */}
            <aside
                className={`
          fixed inset-y-0 left-0 z-50 w-72 bg-white border-r border-slate-100 transform transition-transform duration-300 ease-in-out shadow-[4px_0_24px_-12px_rgba(0,0,0,0.05)]
          ${sidebarOpen ? 'translate-x-0' : '-translate-x-full'}
          md:relative md:translate-x-0
        `}
            >
                <div className="flex flex-col h-full bg-white">
                    <div className="flex items-center justify-between px-6 py-8">
                        <div className="flex items-center space-x-3">
                            <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center shadow-lg shadow-blue-600/20 text-white">
                                <span className="font-bold text-xl">P</span>
                            </div>
                            <div>
                                <h1 className="text-lg font-bold text-slate-900 tracking-tight leading-none">POMS</h1>
                                <p className="text-[10px] text-slate-400 font-bold tracking-widest uppercase mt-1">Enterprise</p>
                            </div>
                        </div>
                        <button
                            onClick={() => setSidebarOpen(false)}
                            className="md:hidden text-slate-400 hover:text-slate-800"
                        >
                            <X className="w-6 h-6" />
                        </button>
                    </div>

                    <div className="px-6 mb-6">
                        <div className="relative group">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 group-focus-within:text-blue-500 transition-colors" />
                            <input
                                type="text"
                                placeholder="Quick search..."
                                className="w-full bg-slate-50 border border-slate-100 rounded-xl py-2.5 pl-10 pr-4 text-xs text-slate-700 placeholder:text-slate-400 focus:outline-none focus:bg-white focus:border-blue-200 focus:ring-4 focus:ring-blue-50/50 transition-all font-medium"
                            />
                        </div>
                    </div>

                    <nav className="flex-1 px-4 space-y-1 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-200 scrollbar-track-transparent">
                        <p className="px-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-3 mt-4">Main Menu</p>
                        <NavItem to="/" icon={LayoutDashboard} label="Dashboard" />
                        <NavItem to="/purchase-orders" icon={FileText} label="Purchase Orders" />

                        {(user.role === UserRole.MANAGER || user.role === UserRole.CEO) && (
                            <NavItem to="/approvals/pending" icon={CheckCircle} label="Approvals" badge={3} />
                        )}

                        <NavItem to="/notifications" icon={Bell} label="Notifications" />

                        {user.role === UserRole.ADMIN && (
                            <>
                                <div className="pt-8 pb-2">
                                    <p className="px-4 text-[10px] font-bold text-slate-400 uppercase tracking-widest">Administration</p>
                                </div>
                                <NavItem to="/admin/users" icon={Users} label="User Management" />
                                <NavItem to="/admin/companies" icon={Building} label="Companies" />
                                <NavItem to="/admin/purchaser-profiles" icon={Briefcase} label="Purchaser Profiles" />
                                <NavItem to="/admin/vendors" icon={Users} label="Vendor Database" />
                                <NavItem to="/admin/settings" icon={Settings} label="System Settings" />
                            </>
                        )}
                    </nav>

                    <div className="p-4 m-4 rounded-2xl bg-slate-50 border border-slate-100">
                        <div className="flex items-center gap-3 mb-4 px-2">
                            <div className="w-9 h-9 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-600 font-bold text-xs shadow-sm">
                                {user.name.charAt(0)}
                            </div>
                            <div className="overflow-hidden">
                                <p className="text-sm font-bold text-slate-800 truncate">{user.name}</p>
                                <p className="text-xs text-slate-500 truncate capitalize font-medium">{user.role}</p>
                            </div>
                        </div>
                        <button
                            onClick={handleLogout}
                            className="flex items-center justify-center w-full space-x-2 px-4 py-2 bg-white border border-slate-200 text-slate-600 hover:bg-rose-50 hover:text-rose-600 hover:border-rose-100 rounded-xl transition-all text-xs font-bold shadow-sm"
                        >
                            <LogOut className="w-4 h-4" />
                            <span>Sign Out</span>
                        </button>
                    </div>
                </div>
            </aside>

            {/* Main Content */}
            <div className="flex-1 flex flex-col min-w-0 overflow-hidden bg-[#FDFDFD]">
                {/* Top Header */}
                <header className="bg-white/80 backdrop-blur-md border-b border-slate-100 h-16 flex items-center justify-between px-8 sticky top-0 z-40">
                    <div className="flex items-center gap-4">
                        <button
                            onClick={() => setSidebarOpen(!sidebarOpen)}
                            className="md:hidden text-slate-500 hover:text-slate-800"
                        >
                            <Menu className="w-6 h-6" />
                        </button>
                        <div className="md:hidden flex items-center space-x-2">
                            <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                                <span className="text-white font-bold text-lg">P</span>
                            </div>
                        </div>
                    </div>

                    <div className="flex items-center ml-auto space-x-6">
                        <div className="relative group cursor-pointer p-2 hover:bg-slate-50 rounded-full transition-colors">
                            <Bell className="w-5 h-5 text-slate-400 group-hover:text-slate-600" />
                            <span className="absolute top-2 right-2 w-2 h-2 bg-rose-500 rounded-full border border-white"></span>
                        </div>
                        <div className="h-8 w-[1px] bg-slate-100 mx-2"></div>
                        <div className="flex items-center gap-3 cursor-pointer group">
                            <div className="text-right hidden sm:block">
                                <p className="text-sm font-bold text-slate-700 group-hover:text-blue-600 transition-colors">{user.name}</p>
                                <p className="text-[10px] text-slate-400 uppercase tracking-widest text-right font-semibold">{user.role}</p>
                            </div>
                            <div className="w-9 h-9 rounded-full bg-white flex items-center justify-center text-blue-600 font-bold border border-slate-200 group-hover:border-blue-300 transition-all shadow-sm">
                                {user.name.charAt(0)}
                            </div>
                        </div>
                    </div>
                </header>

                {/* Page Content */}
                <main className="flex-1 overflow-y-auto w-full">
                    <div className="min-h-full p-6 md:p-8 w-full max-w-[1920px] mx-auto">
                        <Outlet />
                    </div>
                </main>
            </div>
        </div>
    );
};

export default DashboardLayout;
