
import React, { useState, useEffect } from 'react';
import type { PurchaseOrder } from '../../types';
import { POStatus } from '../../types';
import { DataTable } from '../../components/ui/data-table';
import { useNavigate } from 'react-router-dom';
import { Badge, Button } from '../../components/ui/base';
import { Input, Select } from '../../components/ui/form-elements';
import { formatCurrency, formatDate } from '../../utils/format';
import { Plus, Search } from 'lucide-react';
import { cn } from '../../components/ui/base';
import { PORepository } from '../../utils/storage';

const statusColors: Record<POStatus, string> = {
    [POStatus.DRAFT]: 'bg-slate-100 text-slate-600 border border-slate-200',
    [POStatus.SUBMITTED]: 'bg-blue-50 text-blue-600 border border-blue-200',
    [POStatus.APPROVED]: 'bg-emerald-50 text-emerald-600 border border-emerald-200',
    [POStatus.REJECTED]: 'bg-rose-50 text-rose-600 border border-rose-200',
    [POStatus.CLOSED]: 'bg-purple-50 text-purple-600 border border-purple-200',
};

const PurchaseOrderList: React.FC = () => {
    const navigate = useNavigate();
    const [orders, setOrders] = useState<PurchaseOrder[]>([]);
    const [filterStatus, setFilterStatus] = useState<POStatus | 'ALL'>('ALL');
    const [searchTerm, setSearchTerm] = useState('');

    useEffect(() => {
        // Load from LocalStorage via Repository
        setOrders(PORepository.getAll());
    }, []);

    const filteredData = orders.filter((po) => {
        const matchesStatus = filterStatus === 'ALL' || po.status === filterStatus;
        const matchesSearch = po.po_number.toLowerCase().includes(searchTerm.toLowerCase()) ||
            (po.vendor_snapshot?.vendor_company_name || '').toLowerCase().includes(searchTerm.toLowerCase());
        return matchesStatus && matchesSearch;
    });

    const columns = [
        { header: 'PO Number', accessor: (po: PurchaseOrder) => po.po_number, className: "font-mono font-medium text-slate-700" },
        { header: 'Date', accessor: (po: PurchaseOrder) => formatDate(po.po_date) },
        { header: 'Vendor', accessor: (po: PurchaseOrder) => po.vendor_snapshot?.vendor_company_name || 'N/A' },
        { header: 'Total', accessor: (po: PurchaseOrder) => formatCurrency(po.total_amount, po.currency), className: "font-mono text-right font-semibold text-slate-900" },
        {
            header: 'Status', accessor: (po: PurchaseOrder) => (
                <Badge className={cn("rounded-md px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider shadow-none", statusColors[po.status])}>
                    {po.status}
                </Badge>
            )
        },
        { header: 'Approver', accessor: (po: PurchaseOrder) => <span className="text-xs uppercase tracking-wider font-semibold text-slate-400">{po.current_approver_role || '-'}</span> },
        {
            header: 'Actions', accessor: (po: PurchaseOrder) => (
                <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-slate-400 hover:text-slate-900" onClick={(e) => { e.stopPropagation(); navigate(`/purchase-orders/${po.id}`); }}>
                    <span className="sr-only">View</span>
                    <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M2 12s3-7 10-7 10 7 10 7-3 7-10 7-10-7-10-7Z" /><circle cx="12" cy="12" r="3" /></svg>
                </Button>
            ),
            className: "text-right"
        },
    ];

    return (
        <div className="space-y-8 animate-in fade-in duration-500 max-w-[1920px] mx-auto p-8">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900">Purchase Orders</h1>
                    <p className="text-slate-500 mt-1">Manage and track all purchase orders.</p>
                </div>
                <Button onClick={() => navigate('/purchase-orders/create')} className="bg-slate-900 hover:bg-slate-800 text-white shadow-lg shadow-slate-900/20 px-6 h-11 rounded-xl active:scale-95 transition-all">
                    <Plus className="mr-2 h-4 w-4" /> Create PO
                </Button>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 items-center mb-6">
                <div className="relative w-full sm:w-80">
                    <Input
                        placeholder="Search PO or Vendor..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="pl-10 h-11"
                    />
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                </div>
                <div className="w-full sm:w-48">
                    <Select
                        value={filterStatus}
                        onChange={(e) => setFilterStatus(e.target.value as POStatus | 'ALL')}
                        className="h-11"
                    >
                        <option value="ALL">All Statuses</option>
                        {Object.values(POStatus).map((s) => (
                            <option key={s} value={s}>{s}</option>
                        ))}
                    </Select>
                </div>
            </div>

            <DataTable<PurchaseOrder>
                data={filteredData}
                columns={columns} // @ts-ignore
                onRowClick={(po) => navigate(`/purchase-orders/${po.id}`)}
            />
        </div>
    );
};

export default PurchaseOrderList;
