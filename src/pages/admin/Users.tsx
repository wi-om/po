
import React from 'react';
import { users } from '../../mock/data';
import type { User } from '../../types';
import { UserRole } from '../../types';
import { DataTable } from '../../components/ui/data-table';
import { Badge, Button } from '../../components/ui/base';
import { Edit, UserPlus, Trash2 } from 'lucide-react';

const AdminUsers: React.FC = () => {
    const columns = [
        { header: 'Name', accessor: (u: User) => u.name, className: 'font-medium' },
        { header: 'Email', accessor: (u: User) => u.email },
        { header: 'Role', accessor: (u: User) => <Badge variant="outline">{u.role}</Badge> },
        { header: 'Status', accessor: (u: User) => <Badge variant={u.is_active ? 'success' : 'destructive'} className={u.is_active ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}>{u.is_active ? 'Active' : 'Inactive'}</Badge> },
        {
            header: 'Actions', accessor: (u: User) => (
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
