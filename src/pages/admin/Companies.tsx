
import React from 'react';
import type { Company } from '../../types';
import { DataTable } from '../../components/ui/data-table';
import { Button } from '../../components/ui/base';
import { Edit, Plus } from 'lucide-react';

// Basic Mock for Companies since it wasn't in mock/data.ts initially
const companies: Company[] = [
    { id: 'c1', name: 'Tech Corp UAE', address: 'Dubai Silicon Oasis, UAE', company_profile_id: 'p1' }
];

const AdminCompanies: React.FC = () => {
    const columns = [
        { header: 'Company Name', accessor: (company: Company) => company.name, className: 'font-medium' },
        { header: 'Address', accessor: (company: Company) => company.address },
        {
            header: 'Actions', accessor: (_company: Company) => (
                <div className="flex space-x-2">
                    <Button variant="ghost" size="sm"><Edit className="w-4 h-4" /></Button>
                </div>
            )
        }
    ];

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold">Manage Companies</h1>
                <Button>
                    <Plus className="mr-2 h-4 w-4" /> Add Company
                </Button>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border">
                <DataTable data={companies} columns={columns} />
            </div>
        </div>
    );
};

export default AdminCompanies;
