import React, { useState } from 'react';
import type { PurchaseOrderTerms } from '../../types';
import { Badge } from '../ui/base';
import { Textarea, Label, Select } from '../ui/form-elements';
import { ChevronDown, ChevronUp, Settings2, ShieldCheck, Truck, CreditCard } from 'lucide-react';
import { cn } from '../ui/base';

interface TermsEditorProps {
    terms: PurchaseOrderTerms;
    onChange: (terms: PurchaseOrderTerms) => void;
}

const TEMPLATES = {
    general: [
        { label: "Standard", text: "Standard payment terms apply. Goods remain property of seller until paid in full." },
        { label: "Net 30", text: "Payment due within 30 days of invoice receipt." }
    ]
};

const TermBlock = ({ icon: Icon, title, content, onChange, placeholder }: any) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className={cn(
            "rounded-2xl border transition-all duration-300 overflow-hidden",
            isOpen ? "border-slate-200 bg-white shadow-sm ring-1 ring-slate-100" : "border-slate-100 bg-slate-50/50 hover:bg-white hover:border-slate-200"
        )}>
            <div
                className="p-4 flex justify-between items-center cursor-pointer"
                onClick={() => setIsOpen(!isOpen)}
            >
                <div className="flex items-center gap-3">
                    <div className={cn(
                        "w-8 h-8 rounded-lg flex items-center justify-center transition-colors",
                        isOpen ? "bg-slate-900 text-white" : "bg-white text-slate-400 border border-slate-100 shadow-sm"
                    )}>
                        <Icon className="w-4 h-4" />
                    </div>
                    <div>
                        <h4 className="font-bold text-sm text-slate-800">{title}</h4>
                        {!isOpen && content && (
                            <p className="text-[10px] text-emerald-600 font-bold uppercase tracking-wider mt-0.5">Customized</p>
                        )}
                    </div>
                </div>
                <div className="flex items-center gap-2">
                    {content && !isOpen && (
                        <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></div>
                    )}
                    {isOpen ? <ChevronUp className="w-4 h-4 text-slate-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                </div>
            </div>

            {isOpen && (
                <div className="px-4 pb-4 animate-in fade-in slide-in-from-top-2 duration-300">
                    <div className="flex gap-2 mb-3 items-center overflow-x-auto pb-1 scrollbar-hide">
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest whitespace-nowrap">Standard Templates:</span>
                        {TEMPLATES.general.map((t, idx) => (
                            <button
                                key={idx}
                                onClick={() => onChange(t.text)}
                                className="px-3 py-1 bg-white border border-slate-200 rounded-lg text-[10px] font-bold text-slate-600 hover:border-slate-800 hover:text-slate-800 transition-all whitespace-nowrap"
                            >
                                {t.label}
                            </button>
                        ))}
                    </div>

                    <Textarea
                        value={content || ''}
                        onChange={(e) => onChange(e.target.value)}
                        placeholder={placeholder}
                        rows={4}
                        className="text-sm font-medium w-full rounded-xl bg-slate-50 border-slate-100 focus:bg-white focus:border-slate-800 transition-all"
                    />
                </div>
            )}
        </div>
    );
};

export const TermsEditor: React.FC<TermsEditorProps> = ({ terms, onChange }) => {

    const updateTerm = (key: keyof PurchaseOrderTerms, val: any) => {
        onChange({ ...terms, [key]: val });
    };

    return (
        <div className="space-y-6 animate-in fade-in slide-in-from-right-4 duration-500">
            <div className="flex items-center justify-between mb-2 px-2">
                <div>
                    <h3 className="text-xl font-bold text-slate-900 tracking-tight">Terms & Conditions</h3>
                    <p className="text-slate-500 text-xs font-medium">Define the legal and operational framework for this order.</p>
                </div>
                <Badge variant="outline" className="rounded-full bg-slate-50 text-slate-400 border-slate-200 font-bold">Draft</Badge>
            </div>

            <div className="grid grid-cols-1 gap-4">
                {/* 1. General Terms */}
                <TermBlock
                    icon={ShieldCheck}
                    title="General Provisions"
                    content={terms.general}
                    onChange={(val: string) => updateTerm('general', val)}
                    placeholder="Standard T&Cs, liability, governing law..."
                />

                {/* 2. Logistics & Delivery */}
                <div className="rounded-2xl border border-slate-100 bg-white p-5 space-y-4 shadow-sm">
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-blue-50 text-blue-600 flex items-center justify-center">
                            <Truck className="w-4 h-4" />
                        </div>
                        <h4 className="font-bold text-sm text-slate-800">Logistics & Delivery</h4>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="space-y-2">
                            <Label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">Delivery Terms (Incoterms)</Label>
                            <Select
                                value={terms.delivery_terms || ''}
                                onChange={(e: any) => updateTerm('delivery_terms', e.target.value)}
                                className="h-10 rounded-xl bg-slate-50 border-slate-100 focus:bg-white"
                            >
                                <option value="">Select IncoTerms...</option>
                                <option value="DDP">DDP - Delivered Duty Paid</option>
                                <option value="EXW">EXW - Ex Works</option>
                                <option value="FOB">FOB - Free On Board</option>
                                <option value="CIF">CIF - Cost, Insurance and Freight</option>
                            </Select>
                        </div>
                        <div className="space-y-2">
                            <Label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">Payment Terms</Label>
                            <Select
                                value={terms.payment_terms || ''}
                                onChange={(e: any) => updateTerm('payment_terms', e.target.value)}
                                className="h-10 rounded-xl bg-slate-50 border-slate-100 focus:bg-white"
                            >
                                <option value="">Select Payment Terms...</option>
                                <option value="Net 30">Net 30 Days</option>
                                <option value="Net 15">Net 15 Days</option>
                                <option value="Immediate">Immediate Payment</option>
                                <option value="PDC">Post Dated Cheque</option>
                            </Select>
                        </div>
                    </div>
                </div>

                {/* 3. Product Specific Terms */}
                <TermBlock
                    icon={Settings2}
                    title="Product Specific Clauses"
                    content={terms.specific_product}
                    onChange={(val: string) => updateTerm('specific_product', val)}
                    placeholder="Warranty, installation, training, or support clauses..."
                />

                {/* 4. Custom Terms */}
                <TermBlock
                    icon={CreditCard}
                    title="Additional Agreements"
                    content={terms.custom}
                    onChange={(val: string) => updateTerm('custom', val)}
                    placeholder="Any other special conditions or discounts agreed upon..."
                />
            </div>
        </div>
    );
};
