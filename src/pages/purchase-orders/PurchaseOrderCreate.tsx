
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import type {
    POHeader,
    PurchaseOrder,
    PurchaseOrderItem,
    Vendor,
    PurchaserProfile
} from '../../types';
import { useToast } from '../../context/ToastContext';
import {
    LineType,
    POStatus,
    UserRole,
    PurchaseLocation
} from '../../types';
import { useAuth } from '../../context/AuthContext';
import { Button, Badge } from '../../components/ui/base';
import { Input, Label, Select } from '../../components/ui/form-elements';
import { SearchSelect } from '../../components/ui/search-select';
import { LineItemEditor } from '../../components/po/LineItemEditor';
import { TermsEditor } from '../../components/po/TermsEditor';

import {
    ArrowLeft,
    ArrowRight,
    CheckCircle,
    Building,
    FileText,
    ShoppingCart,
    Plus,
    Check,
    CreditCard,
    Globe,
    LayoutTemplate,
    User,
    ChevronRight,
    Mail,
    Phone,
    MapPin
} from 'lucide-react';
import { formatCurrency } from '../../utils/format';
import {
    PORepository,
    VendorRepository,
    BuyerRepository,
    SettingsRepository
} from '../../utils/storage';

import { POLivePreview } from '../../components/po/POLivePreview';

// Enhanced Step Definitions with more premium feel
const STEPS = [
    { num: 1, title: "Basics", icon: LayoutTemplate },
    { num: 2, title: "Buyer", icon: Building },
    { num: 3, title: "Vendor", icon: ShoppingCart },
    { num: 4, title: "Items", icon: FileText },
    { num: 5, title: "Terms", icon: CheckCircle },
    { num: 6, title: "Review", icon: Check },
];

