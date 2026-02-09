
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import type {
    PurchaseOrder,
    PurchaseOrderItem,
    PurchaseOrderTerms
} from '../../types';
import {
    VendorType,
    LineType,
    POStatus,
    UserRole
} from '../../types';
import {
    mockSettings,
    purchaserProfiles,
    vendors as mockVendors
} from '../../mock/data';
import { useAuth } from '../../context/AuthContext';
import { Button, Card, CardContent, CardHeader, CardTitle } from '../../components/ui/base';
import { Input, Label, Select, Textarea } from '../../components/ui/form-elements';
import { Trash2, Plus, ArrowLeft, ArrowRight, Save, Upload } from 'lucide-react';
import { formatCurrency } from '../../utils/format';

// Helper for steps
const steps = [
    { id: 1, title: 'Header' },
    { id: 2, title: 'Purchaser' },
    { id: 3, title: 'Vendor' },
    { id: 4, title: 'Items' },
    { id: 5, title: 'Terms' },
    { id: 6, title: 'Review' },
];

const PurchaseOrderCreate: React.FC = () => {
    const navigate = useNavigate();
    const { user } = useAuth();
    const [currentStep, setCurrentStep] = useState(1);

    // Form State
    const [poDate, setPoDate] = useState(new Date().toISOString().split('T')[0]);
    const [poNumber, setPoNumber] = useState('PO-' + new Date().toISOString().replace(/-/g, '').slice(0, 8) + '-001');
    const [quoteDate, setQuoteDate] = useState('');
    const [quoteRef, setQuoteRef] = useState('');

    // Purchaser
    const [selectedProfileId, setSelectedProfileId] = useState(purchaserProfiles[0].id);
    const [purchaseLocation, setPurchaseLocation] = useState<typeof VendorType[keyof typeof VendorType]>(VendorType.INSIDE_UAE);
    const [currency, setCurrency] = useState('AED');

    // Vendor
    const [selectedVendorId, setSelectedVendorId] = useState('');
    const [vendorDetails, setVendorDetails] = useState(mockVendors[0]); // Default or empty

    // Items
    const [items, setItems] = useState<PurchaseOrderItem[]>([]);

    // Terms
    const [terms, setTerms] = useState<PurchaseOrderTerms>({
        payment_terms: '50% advance / 50% upon completion',
        general_terms: 'Standard terms apply.',
        revision_no: 0
    });

    // Computed
    const subtotal = items.reduce((acc, item) => acc + (item.quantity * item.unit_price), 0);
    const vatTotal = items.reduce((acc, item) => acc + item.vat_amount, 0);
    const grandTotal = subtotal + vatTotal;

    useEffect(() => {
        if (selectedVendorId) {
            const v = mockVendors.find(v => v.id === selectedVendorId);
            if (v) setVendorDetails(v);
        }
    }, [selectedVendorId]);

    const handleAddItem = () => {
        const newItem: PurchaseOrderItem = {
            id: Math.random().toString(36).substr(2, 9),
            item_no: items.length + 1,
            description: '',
            line_type: LineType.GOODS,
            uom: 'PCS',
            quantity: 1,
            unit_price: 0,
            vat_amount: 0,
            line_total: 0
        };
        setItems([...items, newItem]);
    };

    const updateItem = (id: string, field: keyof PurchaseOrderItem, value: any) => {
        setItems(items.map(item => {
            if (item.id === id) {
                const updated = { ...item, [field]: value };
                // Recalculate totals
                if (field === 'quantity' || field === 'unit_price') {
                    updated.line_total = updated.quantity * updated.unit_price;
                    updated.vat_amount = updated.line_total * 0.05; // 5% VAT Mock
                }
                return updated;
            }
            return item;
        }));
    };

    const removeItem = (id: string) => {
        setItems(items.filter(i => i.id !== id));
    };

    const handleNext = () => {
        if (currentStep < 6) setCurrentStep(currentStep + 1);
    };

    const handleBack = () => {
        if (currentStep > 1) setCurrentStep(currentStep - 1);
    };

    const handleSubmit = (status: typeof POStatus[keyof typeof POStatus]) => {
        // Logic to construct PO object and save
        // Determine Approver
        let approverRole = null;
        if (status === POStatus.SUBMITTED) {
            approverRole = grandTotal <= mockSettings.manager_approval_limit ? UserRole.MANAGER : UserRole.CEO;
        }

        const newPO: PurchaseOrder = {
            id: Math.random().toString(36).substr(2, 9),
            po_number: poNumber,
            requester_id: user?.id || '',
            po_date: poDate,
            status,
            total_amount: grandTotal,
            subtotal,
            vat_total: vatTotal,
            currency,
            vendor_id: selectedVendorId, // In real app, check if strict
            vendor_snapshot: vendorDetails,
            purchaser_profile_id: selectedProfileId,
            items,
            terms,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
            submitted_at: status === POStatus.SUBMITTED ? new Date().toISOString() : undefined,
            current_approver_role: approverRole || undefined,
            approvals: [],
            rejections: []
        };

        console.log('Saving PO:', newPO);
        alert(`PO ${status === POStatus.SUBMITTED ? 'Submitted' : 'Saved Draft'}!`);
        navigate('/purchase-orders');
    };

    const renderStep1 = () => (
        <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <Label>PO Number</Label>
                    <Input value={poNumber} onChange={e => setPoNumber(e.target.value)} disabled />
                </div>
                <div>
                    <Label>PO Date</Label>
                    <Input type="date" value={poDate} onChange={e => setPoDate(e.target.value)} />
                </div>
                <div>
                    <Label>Quote Reference</Label>
                    <Input value={quoteRef} onChange={e => setQuoteRef(e.target.value)} />
                </div>
                <div>
                    <Label>Quote Date</Label>
                    <Input type="date" value={quoteDate} onChange={e => setQuoteDate(e.target.value)} />
                </div>
            </div>
        </div>
    );

    const renderStep2 = () => (
        <div className="space-y-4">
            <Label>Select Purchaser Profile</Label>
            <Select value={selectedProfileId} onChange={e => setSelectedProfileId(e.target.value)}>
                {purchaserProfiles.map(p => <option key={p.id} value={p.id}>{p.company_name}</option>)}
            </Select>
            <div className="grid grid-cols-2 gap-4">
                <div>
                    <Label>Purchase Location</Label>
                    <div className="flex gap-2 mt-1">
                        {[VendorType.INSIDE_UAE, VendorType.OUTSIDE_UAE].map(type => (
                            <Button
                                key={type}
                                type="button"
                                variant={purchaseLocation === type ? 'default' : 'outline'}
                                onClick={() => setPurchaseLocation(type)}
                            >
                                {type.replace('_', ' ')}
                            </Button>
                        ))}
                    </div>
                </div>
                <div>
                    <Label>Currency</Label>
                    <Select value={currency} onChange={e => setCurrency(e.target.value)}>
                        {mockSettings.allowed_currencies.map(c => <option key={c} value={c}>{c}</option>)}
                    </Select>
                </div>
            </div>

            <Card className="mt-4 bg-muted/20">
                <CardContent className="pt-6">
                    <h3 className="font-semibold mb-2">Profile Details</h3>
                    <p className="text-sm">Company: {purchaserProfiles.find(p => p.id === selectedProfileId)?.company_name}</p>
                    <p className="text-sm">TRN: {purchaserProfiles.find(p => p.id === selectedProfileId)?.trn}</p>
                </CardContent>
            </Card>
        </div>
    );

    const renderStep3 = () => (
        <div className="space-y-4">
            <Label>Select Vendor</Label>
            <Select value={selectedVendorId} onChange={e => setSelectedVendorId(e.target.value)}>
                <option value="">-- Select Vendor --</option>
                {mockVendors.map(v => <option key={v.id} value={v.id}>{v.vendor_company_name}</option>)}
            </Select>

            {vendorDetails && (
                <div className="grid grid-cols-2 gap-4 mt-4">
                    <div>
                        <Label>Contact Person</Label>
                        <Input value={vendorDetails.contact_person} onChange={e => setVendorDetails({ ...vendorDetails, contact_person: e.target.value })} />
                    </div>
                    <div>
                        <Label>Email</Label>
                        <Input value={vendorDetails.email} onChange={e => setVendorDetails({ ...vendorDetails, email: e.target.value })} />
                    </div>
                    <div>
                        <Label>Phone</Label>
                        <Input value={vendorDetails.phone} onChange={e => setVendorDetails({ ...vendorDetails, phone: e.target.value })} />
                    </div>
                </div>
            )}
        </div>
    );

    const renderStep4 = () => (
        <div className="space-y-4">
            <div className="overflow-x-auto">
                <table className="w-full text-sm border-collapse">
                    <thead>
                        <tr className="bg-gray-100 dark:bg-gray-800 text-left">
                            <th className="p-2 border">#</th>
                            <th className="p-2 border w-1/3">Description</th>
                            <th className="p-2 border">Type</th>
                            <th className="p-2 border">Qty</th>
                            <th className="p-2 border">Price</th>
                            <th className="p-2 border">VAT</th>
                            <th className="p-2 border">Total</th>
                            <th className="p-2 border"></th>
                        </tr>
                    </thead>
                    <tbody>
                        {items.map((item, idx) => (
                            <tr key={item.id} className="border-b">
                                <td className="p-2">{idx + 1}</td>
                                <td className="p-2">
                                    <Input value={item.description} onChange={e => updateItem(item.id, 'description', e.target.value)} placeholder="Item description" />
                                </td>
                                <td className="p-2">
                                    <Select value={item.line_type} onChange={e => updateItem(item.id, 'line_type', e.target.value)}>
                                        <option value={LineType.GOODS}>GOODS</option>
                                        <option value={LineType.SERVICE}>SERVICE</option>
                                    </Select>
                                </td>
                                <td className="p-2">
                                    <Input type="number" min="1" value={item.quantity} onChange={e => updateItem(item.id, 'quantity', Number(e.target.value))} className="w-20" />
                                </td>
                                <td className="p-2">
                                    <Input type="number" min="0" value={item.unit_price} onChange={e => updateItem(item.id, 'unit_price', Number(e.target.value))} className="w-24" />
                                </td>
                                <td className="p-2">{formatCurrency(item.vat_amount, currency)}</td>
                                <td className="p-2">{formatCurrency(item.line_total + item.vat_amount, currency)}</td>
                                <td className="p-2 text-center">
                                    <button onClick={() => removeItem(item.id)} className="text-red-500 hover:text-red-700">
                                        <Trash2 className="w-4 h-4" />
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            <Button type="button" onClick={handleAddItem} variant="outline" className="w-full mt-2">
                <Plus className="w-4 h-4 mr-2" /> Add Item
            </Button>

            <div className="flex justify-end mt-4 text-right">
                <div className="w-64 space-y-2">
                    <div className="flex justify-between">
                        <span>Subtotal:</span>
                        <span className="font-semibold">{formatCurrency(subtotal, currency)}</span>
                    </div>
                    <div className="flex justify-between">
                        <span>VAT (5%):</span>
                        <span className="font-semibold">{formatCurrency(vatTotal, currency)}</span>
                    </div>
                    <div className="flex justify-between text-lg font-bold border-t pt-2">
                        <span>Grand Total:</span>
                        <span>{formatCurrency(grandTotal, currency)}</span>
                    </div>
                </div>
            </div>
        </div>
    );

    const renderStep5 = () => (
        <div className="space-y-4">
            <div>
                <Label>Payment Terms</Label>
                <Textarea value={terms.payment_terms} onChange={e => setTerms({ ...terms, payment_terms: e.target.value })} rows={2} />
            </div>
            <div>
                <Label>General Terms</Label>
                <Textarea value={terms.general_terms} onChange={e => setTerms({ ...terms, general_terms: e.target.value })} rows={4} />
            </div>
        </div>
    );

    const renderStep6 = () => (
        <div className="space-y-6">
            <div className="bg-yellow-50 dark:bg-yellow-900/20 p-4 rounded-lg border border-yellow-200 dark:border-yellow-900">
                <h3 className="font-semibold text-yellow-800 dark:text-yellow-200 mb-2">Review Summary</h3>
                <p className="text-sm">Please review all details before submitting.</p>
                <p className="text-sm mt-2">
                    Total Amount: <strong>{formatCurrency(grandTotal, currency)}</strong>
                </p>
                <p className="text-sm">
                    Approver Route: <strong>{grandTotal <= mockSettings.manager_approval_limit ? 'MANAGER' : 'CEO'}</strong>
                </p>
            </div>
        </div>
    );

    return (
        <div className="max-w-4xl mx-auto space-y-6">
            <div className="flex justify-between items-center">
                <h1 className="text-3xl font-bold">Create Purchase Order</h1>
                <Button variant="outline" onClick={() => navigate('/purchase-orders')}>Cancel</Button>
            </div>

            {/* Stepper Mock */}
            <div className="flex justify-between mb-8">
                {steps.map((s, idx) => (
                    <div key={s.id} className={`flex items-center ${idx < steps.length - 1 ? 'w-full' : ''}`}>
                        <div className={`
                            w-8 h-8 rounded-full flex items-center justify-center font-bold text-sm
                            ${currentStep === s.id ? 'bg-blue-600 text-white' :
                                currentStep > s.id ? 'bg-green-500 text-white' : 'bg-gray-200 text-gray-500'}
                         `}>
                            {currentStep > s.id ? <Upload className="w-4 h-4" /> : s.id}
                        </div>
                        <span className={`ml-2 text-sm font-medium ${currentStep === s.id ? 'text-blue-600' : 'text-gray-500'}`}>{s.title}</span>
                        {idx < steps.length - 1 && <div className={`flex-1 h-1 mx-4 ${currentStep > s.id ? 'bg-green-500' : 'bg-gray-200'}`} />}
                    </div>
                ))}
            </div>

            <Card>
                <CardHeader>
                    <CardTitle>{steps.find(s => s.id === currentStep)?.title}</CardTitle>
                </CardHeader>
                <CardContent>
                    {currentStep === 1 && renderStep1()}
                    {currentStep === 2 && renderStep2()}
                    {currentStep === 3 && renderStep3()}
                    {currentStep === 4 && renderStep4()}
                    {currentStep === 5 && renderStep5()}
                    {currentStep === 6 && renderStep6()}
                </CardContent>
            </Card>

            <div className="flex justify-between pt-4">
                <Button variant="outline" onClick={handleBack} disabled={currentStep === 1}>
                    <ArrowLeft className="w-4 h-4 mr-2" /> Back
                </Button>

                <div className="space-x-2">
                    {currentStep === 6 ? (
                        <>
                            <Button variant="outline" onClick={() => handleSubmit(POStatus.DRAFT)}>
                                <Save className="w-4 h-4 mr-2" /> Save Draft
                            </Button>
                            <Button onClick={() => handleSubmit(POStatus.SUBMITTED)}>
                                Submit PO <ArrowRight className="w-4 h-4 ml-2" />
                            </Button>
                        </>
                    ) : (
                        <Button onClick={handleNext}>
                            Next <ArrowRight className="w-4 h-4 ml-2" />
                        </Button>
                    )}
                </div>
            </div>
        </div>
    );
};

export default PurchaseOrderCreate;
