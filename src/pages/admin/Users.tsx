
import React from 'react';
import { users } from '../../mock/data';
import type { User } from '../../types';
import { DataTable } from '../../components/ui/data-table';
import { Badge, Button } from '../../components/ui/base';
import { Edit, UserPlus } from 'lucide-react';

const AdminUsers: React.FC = () => {
    const columns = [
        { header: 'Name', accessor: (user: User) => user.name, className: 'font-medium' },
        { header: 'Email', accessor: (user: User) => user.email },
        { header: 'Role', accessor: (user: User) => <Badge variant="outline">{user.role}</Badge> },
        { header: 'Status', accessor: (user: User) => <Badge variant={user.is_active ? 'success' : 'destructive'} className={user.is_active ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>{user.is_active ? 'Active' : 'Inactive'}</Badge> },
        {
            header: 'Actions', accessor: (_user: User) => (
                <div className="flex space-x-2">
                    <Button variant="ghost" size="sm"><Edit className="w-4 h-4" /></Button>
                </div>
            )
        }
    ];

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold">Manage Users</h1>
                <Button>
                    <UserPlus className="mr-2 h-4 w-4" /> Add User
                </Button>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border">
                <DataTable data={users} columns={columns} />
            </div>
        </div>
    );
};

export default AdminUsers;
