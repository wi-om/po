import React from 'react';
import { purchaseOrders } from '../../mock/data';
import { useAuth } from '../../context/AuthContext';
import type { PurchaseOrder } from '../../types';
import { POStatus } from '../../types';
import { DataTable } from '../../components/ui/data-table';
import { Button } from '../../components/ui/base';
import { useNavigate } from 'react-router-dom';
import { formatCurrency, formatDate } from '../../utils/format';
import { Check, X } from 'lucide-react';

const PendingApprovals: React.FC = () => {
    const { user } = useAuth();
    const navigate = useNavigate();

    // Filter POs where status is SUBMITTED and current_approver_role matches user role
    const pendingPOs = purchaseOrders.filter(po =>
        po.status === POStatus.SUBMITTED &&
        po.current_approver_role === user?.role
    );

    const handleQuickApprove = (e: React.MouseEvent, order: PurchaseOrder) => {
        e.stopPropagation();
        // In real app call API
        alert(`Approved ${order.po_number}`);
        // Update mock state locally if needed or refresh
    };

    const columns = [
        { header: 'PO Number', accessor: (order: PurchaseOrder) => order.po_number, className: "font-mono font-medium" },
        { header: 'Date', accessor: (order: PurchaseOrder) => formatDate(order.po_date) },
        { header: 'Requester', accessor: () => 'John Requester' }, // Mock name
        { header: 'Vendor', accessor: (order: PurchaseOrder) => order.vendor_snapshot?.vendor_company_name },
        { header: 'Total', accessor: (order: PurchaseOrder) => formatCurrency(order.total_amount, order.currency), className: "font-mono text-right" },
        {
            header: 'Actions', accessor: (order: PurchaseOrder) => (
                <div className="flex space-x-2">
                    <Button size="sm" variant="outline" className="text-green-600 hover:text-green-700 hover:bg-green-50" onClick={(e) => handleQuickApprove(e, order)}>
                        <Check className="w-4 h-4" />
                    </Button>
                    <Button size="sm" variant="outline" className="text-red-600 hover:text-red-700 hover:bg-red-50" onClick={(e) => { e.stopPropagation(); navigate(`/purchase-orders/${order.id}`); }}>
                        <X className="w-4 h-4" />
                    </Button>
                </div>
            )
        },
    ];

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold">Pending Approvals</h1>
            <div className="bg-white dark:bg-gray-800 rounded-lg shadow-sm border">
                <DataTable<PurchaseOrder>
                    data={pendingPOs}
                    columns={columns}
                    onRowClick={(po) => navigate(`/purchase-orders/${po.id}`)}
                />
            </div>
        </div>
    );
};

export default PendingApprovals;