const PurchaseOrderCreate: React.FC = () => {
    const navigate = useNavigate();
    const { user } = useAuth();
    const { showToast } = useToast();
    const settings = SettingsRepository.get();

    // -- State --
    const [currentStep, setCurrentStep] = useState(1);
    const [isLoading, setIsLoading] = useState(false);

    // Master Data
    const [vendors, setVendors] = useState<Vendor[]>([]);
    const [buyers, setBuyers] = useState<PurchaserProfile[]>([]);

    // Form Data
    const [header, setHeader] = useState<POHeader>({
        id: Math.random().toString(36).substr(2, 9),
        po_number: PORepository.generatePoNumber(),
        po_date: new Date().toISOString().split('T')[0],
        currency: 'AED',
        purchase_location: PurchaseLocation.INSIDE_UAE,
        status: POStatus.DRAFT
    });

    const [selectedBuyerId, setSelectedBuyerId] = useState<string>('');
    const [selectedVendorId, setSelectedVendorId] = useState<string>('');

    const [items, setItems] = useState<PurchaseOrderItem[]>([]);
    const [terms, setTerms] = useState<any>({ revision_no: 0 });

    // -- Effects --
    useEffect(() => {
        // Load Master Data
        setVendors(VendorRepository.getAll());
        setBuyers(BuyerRepository.getAll());
    }, []);

    // Auto-save Draft
    useEffect(() => {
        const timer = setTimeout(() => {
            if (header.status === POStatus.DRAFT) {
                PORepository.saveDraft({
                    ...header,
                    items,
                    terms,
                    vendor_id: selectedVendorId,
                    purchaser_profile_id: selectedBuyerId
                });
            }
        }, 1000); // Debounce 1s
        return () => clearTimeout(timer);
    }, [header, items, terms, selectedBuyerId, selectedVendorId]);

    // -- Calculated --
    const subtotal = items.reduce((sum, i) => sum + i.line_total, 0);
    const vatTotal = items.reduce((sum, i) => sum + i.tax_amount, 0);
    const grandTotal = subtotal + vatTotal;

    // -- Handlers --
    const handleNext = () => {
        // Validation
        if (currentStep === 1) {
            if (!header.po_date) return showToast("PO Date is required", "error");
        }
        if (currentStep === 2) {
            if (!selectedBuyerId) return showToast("Please select a Buyer profile", "error");
        }
        if (currentStep === 3) {
            if (!selectedVendorId) return showToast("Please select a Vendor", "error");
        }
        if (currentStep === 4) {
            if (items.length === 0) return showToast("Please add at least one item", "error");
            const invalidItem = items.find(i => !i.description || i.quantity <= 0);
            if (invalidItem) return showToast("All items must have a description and valid quantity.", "error");
        }

        if (currentStep < 6) setCurrentStep(c => c + 1);
    };

    const handleBack = () => {
        if (currentStep > 1) setCurrentStep(c => c - 1);
    };

    const handleSubmit = () => {
        setIsLoading(true);

        const fullPO: PurchaseOrder = {
            ...header,
            requester_id: user?.id || 'unknown',
            vendor_id: selectedVendorId,
            vendor_snapshot: vendors.find(v => v.id === selectedVendorId),
            purchaser_profile_id: selectedBuyerId,
            purchaser_snapshot: buyers.find(b => b.id === selectedBuyerId),
            items,
            terms,
            total_amount: grandTotal,
            subtotal,
            vat_total: vatTotal,
            status: POStatus.SUBMITTED,
            created_at: new Date().toISOString(),
            updated_at: new Date().toISOString(),
            submitted_at: new Date().toISOString(),
            current_approver_role: grandTotal <= settings.manager_approval_limit ? UserRole.MANAGER : UserRole.CEO,
            approvals: [],
            rejections: []
        };

        PORepository.save(fullPO);

        setTimeout(() => {
            setIsLoading(false);
            showToast("Purchase Order submitted successfully!", "success");
            navigate('/purchase-orders');
        }, 800);
    };

    // -- Render Steps --

    const Step1_Basics = () => (
        <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500 ease-out">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                    <Label className="text-xs font-bold text-slate-500 uppercase tracking-widest">PO Date</Label>
                    <Input
                        type="date"
                        value={header.po_date}
                        onChange={(e) => setHeader({ ...header, po_date: e.target.value })}
                        className="h-12 rounded-xl bg-slate-50 border-slate-200 focus:bg-white focus:border-slate-800 focus:ring-slate-800/10 transition-all font-medium text-slate-800"
                    />
                </div>
                <div className="space-y-2">
                    <Label className="text-xs font-bold text-slate-500 uppercase tracking-widest">PO Number</Label>
                    <Input
                        value={header.po_number}
                        disabled
                        className="h-12 rounded-xl bg-slate-100 border-transparent text-slate-500 font-mono tracking-wide cursor-not-allowed"
                    />
                </div>
                <div className="space-y-2">
                    <Label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Quote Reference <span className="text-slate-300 font-normal normal-case ml-1">(Optional)</span></Label>
                    <Input
                        value={header.quote_ref || ''}
                        onChange={(e) => setHeader({ ...header, quote_ref: e.target.value })}
                        placeholder="e.g. Q-2023-001"
                        className="h-12 rounded-xl bg-slate-50 border-slate-200 focus:bg-white focus:border-slate-800 focus:ring-slate-800/10 transition-all placeholder:text-slate-400"
                    />
                </div>
                <div className="space-y-2">
                    <Label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Quote Date <span className="text-slate-300 font-normal normal-case ml-1">(Optional)</span></Label>
                    <Input
                        type="date"
                        value={header.quote_date || ''}
                        onChange={(e) => setHeader({ ...header, quote_date: e.target.value })}
                        className="h-12 rounded-xl bg-slate-50 border-slate-200 focus:bg-white focus:border-slate-800 focus:ring-slate-800/10 transition-all"
                    />
                </div>
                <div className="space-y-2">
                    <Label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Purchase Location</Label>
                    <div className="relative">
                        <Select
                            value={header.purchase_location}
                            onChange={(e) => setHeader({ ...header, purchase_location: e.target.value as PurchaseLocation })}
                            className="h-12 rounded-xl bg-slate-50 border-slate-200 focus:bg-white focus:border-slate-800 focus:ring-slate-800/10 transition-all appearance-none pl-10"
                        >
                            <option value={PurchaseLocation.INSIDE_UAE}>Inside UAE</option>
                            <option value={PurchaseLocation.OUTSIDE_UAE}>Outside UAE (International)</option>
                        </Select>
                        <Globe className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                    </div>
                </div>
                <div className="space-y-2">
                    <Label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Currency</Label>
                    <div className="relative">
                        <Select
                            value={header.currency}
                            onChange={(e) => setHeader({ ...header, currency: e.target.value })}
                            className="h-12 rounded-xl bg-slate-50 border-slate-200 focus:bg-white focus:border-slate-800 focus:ring-slate-800/10 transition-all appearance-none pl-10"
                        >
                            {settings.allowed_currencies.map(c => <option key={c} value={c}>{c}</option>)}
                        </Select>
                        <CreditCard className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400 pointer-events-none" />
                    </div>
                </div>
            </div>
            {header.purchase_location === PurchaseLocation.OUTSIDE_UAE && (
                <div className="bg-blue-50/50 p-6 rounded-xl border border-blue-100 flex gap-4 items-center animate-in fade-in slide-in-from-bottom-2">
                    <div className="p-3 bg-blue-100 rounded-full text-blue-600">
                        <Globe className="w-5 h-5" />
                    </div>
                    <div className="flex-1 space-y-1">
                        <Label className="text-xs font-bold text-blue-800 uppercase tracking-widest">Origin Country</Label>
                        <Input
                            placeholder="e.g. USA, Germany..."
                            value={header.purchase_country || ''}
                            onChange={(e) => setHeader({ ...header, purchase_country: e.target.value })}
                            className="h-10 border-blue-200 bg-white focus:border-blue-500 focus:ring-blue-500/20"
                        />
                    </div>
                </div>
            )}
        </div>
    );

    const Step2_Buyer = () => {
        const selected = buyers.find(b => b.id === selectedBuyerId);
        return (
            <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500 ease-out">
                <div className="max-w-lg space-y-3">
                    <Label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Select Purchaser Profile</Label>
                    <SearchSelect
                        options={buyers.map(b => ({ id: b.id, label: b.company_name, subLabel: b.contact_person }))}
                        value={selectedBuyerId}
                        onChange={setSelectedBuyerId}
                        onAddNew={() => showToast("Quick Buyer setup is coming soon!", "info")}
                        placeholder="Search Company..."
                    />
                </div>

                {selected && (
                    <div className="bg-white rounded-3xl border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <div className="p-8">
                            <div className="flex flex-col md:flex-row gap-8 items-start">
                                {/* Company Overview */}
                                <div className="flex-1 space-y-4">
                                    <div className="flex items-center gap-4">
                                        <div className="w-14 h-14 rounded-2xl bg-blue-600 flex items-center justify-center shrink-0 shadow-lg shadow-blue-600/10">
                                            <Building className="w-7 h-7 text-white" />
                                        </div>
                                        <div>
                                            <p className="text-[10px] uppercase font-bold text-slate-400 tracking-widest mb-0.5">Purchaser Profile</p>
                                            <h3 className="text-2xl font-bold text-slate-900 tracking-tight">{selected.company_name}</h3>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-2 text-slate-500 text-sm leading-relaxed max-w-sm pl-0.5">
                                        <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-slate-300" />
                                        <span>{selected.address}</span>
                                    </div>
                                    <div className="pt-2">
                                        <Badge variant="secondary" className="bg-slate-100 text-slate-600 border-none px-4 py-1.5 rounded-full font-mono text-xs">
                                            TRN: {selected.trn || 'N/A'}
                                        </Badge>
                                    </div>
                                </div>

                                {/* Contact Details Grid */}
                                <div className="w-full md:w-[320px] grid grid-cols-1 gap-3">
                                    <div className="flex items-center gap-4 bg-slate-50/50 p-4 rounded-2xl border border-slate-100/50 hover:bg-white hover:border-slate-200 transition-all cursor-default group">
                                        <div className="w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center text-slate-400 group-hover:text-blue-600 transition-colors">
                                            <User className="w-4 h-4" />
                                        </div>
                                        <div>
                                            <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Contact Person</p>
                                            <p className="font-bold text-slate-800 text-sm">{selected.contact_person}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4 bg-slate-50/50 p-4 rounded-2xl border border-slate-100/50 hover:bg-white hover:border-slate-200 transition-all cursor-default group">
                                        <div className="w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center text-slate-400 group-hover:text-blue-600 transition-colors">
                                            <Mail className="w-4 h-4" />
                                        </div>
                                        <div className="truncate">
                                            <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Email Address</p>
                                            <p className="font-bold text-slate-800 text-sm truncate">{selected.email}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4 bg-slate-50/50 p-4 rounded-2xl border border-slate-100/50 hover:bg-white hover:border-slate-200 transition-all cursor-default group">
                                        <div className="w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center text-slate-400 group-hover:text-blue-600 transition-colors">
                                            <Phone className="w-4 h-4" />
                                        </div>
                                        <div>
                                            <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Phone Number</p>
                                            <p className="font-bold text-slate-800 text-sm">{selected.phone}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        );
    };

    const Step3_Vendor = () => {
        const selected = vendors.find(v => v.id === selectedVendorId);
        return (
            <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500 ease-out">
                <div className="max-w-lg space-y-3">
                    <Label className="text-xs font-bold text-slate-500 uppercase tracking-widest">Select Vendor</Label>
                    <SearchSelect
                        options={vendors.map(v => ({ id: v.id, label: v.vendor_company_name, subLabel: v.contact_person }))}
                        value={selectedVendorId}
                        onChange={setSelectedVendorId}
                        onAddNew={() => showToast("Quick Vendor setup is coming soon!", "info")}
                        placeholder="Search Vendor..."
                    />
                </div>

                {selected && (
                    <div className="bg-white rounded-3xl border border-slate-100 shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden animate-in fade-in slide-in-from-bottom-4 duration-500">
                        <div className="p-8">
                            <div className="flex flex-col md:flex-row gap-8 items-start">
                                {/* Vendor Overview */}
                                <div className="flex-1 space-y-4">
                                    <div className="flex items-center gap-4">
                                        <div className="w-14 h-14 rounded-2xl bg-slate-900 flex items-center justify-center shrink-0 shadow-lg shadow-slate-900/10">
                                            <ShoppingCart className="w-7 h-7 text-white" />
                                        </div>
                                        <div>
                                            <div className="flex items-center gap-2 mb-0.5">
                                                <p className="text-[10px] uppercase font-bold text-slate-400 tracking-widest">Selected Vendor</p>
                                                <Badge className="bg-emerald-50 text-emerald-600 border-none px-2 py-0 h-4 text-[9px] uppercase font-bold">Verified</Badge>
                                            </div>
                                            <h3 className="text-2xl font-bold text-slate-900 tracking-tight">{selected.vendor_company_name}</h3>
                                        </div>
                                    </div>
                                    <div className="flex items-start gap-2 text-slate-500 text-sm leading-relaxed max-w-sm pl-0.5">
                                        <MapPin className="w-4 h-4 mt-0.5 shrink-0 text-slate-300" />
                                        <span>{selected.address}</span>
                                    </div>
                                    <div className="pt-2">
                                        <Badge variant="secondary" className="bg-slate-100 text-slate-600 border-none px-4 py-1.5 rounded-full font-mono text-xs capitalize">
                                            {selected.vendor_type.replace('_', ' ').toLowerCase()}
                                        </Badge>
                                    </div>
                                </div>

                                {/* Contact Details Grid */}
                                <div className="w-full md:w-[320px] grid grid-cols-1 gap-3">
                                    <div className="flex items-center gap-4 bg-slate-50/50 p-4 rounded-2xl border border-slate-100/50 hover:bg-white hover:border-slate-200 transition-all cursor-default group">
                                        <div className="w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center text-slate-400 group-hover:text-blue-500 transition-colors">
                                            <User className="w-4 h-4" />
                                        </div>
                                        <div>
                                            <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Contact Person</p>
                                            <p className="font-bold text-slate-800 text-sm">{selected.contact_person}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4 bg-slate-50/50 p-4 rounded-2xl border border-slate-100/50 hover:bg-white hover:border-slate-200 transition-all cursor-default group">
                                        <div className="w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center text-slate-400 group-hover:text-blue-500 transition-colors">
                                            <Mail className="w-4 h-4" />
                                        </div>
                                        <div className="truncate">
                                            <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Email Address</p>
                                            <p className="font-bold text-slate-800 text-sm truncate">{selected.email}</p>
                                        </div>
                                    </div>
                                    <div className="flex items-center gap-4 bg-slate-50/50 p-4 rounded-2xl border border-slate-100/50 hover:bg-white hover:border-slate-200 transition-all cursor-default group">
                                        <div className="w-10 h-10 rounded-xl bg-white shadow-sm flex items-center justify-center text-slate-400 group-hover:text-blue-500 transition-colors">
                                            <Phone className="w-4 h-4" />
                                        </div>
                                        <div>
                                            <p className="text-[10px] uppercase font-bold text-slate-400 tracking-wider">Phone Number</p>
                                            <p className="font-bold text-slate-800 text-sm">{selected.phone}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        );
    };

    const Step4_Items = () => {
        const addItem = () => {
            setItems([...items, {
                id: Math.random().toString(36).substr(2, 9),
                item_no: items.length + 1,
                description: '',
                uom: 'PCS',
                quantity: 1,
                unit_price: 0,
                line_total: 0,
                tax_amount: 0,
                tax_rate: 0,
                line_type: LineType.GOODS
            }]);
        };

        return (
            <div className="space-y-8 animate-in fade-in slide-in-from-right-4 duration-500 ease-out h-full flex flex-col">
                <div className="flex-1 space-y-4 overflow-y-auto pr-2 pb-4">
                    {items.map((item, index) => (
                        <div key={item.id} className="bg-white rounded-xl border border-slate-200 shadow-sm p-4 relative group hover:border-blue-200 transition-colors">
                            <div className="absolute top-4 left-0 w-1 h-8 bg-slate-200 rounded-r group-hover:bg-blue-500 transition-colors"></div>
                            <div className="pl-4">
                                <LineItemEditor
                                    item={item}
                                    index={index}
                                    currency={header.currency}
                                    onUpdate={(updated) => {
                                        const newItems = [...items];
                                        newItems[index] = updated;
                                        setItems(newItems);
                                    }}
                                    onDelete={() => {
                                        setItems(items.filter((_, i) => i !== index));
                                    }}
                                />
                            </div>
                        </div>
                    ))}

                    {items.length === 0 && (
                        <div className="text-center py-16 bg-slate-50/50 rounded-2xl border-2 border-dashed border-slate-200 group hover:border-slate-300 transition-colors cursor-pointer" onClick={addItem}>
                            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-white group-hover:scale-110 transition-all shadow-sm">
                                <ShoppingCart className="w-6 h-6 text-slate-400 group-hover:text-blue-600" />
                            </div>
                            <h3 className="text-slate-900 font-medium mb-1">Your cart is empty</h3>
                            <p className="text-slate-500 text-sm mb-6 max-w-xs mx-auto">Start building your purchase order by adding the first item request.</p>
                            <Button variant="outline" className="border-slate-300 hover:border-slate-800 hover:bg-slate-800 hover:text-white transition-all">
                                Add First Item
                            </Button>
                        </div>
                    )}

                    {items.length > 0 && (
                        <Button onClick={addItem} variant="outline" className="w-full py-6 border-dashed border-slate-300 text-slate-500 hover:text-blue-600 hover:border-blue-300 hover:bg-blue-50/10 transition-all flex items-center justify-center gap-2 group">
                            <Plus className="w-5 h-5 group-hover:scale-125 transition-transform" /> Add Another Line Item
                        </Button>
                    )}
                </div>

                {items.length > 0 && (
                    <div className="flex justify-end pt-8 border-t border-slate-100">
                        <div className="w-72 bg-slate-50 rounded-xl p-6 space-y-3 border border-slate-100">
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-500 font-medium">Subtotal</span>
                                <span className="text-slate-700 font-mono">{formatCurrency(subtotal, header.currency)}</span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-500 font-medium">VAT Total</span>
                                <span className="text-slate-700 font-mono">{formatCurrency(vatTotal, header.currency)}</span>
                            </div>
                            <div className="border-t border-slate-200 my-2 pt-2"></div>
                            <div className="flex justify-between items-baseline">
                                <span className="text-base font-bold text-slate-900">Grand Total</span>
                                <span className="text-xl font-bold text-blue-600 font-mono">{formatCurrency(grandTotal, header.currency)}</span>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        );
    };

    const Step5_Terms = () => (
        <div className="animate-in fade-in slide-in-from-right-4 duration-500 ease-out">
            <TermsEditor
                terms={terms}
                onChange={setTerms}
            />
        </div>
    );

    const Step6_Review = () => (
        <div className="space-y-8 animate-in fade-in duration-500 text-center py-16">
            <div className="relative">
                <div className="absolute inset-0 flex items-center justify-center animate-ping opacity-20">
                    <div className="w-32 h-32 bg-green-400 rounded-full"></div>
                </div>
                <div className="bg-gradient-to-tr from-green-50 to-emerald-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6 shadow-lg shadow-green-100 relative z-10">
                    <CheckCircle className="w-10 h-10 text-emerald-600" />
                </div>
            </div>

            <div className="space-y-2">
                <h3 className="text-3xl font-bold text-slate-900 tracking-tight">Ready to Submit?</h3>
                <p className="text-slate-500 max-w-md mx-auto leading-relaxed">
                    Please review the generated Purchase Order on the right. Ensure all details are correct before finalizing.
                </p>
            </div>

            <div className="bg-slate-50 rounded-2xl border border-slate-100 p-6 max-w-md mx-auto flex items-center justify-center gap-4 text-sm mt-8">
                <div className="p-2 bg-white rounded-lg shadow-sm">
                    <Building className="w-5 h-5 text-slate-400" />
                </div>
                <div className="text-left">
                    <p className="text-xs uppercase tracking-wider text-slate-400 font-bold">Approval Route</p>
                    <p className="font-semibold text-slate-800">
                        {grandTotal <= settings.manager_approval_limit ? 'MANAGER (Direct Approval)' : 'CEO (Executive Approval)'}
                    </p>
                </div>
            </div>

            <Button
                onClick={handleSubmit}
                disabled={isLoading}
                className="w-full max-w-sm mx-auto mt-8 py-7 text-lg rounded-xl shadow-xl shadow-blue-600/20 bg-slate-900 hover:bg-slate-800 hover:scale-[1.02] transition-all duration-300"
            >
                {isLoading ? (
                    <span className="flex items-center gap-2">Processing...</span>
                ) : (
                    <span className="flex items-center gap-2">Confirm & Submit Order <ArrowRight className="w-5 h-5" /></span>
                )}
            </Button>
        </div>
    );

    return (
        <div className="min-h-screen bg-[#FDFDFD] text-slate-900 font-sans selection:bg-blue-100 selection:text-blue-900 flex flex-col">
            {/* Enhanced Header */}
            <div className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-slate-100 px-8 py-4 flex items-center justify-between transition-all">
                <div className="flex items-center gap-4">
                    <Button variant="ghost" size="icon" onClick={() => navigate('/purchase-orders')} className="rounded-full hover:bg-slate-100 text-slate-500">
                        <ArrowLeft className="w-5 h-5" />
                    </Button>
                    <div>
                        <h1 className="text-xl font-bold text-slate-900 tracking-tight">Create Purchase Order</h1>
                        <p className="text-slate-500 text-xs font-medium tracking-wide items-center flex gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-blue-500"></span>
                            {header.po_number || 'New Draft'}
                        </p>
                    </div>
                </div>
                <div className="flex items-center gap-3">
                    <div className="text-right hidden sm:block mr-4">
                        <p className="text-[10px] uppercase font-bold text-slate-400 tracking-widest">Total Amount</p>
                        <p className="text-lg font-bold text-slate-900 font-mono">{formatCurrency(grandTotal, header.currency)}</p>
                    </div>
                    <Button variant="outline" className="rounded-full border-slate-200 hover:bg-slate-50 text-slate-600 hidden md:flex">
                        Save Draft
                    </Button>
                </div>
            </div>

            <div className="flex-1 max-w-[1920px] mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-8 p-6 lg:p-8 overflow-hidden h-[calc(100vh-5rem)]">

                {/* LEFT COLUMN: Input Wizard */}
                <div className="col-span-12 lg:col-span-7 flex flex-col h-full overflow-hidden bg-white rounded-3xl shadow-[0_8px_40px_-12px_rgba(0,0,0,0.06)] border border-slate-100 ring-1 ring-slate-50">

                    {/* Stepper Header */}
                    <div className="py-6 border-b border-slate-100 bg-white">
                        <div className="max-w-4xl mx-auto px-6">
                            <div className="flex items-center justify-between w-full">
                                {STEPS.map((step, index) => {
                                    const Icon = step.icon;
                                    const isActive = currentStep === step.num;
                                    const isCompleted = currentStep > step.num;
                                    const isClickable = currentStep > step.num;
                                    const isLast = index === STEPS.length - 1;

                                    return (
                                        <React.Fragment key={step.num}>
                                            <div
                                                onClick={() => isClickable && setCurrentStep(step.num)}
                                                className={`flex flex-col items-center gap-2 relative group ${isClickable ? 'cursor-pointer' : 'cursor-default'} z-10`}
                                            >
                                                <div
                                                    className={`
                                                        w-10 h-10 rounded-full flex items-center justify-center border-2 transition-all duration-300
                                                        ${isActive
                                                            ? 'bg-slate-900 border-slate-900 text-white shadow-lg shadow-slate-900/20 scale-110'
                                                            : isCompleted
                                                                ? 'bg-emerald-500 border-emerald-500 text-white'
                                                                : 'bg-white border-slate-200 text-slate-300'
                                                        }
                                                    `}
                                                >
                                                    {isCompleted ? <Check className="w-5 h-5" /> : <Icon className="w-4 h-4" />}
                                                </div>

                                                <span
                                                    className={`
                                                        absolute -bottom-8 text-[10px] font-bold tracking-widest uppercase whitespace-nowrap transition-colors duration-300
                                                        ${isActive ? 'text-slate-900' : isCompleted ? 'text-emerald-600' : 'text-slate-400'}
                                                    `}
                                                >
                                                    {step.title}
                                                </span>
                                            </div>

                                            {!isLast && (
                                                <div className="flex-1 mx-2 sm:mx-4 flex items-center justify-center relative min-w-[20px]">
                                                    {/* Line */}
                                                    <div
                                                        className={`absolute inset-0 top-1/2 -translate-y-1/2 h-[2px] transition-colors duration-500 -z-10
                                                            ${isCompleted ? 'bg-emerald-500' : 'bg-slate-100'}
                                                        `}
                                                    />

                                                    {/* Arrow Icon */}
                                                    <div className={`p-1 bg-white rounded-full transition-colors duration-300
                                                        ${isCompleted ? 'text-emerald-500' : 'text-slate-200'}
                                                    `}>
                                                        <ChevronRight className="w-4 h-4" />
                                                    </div>
                                                </div>
                                            )}
                                        </React.Fragment>
                                    );
                                })}
                            </div>
                        </div>
                    </div>

                    {/* Content Area */}
                    <div className="flex-1 overflow-y-auto p-8 lg:p-10 scrollbar-thin scrollbar-thumb-slate-200 scrollbar-track-transparent">
                        {currentStep === 1 && Step1_Basics()}
                        {currentStep === 2 && Step2_Buyer()}
                        {currentStep === 3 && Step3_Vendor()}
                        {currentStep === 4 && Step4_Items()}
                        {currentStep === 5 && Step5_Terms()}
                        {currentStep === 6 && Step6_Review()}
                    </div>

                    {/* Footer Actions */}
                    <div className="p-6 border-t border-slate-100 bg-slate-50/50 flex justify-between items-center shrink-0">
                        <Button
                            variant="ghost"
                            onClick={handleBack}
                            disabled={currentStep === 1}
                            className={`hover:bg-slate-200/50 text-slate-500 hover:text-slate-900 transition-all ${currentStep === 1 ? 'opacity-0 pointer-events-none' : ''}`}
                        >
                            <ArrowLeft className="w-4 h-4 mr-2" /> Back
                        </Button>

                        {currentStep < 6 && (
                            <Button
                                onClick={handleNext}
                                className="bg-slate-900 text-white rounded-xl px-8 py-6 shadow-lg shadow-slate-900/10 hover:bg-slate-800 hover:shadow-xl hover:shadow-slate-900/20 transition-all active:scale-95"
                            >
                                Next Step <ArrowRight className="w-4 h-4 ml-2" />
                            </Button>
                        )}
                    </div>
                </div>

                {/* RIGHT COLUMN: Live Preview */}
                <div className="col-span-12 lg:col-span-5 h-full overflow-hidden hidden lg:block rounded-3xl border border-slate-200 shadow-sm bg-slate-50 relative">
                    <div className="absolute inset-0 overflow-y-auto p-8 scrollbar-hide">
                        <div className="transform scale-[0.85] origin-top text-left w-full">
                            <POLivePreview
                                header={header}
                                vendor={vendors.find(v => v.id === selectedVendorId)}
                                buyer={buyers.find(b => b.id === selectedBuyerId)}
                                items={items}
                                terms={terms}
                                totals={{ subtotal, vatTotal, grandTotal }}
                            />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PurchaseOrderCreate;
