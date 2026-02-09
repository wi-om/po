import React, { useState } from 'react';
import { purchaseOrders } from '../../mock/data';
import { DataTable } from '../../components/ui/data-table';
import { useNavigate } from 'react-router-dom';
import type { PurchaseOrder } from '../../types';
import { POStatus } from '../../types';
import { Badge, Button } from '../../components/ui/base';
import { Input, Select } from '../../components/ui/form-elements';
import { formatCurrency, formatDate } from '../../utils/format';
import { Plus } from 'lucide-react';
import { cn } from '../../components/ui/base';

const statusColors: Record<typeof POStatus[keyof typeof POStatus], string> = {
    [POStatus.DRAFT]: 'bg-gray-100 text-gray-800',
    [POStatus.SUBMITTED]: 'bg-blue-100 text-blue-800',
    [POStatus.APPROVED]: 'bg-green-100 text-green-800',
    [POStatus.REJECTED]: 'bg-red-100 text-red-800',
    [POStatus.CLOSED]: 'bg-purple-100 text-purple-800',
};

const PurchaseOrderList: React.FC = () => {
    const navigate = useNavigate();
    const [filterStatus, setFilterStatus] = useState<typeof POStatus[keyof typeof POStatus] | 'ALL'>('ALL');
    const [searchTerm, setSearchTerm] = useState('');

    const filteredData = purchaseOrders.filter((po) => {
        const matchesStatus = filterStatus === 'ALL' || po.status === filterStatus;
        const matchesSearch = po.po_number.toLowerCase().includes(searchTerm.toLowerCase()) ||
            po.vendor_snapshot?.vendor_company_name.toLowerCase().includes(searchTerm.toLowerCase());
        return matchesStatus && matchesSearch;
    });

    const columns = [
        { header: 'PO Number', accessor: (po: PurchaseOrder) => po.po_number, className: "font-mono font-medium" },
        { header: 'Date', accessor: (po: PurchaseOrder) => formatDate(po.po_date) },
        { header: 'Vendor', accessor: (po: PurchaseOrder) => po.vendor_snapshot?.vendor_company_name || 'N/A' },
        { header: 'Total', accessor: (po: PurchaseOrder) => formatCurrency(po.total_amount, po.currency), className: "font-mono text-right" },
        {
            header: 'Status', accessor: (po: PurchaseOrder) => (
                <Badge className={cn("rounded-full px-2 py-1 text-xs font-semibold", statusColors[po.status])}>
                    {po.status}
                </Badge>
            )
        },
        { header: 'Approver', accessor: (po: PurchaseOrder) => po.current_approver_role || '-' },
        {
            header: 'Actions', accessor: (po: PurchaseOrder) => (
                <Button variant="ghost" size="sm" onClick={(e) => { e.stopPropagation(); navigate(`/purchase-orders/${po.id}`); }}>
                    View
                </Button>
            )
        },
    ];

    return (
        <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <h1 className="text-3xl font-bold tracking-tight">Purchase Orders</h1>
                <Button onClick={() => navigate('/purchase-orders/create')}>
                    <Plus className="mr-2 h-4 w-4" /> Create PO
                </Button>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 items-center bg-white dark:bg-gray-800 p-4 rounded-lg border shadow-sm">
                <div className="w-full sm:w-64">
                    <Input
                        placeholder="Search PO or Vendor..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                </div>
                <div className="w-full sm:w-48">
                    <Select
                        value={filterStatus}
                        onChange={(e) => setFilterStatus(e.target.value as typeof POStatus[keyof typeof POStatus] | 'ALL')}
                    >
                        <option value="ALL">All Statuses</option>
                        {Object.values(POStatus).map((s) => (
                            <option key={s} value={s}>{s}</option>
                        ))}
                    </Select>
                </div>
            </div>

            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border">
                <DataTable<PurchaseOrder>
                    data={filteredData}
                    columns={columns} // @ts-ignore - complex generic issue sometimes with ReactNode return
                    onRowClick={(po) => navigate(`/purchase-orders/${po.id}`)}
                />
            </div>
        </div>
    );
};

export default PurchaseOrderList;
