import React from 'react';
import { purchaseOrders } from '../../mock/data';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import type { PurchaseOrder } from '../../types';
import { POStatus } from '../../types';
import { DataTable } from '../../components/ui/data-table';
import { Button } from '../../components/ui/base';
import { useNavigate } from 'react-router-dom';
import { formatCurrency, formatDate } from '../../utils/format';
import { Check, X, Eye } from 'lucide-react';

const PendingApprovals: React.FC = () => {
    const { user } = useAuth();
    const navigate = useNavigate();

    // Filter POs where status is SUBMITTED and current_approver_role matches user role
    const pendingPOs = purchaseOrders.filter(po =>
        po.status === POStatus.SUBMITTED &&
        po.current_approver_role === user?.role
    );

    const { showToast } = useToast();

    const handleQuickApprove = (e: React.MouseEvent, po: PurchaseOrder) => {
        e.stopPropagation();
        // In real app call API
        showToast(`Approved ${po.po_number}`, 'success');
        // Update mock state locally if needed or refresh
    };

    const columns = [
        { header: 'PO Number', accessor: (po: PurchaseOrder) => po.po_number, className: "font-mono font-medium text-slate-700" },
        { header: 'Date', accessor: (po: PurchaseOrder) => formatDate(po.po_date) },
        { header: 'Requester', accessor: () => 'John Requester' }, // Mock name
        { header: 'Vendor', accessor: (po: PurchaseOrder) => po.vendor_snapshot?.vendor_company_name },
        { header: 'Total', accessor: (po: PurchaseOrder) => formatCurrency(po.total_amount, po.currency), className: "font-mono text-right font-semibold text-slate-900" },
        {
            header: 'Actions', accessor: (po: PurchaseOrder) => (
                <div className="flex space-x-1 justify-end">
                    <Button variant="ghost" size="sm" className="h-8 w-8 p-0 text-slate-400 hover:text-slate-900" onClick={(e) => { e.stopPropagation(); navigate(`/purchase-orders/${po.id}`); }}>
                        <Eye className="w-4 h-4" />
                    </Button>
                    <Button size="sm" variant="outline" className="h-8 w-8 p-0 border-emerald-200 text-emerald-600 hover:bg-emerald-50 hover:text-emerald-700 hover:border-emerald-300" onClick={(e) => handleQuickApprove(e, po)}>
                        <Check className="w-4 h-4" />
                    </Button>
                    <Button size="sm" variant="outline" className="h-8 w-8 p-0 border-rose-200 text-rose-600 hover:bg-rose-50 hover:text-rose-700 hover:border-rose-300" onClick={(e) => { e.stopPropagation(); navigate(`/purchase-orders/${po.id}`); }}>
                        <X className="w-4 h-4" />
                    </Button>
                </div>
            ),
            className: "text-right"
        },
    ];

    return (
        <div className="space-y-8 animate-in fade-in duration-500 max-w-[1920px] mx-auto p-8">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-6">
                <div>
                    <h1 className="text-3xl font-bold tracking-tight text-slate-900">Pending Approvals</h1>
                    <p className="text-slate-500 mt-1">Review and action pending purchase orders.</p>
                </div>
            </div>

            <DataTable<PurchaseOrder>
                data={pendingPOs}
                columns={columns}
                onRowClick={(po) => navigate(`/purchase-orders/${po.id}`)}
            />
        </div>
    );
};

export default PendingApprovals;
