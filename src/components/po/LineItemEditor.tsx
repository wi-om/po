import React, { useState } from 'react';
import type { PurchaseOrderItem } from '../../types';
import { LineType } from '../../types';
import { Button } from '../ui/base';
import { Input, Select, Textarea, Label } from '../ui/form-elements';
import { Trash2, Plus, Edit2, X, DollarSign } from 'lucide-react';
import { formatCurrency } from '../../utils/format';

interface LineItemEditorProps {
    item: PurchaseOrderItem;
    currency: string;
    onUpdate: (updated: PurchaseOrderItem) => void;
    onDelete: () => void;
    index: number;
}

export const LineItemEditor: React.FC<LineItemEditorProps> = ({ item, currency, onUpdate, onDelete }) => {
    const [isEditingDesc, setIsEditingDesc] = useState(false);
    const [tempDesc, setTempDesc] = useState(item.description);
    const [tempDescLines, setTempDescLines] = useState<string[]>(item.description_lines || []);

    const handleSaveDesc = () => {
        onUpdate({
            ...item,
            description: tempDesc,
            description_lines: tempDescLines.length > 0 ? tempDescLines : undefined
        });
        setIsEditingDesc(false);
    };

    const addDescLine = () => {
        setTempDescLines([...tempDescLines, '']);
    };

    const updateDescLine = (idx: number, val: string) => {
        const newLines = [...tempDescLines];
        newLines[idx] = val;
        setTempDescLines(newLines);
    };

    const removeDescLine = (idx: number) => {
        setTempDescLines(tempDescLines.filter((_, i) => i !== idx));
    };

    const handleQuantityChange = (val: number) => {
        const updated = { ...item, quantity: val };
        recalculate(updated);
    };

    const handlePriceChange = (val: number) => {
        const updated = { ...item, unit_price: val };
        recalculate(updated);
    };

    const recalculate = (i: PurchaseOrderItem) => {
        const total = i.quantity * i.unit_price;
        const tax = total * (i.tax_rate / 100);
        onUpdate({
            ...i,
            line_total: total,
            tax_amount: tax
        });
    };

    return (
        <div className="relative group/card animate-in fade-in slide-in-from-bottom-2 duration-300">
            {/* Header / Main Row */}
            <div className="flex flex-col md:flex-row gap-6 items-start">
                {/* Left Side: Basic Info */}
                <div className="flex-1 space-y-4 w-full">
                    <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
                        <div className="md:col-span-8">
                            <Label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 block">Item Name / Description</Label>
                            <Input
                                placeholder="Enter item name or SKU..."
                                className="h-11 rounded-xl bg-slate-50 border-slate-200 focus:bg-white font-semibold text-slate-800"
                                value={item.item_name || ''}
                                onChange={(e) => onUpdate({ ...item, item_name: e.target.value })}
                            />
                        </div>
                        <div className="md:col-span-4">
                            <Label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 block">Line Type</Label>
                            <Select
                                value={item.line_type}
                                onChange={(e) => onUpdate({ ...item, line_type: e.target.value as LineType })}
                                className="h-11 rounded-xl bg-slate-50 border-slate-200 focus:bg-white text-sm font-medium"
                            >
                                <option value={LineType.GOODS}>📦 Goods</option>
                                <option value={LineType.SERVICE}>⚙️ Service</option>
                                <option value={LineType.MANUFACTURING}>🏭 Manufacturing</option>
                            </Select>
                        </div>
                    </div>

                    {/* Description Block */}
                    <div className="bg-slate-50/50 rounded-2xl border border-slate-100 p-4 transition-all hover:bg-white hover:shadow-sm">
                        {!isEditingDesc ? (
                            <div
                                className="cursor-pointer group/desc p-2 rounded-xl transition-all"
                                onClick={() => {
                                    setTempDesc(item.description);
                                    setTempDescLines(item.description_lines || []);
                                    setIsEditingDesc(true);
                                }}
                            >
                                <div className="flex items-center justify-between mb-2">
                                    <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Specifications</span>
                                    <Edit2 className="w-3.5 h-3.5 text-slate-300 group-hover/desc:text-blue-500 transition-colors" />
                                </div>
                                <p className="text-sm text-slate-600 leading-relaxed font-medium">
                                    {item.description || <span className="text-slate-300 italic">No description added...</span>}
                                </p>
                                {item.description_lines && item.description_lines.length > 0 && (
                                    <div className="mt-3 flex flex-wrap gap-2">
                                        {item.description_lines.map((line, i) => (
                                            <div key={i} className="px-3 py-1 bg-white border border-slate-100 rounded-lg text-xs text-slate-500 font-medium">
                                                {line}
                                            </div>
                                        ))}
                                    </div>
                                )}
                            </div>
                        ) : (
                            <div className="space-y-4 animate-in fade-in zoom-in-95 duration-200">
                                <Textarea
                                    autoFocus
                                    value={tempDesc}
                                    onChange={(e) => setTempDesc(e.target.value)}
                                    placeholder="Enter detailed description..."
                                    className="min-h-[80px] rounded-xl text-sm"
                                />
                                {item.line_type === LineType.MANUFACTURING && (
                                    <div className="space-y-3 pt-2 border-t border-slate-100">
                                        <div className="flex justify-between items-center">
                                            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Additional specs</span>
                                            <span className="text-[10px] text-blue-600 cursor-pointer flex items-center gap-1 hover:underline" onClick={addDescLine}>
                                                <Plus className="w-3 h-3" /> Add Spec
                                            </span>
                                        </div>
                                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                                            {tempDescLines.map((line, idx) => (
                                                <div key={idx} className="flex gap-2 items-center bg-white p-2 rounded-xl border border-slate-100">
                                                    <Input
                                                        value={line}
                                                        onChange={(e) => updateDescLine(idx, e.target.value)}
                                                        className="h-8 border-none bg-transparent shadow-none px-1 text-xs"
                                                        placeholder={`Spec line ${idx + 1}`}
                                                    />
                                                    <button onClick={() => removeDescLine(idx)} className="p-1 hover:bg-rose-50 rounded-lg text-rose-300 hover:text-rose-500 transition-colors">
                                                        <X className="w-3.5 h-3.5" />
                                                    </button>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                )}
                                <div className="flex justify-end gap-2 pt-2">
                                    <Button variant="ghost" size="sm" onClick={() => setIsEditingDesc(false)}>Cancel</Button>
                                    <Button size="sm" onClick={handleSaveDesc} className="bg-slate-900 text-white font-bold px-5">Save</Button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>

                {/* Right Side: Metrics / Controls */}
                <div className="w-full md:w-[320px] bg-slate-50/50 rounded-2xl border border-slate-100 p-5 space-y-5">
                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                            <Label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">Quantity</Label>
                            <Input
                                type="number"
                                min="1"
                                value={item.quantity}
                                onChange={(e) => handleQuantityChange(Number(e.target.value))}
                                className="h-10 rounded-xl bg-white border-slate-200 font-bold text-slate-700 text-center"
                            />
                        </div>
                        <div className="space-y-1.5">
                            <Label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">Unit</Label>
                            <Input
                                placeholder="PCS"
                                value={item.uom}
                                onChange={(e) => onUpdate({ ...item, uom: e.target.value })}
                                className="h-10 rounded-xl bg-white border-slate-200 font-bold text-slate-700 text-center uppercase"
                            />
                        </div>
                    </div>

                    <div className="space-y-1.5">
                        <Label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">Unit Price ({currency})</Label>
                        <div className="relative">
                            <Input
                                type="number"
                                min="0"
                                value={item.unit_price}
                                onChange={(e) => handlePriceChange(Number(e.target.value))}
                                className="h-10 rounded-xl bg-white border-slate-200 font-bold text-slate-700 pl-10 text-right font-mono"
                            />
                            <DollarSign className="absolute left-3.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-slate-300" />
                        </div>
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-1.5">
                            <Label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">VAT %</Label>
                            <Input
                                type="number"
                                min="0"
                                max="100"
                                value={item.tax_rate}
                                onChange={(e) => {
                                    const rate = Number(e.target.value);
                                    const total = item.quantity * item.unit_price;
                                    onUpdate({ ...item, tax_rate: rate, tax_amount: total * (rate / 100) });
                                }}
                                className="h-10 rounded-xl bg-white border-slate-200 font-bold text-slate-700 text-center font-mono"
                            />
                        </div>
                        <div className="space-y-1.5">
                            <Label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest pl-1">Lead Time</Label>
                            <div className="flex h-10 rounded-xl overflow-hidden border border-slate-200 bg-white shadow-sm">
                                <input
                                    type="number"
                                    className="w-1/2 flex-1 border-none bg-transparent px-2 text-center text-sm font-bold text-slate-700 focus:ring-0"
                                    placeholder="0"
                                    value={item.lead_time_value || ''}
                                    onChange={(e) => onUpdate({ ...item, lead_time_value: Number(e.target.value) })}
                                />
                                <div className="w-[1px] bg-slate-100 my-2"></div>
                                <select
                                    className="w-1/2 bg-slate-50 px-1 text-[10px] font-bold uppercase text-slate-500 border-none focus:ring-0 cursor-pointer"
                                    value={item.lead_time_unit || 'days'}
                                    onChange={(e) => onUpdate({ ...item, lead_time_unit: e.target.value as any })}
                                >
                                    <option value="days">D</option>
                                    <option value="weeks">W</option>
                                    <option value="months">M</option>
                                </select>
                            </div>
                        </div>
                    </div>

                    {/* Line Total Summary */}
                    <div className="bg-slate-900 rounded-2xl p-4 text-white shadow-lg shadow-slate-900/10">
                        <div className="flex justify-between items-center text-[10px] font-bold uppercase tracking-wider opacity-60 mb-1">
                            <span>Line Total</span>
                            <span className="text-white/40">Incl. VAT</span>
                        </div>
                        <div className="text-xl font-bold font-mono tracking-tighter text-right">
                            {formatCurrency(item.line_total + item.tax_amount, currency)}
                        </div>
                    </div>
                </div>
            </div>

            {/* Action Buttons (Floating) */}
            <div className="absolute top-0 -right-4 flex flex-col gap-2 translate-x-full opacity-0 group-hover/card:opacity-100 transition-all duration-300">
                <Button
                    variant="ghost"
                    size="icon"
                    onClick={onDelete}
                    className="w-8 h-8 rounded-full bg-white shadow-md border border-slate-100 text-rose-400 hover:text-rose-600 hover:bg-rose-50"
                >
                    <Trash2 className="w-4 h-4" />
                </Button>
            </div>
        </div>
    );
};
