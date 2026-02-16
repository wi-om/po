import React from 'react';
import { vendors } from '../../mock/data';
import type { Vendor } from '../../types';
import { PurchaseLocation } from '../../types';
import { DataTable } from '../../components/ui/data-table';
import { Badge, Button } from '../../components/ui/base';
import { Edit, Plus } from 'lucide-react';

const AdminVendors: React.FC = () => {
    const columns = [
        { header: 'Company Name', accessor: (v: Vendor) => v.vendor_company_name, className: 'font-medium text-slate-700' },
        { header: 'Contact Person', accessor: (v: Vendor) => v.contact_person },
        { header: 'Email', accessor: (v: Vendor) => <a href={`mailto:${v.email}`} className="text-blue-600 hover:text-blue-800 hover:underline transition-colors">{v.email}</a> },
        {
            header: 'Type', accessor: (v: Vendor) => v.vendor_type === PurchaseLocation.INSIDE_UAE ?
                <Badge className="bg-orange-50 text-orange-600 border border-orange-200">Inside UAE</Badge> :
                <Badge className="bg-purple-50 text-purple-600 border border-purple-200">International</Badge>
        },
        {
            header: 'Actions', accessor: (v: Vendor) => (
                <div className="flex space-x-1 justify-end">
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-slate-400 hover:text-slate-900">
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
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900">Vendors</h1>
                    <p className="text-slate-500 mt-1">Manage vendor directory and details.</p>
                </div>
                <Button className="bg-slate-900 hover:bg-slate-800 text-white shadow-lg shadow-slate-900/20 px-6 h-11 rounded-xl active:scale-95 transition-all">
                    <Plus className="mr-2 h-4 w-4" /> Add Vendor
                </Button>
            </div>

            <DataTable data={vendors} columns={columns} />
        </div>
    );
};

export default AdminVendors;
