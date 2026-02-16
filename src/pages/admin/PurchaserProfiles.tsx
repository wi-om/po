
import React from 'react';
import { purchaserProfiles } from '../../mock/data';
import type { PurchaserProfile } from '../../types';
import { DataTable } from '../../components/ui/data-table';
import { Button } from '../../components/ui/base';
import { Edit, Plus } from 'lucide-react';

const AdminPurchaserProfiles: React.FC = () => {
    const columns = [
        { header: 'Company Name', accessor: (p: PurchaserProfile) => p.company_name, className: 'font-medium text-slate-700' },
        { header: 'Contact Person', accessor: (p: PurchaserProfile) => p.contact_person },
        { header: 'Email', accessor: (p: PurchaserProfile) => <a href={`mailto:${p.email}`} className="text-blue-600 hover:text-blue-800 hover:underline transition-colors">{p.email}</a> },
        { header: 'TRN', accessor: (p: PurchaserProfile) => <span className="font-mono text-slate-500">{p.trn || '-'}</span> },
        {
            header: 'Actions', accessor: () => (
                <div className="flex space-x-1 justify-end" onClick={(e) => e.stopPropagation()}>
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-slate-400 hover:text-slate-900" onClick={() => console.log('Edit profile')}>
                        <Edit className="w-4 h-4" />
                    </Button>
                </div>
            ),
            className: "text-right"
        }
    ];

    return (
        <div className="space-y-8 animate-in fade-in duration-500 max-w-[1920px] mx-auto p-8">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900">Purchaser Profiles</h1>
                    <p className="text-slate-500 mt-1">Manage billing entities and purchaser details.</p>
                </div>
                <Button className="bg-slate-900 hover:bg-slate-800 text-white shadow-lg shadow-slate-900/20 px-6 h-11 rounded-xl active:scale-95 transition-all">
                    <Plus className="mr-2 h-4 w-4" /> Add Profile
                </Button>
            </div>

            <DataTable data={purchaserProfiles} columns={columns} />
        </div>
    );
};

export default AdminPurchaserProfiles;
