
import React from 'react';
import { vendors } from '../../mock/data';
import type { Vendor } from '../../types';
import { VendorType } from '../../types';
import { DataTable } from '../../components/ui/data-table';
import { Badge, Button } from '../../components/ui/base';
import { Edit, Plus } from 'lucide-react';

const AdminVendors: React.FC = () => {
    const columns = [
        { header: 'Company Name', accessor: (vendor: Vendor) => vendor.vendor_company_name, className: 'font-medium' },
        { header: 'Contact Person', accessor: (vendor: Vendor) => vendor.contact_person },
        { header: 'Email', accessor: (vendor: Vendor) => <a href={`mailto:${vendor.email}`} className="text-blue-500 hover:underline">{vendor.email}</a> },
        {
            header: 'Type', accessor: (vendor: Vendor) => vendor.vendor_type === VendorType.INSIDE_UAE ?
                <Badge variant="outline" className="bg-orange-100 text-orange-800">Inside UAE</Badge> :
                <Badge variant="outline" className="bg-purple-100 text-purple-800">Outside UAE</Badge>
        },
        {
            header: 'Actions', accessor: (_vendor: Vendor) => (
                <div className="flex space-x-2">
                    <Button variant="ghost" size="sm"><Edit className="w-4 h-4" /></Button>
                </div>
            )
        }
    ];

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold">Manage Vendors</h1>
                <Button>
                    <Plus className="mr-2 h-4 w-4" /> Add Vendor
                </Button>
            </div>
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border">
                <DataTable data={vendors} columns={columns} />
            </div>
        </div>
    );
};

export default AdminVendors;
