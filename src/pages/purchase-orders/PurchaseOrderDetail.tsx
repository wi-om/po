
import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { PORepository } from '../../utils/storage';
import { POStatus, UserRole } from '../../types';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { Button, Card, CardContent, CardHeader, CardTitle, Badge } from '../../components/ui/base';
import { formatCurrency, formatDate } from '../../utils/format';
import { Check, X, Printer, ArrowLeft, Edit } from 'lucide-react';
import { Textarea, Label } from '../../components/ui/form-elements';

const PurchaseOrderDetail: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { user } = useAuth();
    const { showToast } = useToast();
    const [po, setPo] = useState(PORepository.getById(id || ''));

    const [isApproveModalOpen, setIsApproveModalOpen] = useState(false);
    const [isRejectModalOpen, setIsRejectModalOpen] = useState(false);
    const [rejectionReason, setRejectionReason] = useState('');

    if (!po) return <div>PO Not Found</div>;

    const canApprove = (user?.role === UserRole.MANAGER || user?.role === UserRole.CEO) &&
        po.status === POStatus.SUBMITTED &&
        po.current_approver_role === user.role;

    const handleApprove = () => {
        if (!po) return;
        const updated = { ...po, status: POStatus.APPROVED, approved_at: new Date().toISOString() };
        PORepository.save(updated as any);
        setPo(updated as any);
        showToast('Purchase Order Approved Successfully!', 'success');
        setIsApproveModalOpen(false);
        navigate('/purchase-orders');
    };

    const handleReject = () => {
        if (!po) return;
        const updated = { ...po, status: POStatus.REJECTED };
        PORepository.save(updated as any);
        setPo(updated as any);
        showToast(`Purchase Order Rejected: ${rejectionReason}`, 'warning');
        setIsRejectModalOpen(false);
        navigate('/purchase-orders');
    };

    return (
        <div className="space-y-6">
            <div className="flex justify-between items-center">
                <Button variant="ghost" onClick={() => navigate('/purchase-orders')}>
                    <ArrowLeft className="mr-2 h-4 w-4" /> Back
                </Button>
                <div className="space-x-2">
                    {po.status === POStatus.DRAFT && (
                        <Button variant="outline">
                            <Edit className="mr-2 h-4 w-4" /> Edit PO
                        </Button>
                    )}
                    <Button variant="outline">
                        <Printer className="mr-2 h-4 w-4" /> Print PDF
                    </Button>
                    {canApprove && (
                        <>
                            <Button variant="destructive" onClick={() => setIsRejectModalOpen(true)}>
                                <X className="mr-2 h-4 w-4" /> Reject
                            </Button>
                            <Button className="bg-green-600 hover:bg-green-700" onClick={() => setIsApproveModalOpen(true)}>
                                <Check className="mr-2 h-4 w-4" /> Approve
                            </Button>
                        </>
                    )}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="md:col-span-2 space-y-6">
                    <Card>
                        <CardHeader>
                            <div className="flex justify-between items-center">
                                <CardTitle>Purchase Order #{po.po_number}</CardTitle>
                                <Badge>{po.status}</Badge>
                            </div>
                        </CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-2 gap-4 text-sm">
                                <div>
                                    <p className="text-gray-500">Date</p>
                                    <p className="font-medium">{formatDate(po.po_date)}</p>
                                </div>
                                <div>
                                    <p className="text-gray-500">Vendor</p>
                                    <p className="font-medium">{po.vendor_snapshot?.vendor_company_name}</p>
                                </div>
                                <div>
                                    <p className="text-gray-500">Purchaser</p>
                                    <p className="font-medium">{po.purchaser_snapshot?.company_name}</p>
                                </div>
                                <div>
                                    <p className="text-gray-500">Currency</p>
                                    <p className="font-medium">{po.currency}</p>
                                </div>
                            </div>

                            <div className="mt-8">
                                <h3 className="font-semibold mb-4">Line Items</h3>
                                <div className=" rounded-lg overflow-hidden">
                                    <div className="w-full overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
                                        <table className="w-full text-sm">

                                            {/* HEADER */}
                                            <thead className="bg-slate-50 sticky top-0 z-10 border-b border-slate-200">
                                                <tr className="text-xs uppercase tracking-wider text-slate-500">
                                                    <th className="px-6 py-4 text-left font-semibold">Item</th>
                                                    <th className="px-6 py-4 text-right font-semibold w-28">Qty</th>
                                                    <th className="px-6 py-4 text-right font-semibold w-32">Unit Price</th>
                                                    <th className="px-6 py-4 text-right font-semibold w-36">Line Total</th>
                                                </tr>
                                            </thead>

                                            {/* BODY */}
                                            <tbody className="divide-y divide-slate-100">
                                                {po.items.map((item) => (
                                                    <tr
                                                        key={item.id}
                                                        className="hover:bg-slate-50 transition-colors duration-150"
                                                    >
                                                        {/* ITEM COLUMN */}
                                                        <td className="px-6 py-5 align-top">
                                                            <div className="space-y-1">
                                                                <p className="font-semibold text-slate-800">
                                                                    {item.description || "—"}
                                                                </p>

                                                                {item.item_name && (
                                                                    <p className="text-xs text-slate-500">
                                                                        {item.item_name}
                                                                    </p>
                                                                )}

                                                                {item.description_lines?.map((line, i) => (
                                                                    <p
                                                                        key={i}
                                                                        className="text-xs text-slate-500 pl-3 border-l-2 border-slate-200"
                                                                    >
                                                                        {line}
                                                                    </p>
                                                                ))}

                                                                <span className="inline-block mt-2 px-2 py-0.5 text-[10px] font-semibold tracking-wide uppercase rounded-md bg-blue-50 text-blue-600">
                                                                    {item.line_type}
                                                                </span>
                                                            </div>
                                                        </td>

                                                        {/* QTY */}
                                                        <td className="px-6 py-5 text-right align-top">
                                                            <div className="font-medium text-slate-700">
                                                                {item.quantity}
                                                                <span className="ml-1 text-xs text-slate-400">
                                                                    {item.uom}
                                                                </span>
                                                            </div>
                                                        </td>

                                                        {/* UNIT PRICE */}
                                                        <td className="px-6 py-5 text-right align-top font-mono text-slate-600">
                                                            {formatCurrency(item.unit_price, po.currency)}
                                                        </td>

                                                        {/* LINE TOTAL */}
                                                        <td className="px-6 py-5 text-right align-top font-mono font-semibold text-slate-900">
                                                            {formatCurrency(item.line_total, po.currency)}
                                                        </td>
                                                    </tr>
                                                ))}
                                            </tbody>

                                            {/* FOOTER */}
                                            <tfoot className="border-t border-slate-200 bg-slate-50">
                                                <tr>
                                                    <td colSpan={3} className="px-6 py-3 text-right text-xs uppercase tracking-wider text-slate-500 font-medium">
                                                        Subtotal
                                                    </td>
                                                    <td className="px-6 py-3 text-right font-mono text-slate-700">
                                                        {formatCurrency(po.subtotal, po.currency)}
                                                    </td>
                                                </tr>

                                                <tr>
                                                    <td colSpan={3} className="px-6 py-3 text-right text-xs uppercase tracking-wider text-slate-500 font-medium">
                                                        VAT Total
                                                    </td>
                                                    <td className="px-6 py-3 text-right font-mono text-slate-700">
                                                        {formatCurrency(po.vat_total, po.currency)}
                                                    </td>
                                                </tr>

                                                <tr className="bg-white">
                                                    <td colSpan={3} className="px-6 py-5 text-right text-sm font-semibold text-slate-800 uppercase tracking-wide">
                                                        Grand Total
                                                    </td>
                                                    <td className="px-6 py-5 text-right text-xl font-bold font-mono text-blue-600">
                                                        {formatCurrency(po.total_amount, po.currency)}
                                                    </td>
                                                </tr>
                                            </tfoot>
                                        </table>
                                    </div>

                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <div className="space-y-6">
                    <Card>
                        <CardHeader>
                            <CardTitle>Approval Status</CardTitle>
                        </CardHeader>
                        <CardContent>
                            <div className="space-y-4">
                                <div className="flex items-center space-x-3">
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${po.submitted_at ? 'bg-green-100 text-green-600' : 'bg-gray-100'}`}>
                                        <Check className="w-4 h-4" />
                                    </div>
                                    <div>
                                        <p className="font-medium">Submitted</p>
                                        <p className="text-xs text-gray-500">{formatDate(po.submitted_at)}</p>
                                    </div>
                                </div>
                                <div className="w-0.5 h-6 bg-gray-200 ml-4"></div>
                                <div className="flex items-center space-x-3">
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${po.status === POStatus.APPROVED ? 'bg-green-100 text-green-600' : 'bg-yellow-100 text-yellow-600'}`}>
                                        {po.status === POStatus.APPROVED ? <Check className="w-4 h-4" /> : <span className="text-xs font-bold">...</span>}
                                    </div>
                                    <div>
                                        <p className="font-medium">Manager Approval</p>
                                        <p className="text-xs text-gray-500">{po.status === POStatus.APPROVED ? 'Approved' : 'Pending'}</p>
                                    </div>
                                </div>
                            </div>
                        </CardContent>
                    </Card>
                </div>
            </div>

            {/* Mock Modals - In a real app, use the Modal component */}
            {isApproveModalOpen && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                    <div className="bg-white p-6 rounded-lg w-96">
                        <h3 className="font-bold mb-4">Confirm Approval</h3>
                        <p className="mb-4 text-sm text-gray-600">Please sign below to approve this PO.</p>
                        <div className="border-2 border-dashed border-gray-300 h-32 flex items-center justify-center mb-4 rounded bg-gray-50">
                            <span className="text-gray-400">Signature Pad Mock</span>
                        </div>
                        <div className="flex justify-end space-x-2">
                            <Button variant="ghost" onClick={() => setIsApproveModalOpen(false)}>Cancel</Button>
                            <Button onClick={handleApprove}>Confirm & Sign</Button>
                        </div>
                    </div>
                </div>
            )}

            {isRejectModalOpen && (
                <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
                    <div className="bg-white p-6 rounded-lg w-96">
                        <h3 className="font-bold mb-4 text-red-600">Reject Purchase Order</h3>
                        <div className="mb-4">
                            <Label>Reason for Rejection</Label>
                            <Textarea
                                value={rejectionReason}
                                onChange={(e) => setRejectionReason(e.target.value)}
                                placeholder="Enter reason..."
                            />
                        </div>
                        <div className="flex justify-end space-x-2">
                            <Button variant="ghost" onClick={() => setIsRejectModalOpen(false)}>Cancel</Button>
                            <Button variant="destructive" onClick={handleReject}>Reject PO</Button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default PurchaseOrderDetail;
