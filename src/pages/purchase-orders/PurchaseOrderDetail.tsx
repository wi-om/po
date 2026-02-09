import React, { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { purchaseOrders } from '../../mock/data';
import { POStatus, UserRole } from '../../types';
import { useAuth } from '../../context/AuthContext';
import { Button, Card, CardContent, CardHeader, CardTitle, Badge } from '../../components/ui/base';
import { formatCurrency, formatDate } from '../../utils/format';
import { Check, X, Printer, ArrowLeft, Edit } from 'lucide-react';
import { Textarea, Label } from '../../components/ui/form-elements';

const PurchaseOrderDetail: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const { user } = useAuth();
    const po = purchaseOrders.find(p => p.id === id) || purchaseOrders[0]; // Fallback to first for mock

    const [isApproveModalOpen, setIsApproveModalOpen] = useState(false);
    const [isRejectModalOpen, setIsRejectModalOpen] = useState(false);
    const [rejectionReason, setRejectionReason] = useState('');

    if (!po) return <div>PO Not Found</div>;

    const canApprove = (user?.role === UserRole.MANAGER || user?.role === UserRole.CEO) &&
        po.status === POStatus.SUBMITTED &&
        po.current_approver_role === user.role;

    const handleApprove = () => {
        po.status = POStatus.APPROVED;
        po.approved_at = new Date().toISOString();
        alert('PO Approved Successfully!');
        setIsApproveModalOpen(false);
        navigate('/purchase-orders');
    };

    const handleReject = () => {
        po.status = POStatus.REJECTED;
        alert(`PO Rejected: ${rejectionReason}`);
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
                                <div className="border rounded-lg overflow-hidden">
                                    <table className="w-full text-sm">
                                        <thead className="bg-gray-50 dark:bg-gray-800">
                                            <tr>
                                                <th className="p-3 text-left">Item</th>
                                                <th className="p-3 text-right">Qty</th>
                                                <th className="p-3 text-right">Price</th>
                                                <th className="p-3 text-right">Total</th>
                                            </tr>
                                        </thead>
                                        <tbody>
                                            {po.items.map((item) => (
                                                <tr key={item.id} className="border-t">
                                                    <td className="p-3">
                                                        <p className="font-medium">{item.description}</p>
                                                        <span className="text-xs text-gray-500">{item.line_type}</span>
                                                    </td>
                                                    <td className="p-3 text-right">{item.quantity}</td>
                                                    <td className="p-3 text-right">{formatCurrency(item.unit_price, po.currency)}</td>
                                                    <td className="p-3 text-right">{formatCurrency(item.line_total, po.currency)}</td>
                                                </tr>
                                            ))}
                                            <tr className="bg-gray-50 font-medium">
                                                <td colSpan={3} className="p-3 text-right">Subtotal</td>
                                                <td className="p-3 text-right">{formatCurrency(po.subtotal, po.currency)}</td>
                                            </tr>
                                            <tr className="bg-gray-50 font-medium">
                                                <td colSpan={3} className="p-3 text-right">VAT</td>
                                                <td className="p-3 text-right">{formatCurrency(po.vat_total, po.currency)}</td>
                                            </tr>
                                            <tr className="bg-gray-100 font-bold text-lg">
                                                <td colSpan={3} className="p-3 text-right">Grand Total</td>
                                                <td className="p-3 text-right">{formatCurrency(po.total_amount, po.currency)}</td>
                                            </tr>
                                        </tbody>
                                    </table>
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
