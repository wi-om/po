
import React from 'react';
import { notifications } from '../mock/data';
import { useAuth } from '../context/AuthContext';
import { NotificationStatus, NotificationType } from '../types';
import { Card, CardContent } from '../components/ui/base';
import { Bell, Check, AlertCircle } from 'lucide-react';
import { formatDate } from '../utils/format';

const Notifications: React.FC = () => {
    const { user } = useAuth();
    // In real app, filter by user.id
    const userNotifications = notifications;

    return (
        <div className="space-y-6 max-w-2xl mx-auto">
            <h1 className="text-3xl font-bold flex items-center">
                <Bell className="mr-3 w-8 h-8" />
                Notifications
            </h1>

            <div className="space-y-4">
                {userNotifications.length === 0 ? (
                    <p className="text-gray-500">No new notifications.</p>
                ) : userNotifications.map((notif) => (
                    <Card key={notif.id} className={`border-l-4 ${notif.type === NotificationType.REJECTED ? 'border-red-500' : 'border-blue-500'}`}>
                        <CardContent className="p-4 flex items-start space-x-4">
                            <div className={`mt-1 p-2 rounded-full ${notif.type === NotificationType.REJECTED ? 'bg-red-100 text-red-600' : 'bg-blue-100 text-blue-600'}`}>
                                {notif.type === NotificationType.APPROVED ? <Check className="w-5 h-5" /> :
                                    notif.type === NotificationType.REJECTED ? <AlertCircle className="w-5 h-5" /> :
                                        <Bell className="w-5 h-5" />}
                            </div>
                            <div className="flex-1">
                                <h4 className="font-semibold text-gray-900 dark:text-gray-100">{notif.title}</h4>
                                <p className="text-sm text-gray-600 dark:text-gray-300">{notif.message}</p>
                                <div className="mt-2 flex justify-between items-center text-xs text-gray-400">
                                    <span>{formatDate(notif.created_at)}</span>
                                    <span className={`px-2 py-0.5 rounded-full ${notif.status === NotificationStatus.READ ? 'bg-gray-100' : 'bg-blue-50 text-blue-600 font-bold'}`}>
                                        {notif.status}
                                    </span>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                ))}
            </div>
        </div>
    );
};

export default Notifications;
