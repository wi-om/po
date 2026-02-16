import React from 'react';
import { notifications } from '../mock/data';
import { useAuth } from '../context/AuthContext';
import { NotificationStatus, NotificationType } from '../types';
import { Bell, CheckCircle, XCircle, Info, Clock, CheckCheck } from 'lucide-react';
import { formatDate } from '../utils/format';
import { Button } from '../components/ui/base';

const Notifications: React.FC = () => {
    const { user } = useAuth();
    // In real app, filter by user.id
    const userNotifications = notifications;

    const getIcon = (type: NotificationType) => {
        switch (type) {
            case NotificationType.APPROVED:
                return { icon: CheckCircle, bg: 'bg-emerald-50', text: 'text-emerald-600', ring: 'group-hover:ring-emerald-100' };
            case NotificationType.REJECTED:
                return { icon: XCircle, bg: 'bg-rose-50', text: 'text-rose-600', ring: 'group-hover:ring-rose-100' };
            default:
                return { icon: Info, bg: 'bg-blue-50', text: 'text-blue-600', ring: 'group-hover:ring-blue-100' };
        }
    };

    return (
        <div className="space-y-8 animate-in fade-in duration-500 max-w-[1920px] mx-auto p-8">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900">Notifications</h1>
                    <p className="text-slate-500 mt-1">Stay updated with latest activities and alerts.</p>
                </div>
                <div className="flex gap-3">
                    <Button variant="outline" className="h-10 text-xs font-semibold uppercase tracking-wider text-slate-500 border-slate-200 hover:text-slate-900">
                        <CheckCheck className="mr-2 h-4 w-4" /> Mark all read
                    </Button>
                </div>
            </div>

            <div className="space-y-4 max-w-4xl">
                {userNotifications.length === 0 ? (
                    <div className="text-center py-20 bg-slate-50 rounded-2xl border border-slate-100 border-dashed">
                        <div className="mx-auto w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm mb-4">
                            <Bell className="w-8 h-8 text-slate-300" />
                        </div>
                        <h3 className="text-lg font-medium text-slate-900">No new notifications</h3>
                        <p className="text-slate-500">You're all caught up!</p>
                    </div>
                ) : (
                    userNotifications.map((notif) => {
                        const style = getIcon(notif.type);
                        const isUnread = notif.status === NotificationStatus.PENDING;

                        return (
                            <div
                                key={notif.id}
                                className={`group relative flex gap-5 p-5 rounded-2xl border transition-all duration-200 ${isUnread
                                        ? 'bg-white border-blue-100 shadow-[0_2px_8px_-2px_rgba(59,130,246,0.1)]'
                                        : 'bg-white border-slate-100 hover:border-slate-200'
                                    }`}
                            >
                                {/* Left Icon */}
                                <div className={`flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center transition-all ${style.bg} ${style.text} ${style.ring} ring-4 ring-transparent`}>
                                    <style.icon className="w-6 h-6" />
                                </div>

                                {/* Content */}
                                <div className="flex-1 min-w-0 pt-1">
                                    <div className="flex justify-between items-start gap-4">
                                        <div>
                                            <h4 className={`text-base font-semibold ${isUnread ? 'text-slate-900' : 'text-slate-700'}`}>
                                                {notif.title}
                                            </h4>
                                            <p className="mt-1 text-sm text-slate-500 leading-relaxed">
                                                {notif.message}
                                            </p>
                                        </div>
                                        {isUnread && (
                                            <span className="flex-shrink-0 w-2.5 h-2.5 bg-blue-500 rounded-full ring-4 ring-blue-50" />
                                        )}
                                    </div>

                                    <div className="mt-3 flex items-center gap-4">
                                        <div className="flex items-center text-xs font-medium text-slate-400 font-mono">
                                            <Clock className="w-3.5 h-3.5 mr-1.5" />
                                            {formatDate(notif.created_at)}
                                        </div>
                                        {/* Optional: Add Action Button here later */}
                                    </div>
                                </div>
                            </div>
                        );
                    })
                )}
            </div>
        </div>
    );
};

export default Notifications;
