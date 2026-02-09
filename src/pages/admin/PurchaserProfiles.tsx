
import React from 'react';
import { purchaserProfiles } from '../../mock/data';
import type { PurchaserProfile } from '../../types';
import { DataTable } from '../../components/ui/data-table';
import { Button } from '../../components/ui/base';
import { Edit, Plus } from 'lucide-react';

const AdminPurchaserProfiles: React.FC = () => {
    const columns = [
        { header: 'Company Name', accessor: (profile: PurchaserProfile) => profile.company_name, className: 'font-medium' },
        { header: 'Contact Person', accessor: (profile: PurchaserProfile) => profile.contact_person },
        { header: 'Email', accessor: (profile: PurchaserProfile) => <a href={`mailto:${profile.email}`} className="text-blue-500 hover:underline">{profile.email}</a> },
        { header: 'TRN', accessor: (profile: PurchaserProfile) => profile.trn || '-' },
        {
            header: 'Actions', accessor: (_profile: PurchaserProfile) => (
                <div className="flex space-x-2">
                    <Button variant="ghost" size="sm"><Edit className="w-4 h-4" /></Button>
                </div>
            )
        }
    ];

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold">Manage Purchaser Profiles</h1>
                <Button>
                    <Plus className="mr-2 h-4 w-4" /> Add Profile
                </Button>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border">
                <DataTable data={purchaserProfiles} columns={columns} />
            </div>
        </div>
    );
};

export default AdminPurchaserProfiles;
