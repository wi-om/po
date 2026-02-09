
import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { Card, CardContent, CardHeader, CardTitle, Button } from '../../components/ui/base';
import { PlusCircle, FileText, Upload, CheckCircle, Ban, TrendingUp } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { UserRole } from '../../types';

const Dashboard: React.FC = () => {
    const { user } = useAuth();
    const navigate = useNavigate();

    const stats = [
        { label: 'Total POs', value: 120, icon: TrendingUp, color: 'bg-blue-500' },
        { label: 'Draft', value: 5, icon: FileText, color: 'bg-gray-400' },
        { label: 'Submitted', value: 12, icon: Upload, color: 'bg-yellow-500' },
        { label: 'Approved', value: 85, icon: CheckCircle, color: 'bg-green-500' },
        { label: 'Rejected', value: 18, icon: Ban, color: 'bg-red-500' },
    ];

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-gray-900 dark:text-white">Dashboard</h1>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
                {stats.map((stat, index) => (
                    <Card key={index}>
                        <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                            <CardTitle className="text-sm font-medium">{stat.label}</CardTitle>
                            <stat.icon className={`h-4 w-4 text-muted-foreground ${stat.color} text-white rounded-full p-1`} />
                        </CardHeader>
                        <CardContent>
                            <div className="text-2xl font-bold">{stat.value}</div>
                        </CardContent>
                    </Card>
                ))}
            </div>

            <div className="flex space-x-4">
                <Button onClick={() => navigate('/purchase-orders/create')} className="w-full md:w-auto">
                    <PlusCircle className="mr-2 h-4 w-4" /> Create New PO
                </Button>
                {user?.role !== UserRole.REQUESTER && (
                    <Button variant="outline" onClick={() => navigate('/approvals/pending')} className="w-full md:w-auto">
                        View Pending Approvals
                    </Button>
                )}
            </div>
        </div>
    );
};

export default Dashboard;
