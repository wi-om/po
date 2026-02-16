import React from 'react';
import type {
    PurchaseOrderItem,
    PurchaseOrderTerms,
    Vendor,
    PurchaserProfile,
    POHeader
} from '../../types';
import { formatCurrency, formatDate } from '../../utils/format';
import { Badge } from '../ui/base';
import { cn } from '../ui/base';

interface POLivePreviewProps {
    header: POHeader;
    items: PurchaseOrderItem[];
    terms: PurchaseOrderTerms;
    vendor?: Vendor;
    buyer?: PurchaserProfile;
    totals: {
        subtotal: number;
        vatTotal: number;
        grandTotal: number;
    };
    className?: string;
}

export const POLivePreview: React.FC<POLivePreviewProps> = ({
    header,
    items,
    terms,
    vendor,
    buyer,
    totals,
    className
}) => {
    return (
        <div className={cn("bg-white p-10 rounded-xl shadow-sm border border-slate-100 text-sm", className)} id="po-preview">
            {/* Header */}
            <div className="flex justify-between items-start border-b border-slate-100 pb-8 mb-8">
                <div>
                    <h2 className="text-3xl font-bold text-slate-900 tracking-tight">PURCHASE ORDER</h2>
                    <p className="text-slate-400 mt-1 font-mono text-xs">{header.po_number}</p>
                    <Badge className="mt-3 bg-slate-100 text-slate-600 border-slate-200 uppercase tracking-wider hover:text-slate-200 text-[10px] font-bold px-2 py-0.5">Draft Preview</Badge>
                </div>
                <div className="text-right space-y-1.5 text-slate-600">
                    <p><span className="text-slate-400 uppercase text-[10px] font-bold tracking-wider mr-2">Date:</span> <span className="font-medium text-slate-900">{formatDate(header.po_date)}</span></p>
                    {header.quote_ref && <p><span className="text-slate-400 uppercase text-[10px] font-bold tracking-wider mr-2">Ref:</span> <span className="font-medium text-slate-900">{header.quote_ref}</span></p>}
                    <p><span className="text-slate-400 uppercase text-[10px] font-bold tracking-wider mr-2">Currency:</span> <span className="font-medium text-slate-900">{header.currency}</span></p>
                </div>
            </div>

            {/* Addresses */}
            <div className="grid grid-cols-2 gap-12 mb-10">
                <div>
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Vendor (From)</h3>
                    {vendor ? (
                        <div className="space-y-1.5 text-slate-600">
                            <p className="font-bold text-slate-900 text-base">{vendor.vendor_company_name}</p>
                            <p className="whitespace-pre-line leading-relaxed">{vendor.address}</p>
                            <div className="pt-2">
                                <p className="text-xs uppercase text-slate-400 font-bold">Attention</p>
                                <p className="font-medium text-slate-900">{vendor.contact_person}</p>
                            </div>
                            <div>
                                <p className="text-xs uppercase text-slate-400 font-bold">Email</p>
                                <p className="text-blue-600 font-medium">{vendor.email}</p>
                            </div>
                            {vendor.trn && <p className="text-xs text-slate-400 mt-1 font-mono">TRN: {vendor.trn}</p>}
                        </div>
                    ) : (
                        <div className="text-slate-300 italic bg-slate-50/50 p-6 rounded-lg border-2 border-dashed border-slate-100 text-center">
                            Select a vendor...
                        </div>
                    )}
                </div>
                <div>
                    <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">Ship To (Buyer)</h3>
                    {buyer ? (
                        <div className="space-y-1.5 text-slate-600">
                            <p className="font-bold text-slate-900 text-base">{buyer.company_name}</p>
                            <p className="whitespace-pre-line leading-relaxed">{buyer.address}</p>
                            <div className="pt-2">
                                <p className="text-xs uppercase text-slate-400 font-bold">Attention</p>
                                <p className="font-medium text-slate-900">{buyer.contact_person}</p>
                            </div>
                            <div>
                                <p className="text-xs uppercase text-slate-400 font-bold">Email</p>
                                <p className="text-blue-600 font-medium">{buyer.email}</p>
                            </div>
                            {buyer.trn && <p className="text-xs text-slate-400 mt-1 font-mono">TRN: {buyer.trn}</p>}
                        </div>
                    ) : (
                        <div className="text-slate-300 italic bg-slate-50/50 p-6 rounded-lg border-2 border-dashed border-slate-100 text-center">
                            Select a purchaser...
                        </div>
                    )}
                </div>
            </div>

            {/* Items Table */}
            <div className="mb-10 border border-slate-100 rounded-lg overflow-y-auto overflow-x-scroll">
                <table className="w-full">
                    <thead className="bg-slate-50/80 text-slate-500 text-[10px] uppercase font-bold tracking-widest border-b border-slate-100">
                        <tr>
                            <th className="px-6 py-4 text-left w-16">#</th>
                            <th className="px-6 py-4 text-left">Description</th>
                            <th className="px-6 py-4 text-right w-24">Qty</th>
                            <th className="px-6 py-4 text-right w-32">Rate</th>
                            <th className="px-6 py-4 text-right w-32">Amount</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-50 bg-white">
                        {items.length > 0 ? (
                            items.map((item, idx) => (
                                <tr key={item.id} className="group hover:bg-slate-50/50 transition-colors">
                                    <td className="px-6 py-4 text-slate-400 font-mono text-xs">{idx + 1}</td>
                                    <td className="px-6 py-4">
                                        <p className="font-bold text-slate-800 text-sm">{item.description || '—'}</p>
                                        {item.item_name && <p className="text-xs text-slate-500 mt-0.5">{item.item_name}</p>}
                                        {item.description_lines?.map((line, i) => (
                                            <p key={i} className="text-xs text-slate-500 pl-3 border-l-2 border-slate-200 mt-1 ml-1">{line}</p>
                                        ))}
                                        {item.lead_time_value && (
                                            <div className="mt-2 inline-flex items-center px-2 py-0.5 rounded text-[10px] font-medium bg-blue-50 text-blue-700">
                                                Lead Time: {item.lead_time_value} {item.lead_time_unit}
                                            </div>
                                        )}
                                    </td>
                                    <td className="px-6 py-4 text-right whitespace-nowrap text-slate-600 font-medium">
                                        {item.quantity} <span className="text-[10px] text-slate-400 ml-1">{item.uom}</span>
                                    </td>
                                    <td className="px-6 py-4 text-right text-slate-600 font-mono text-xs">
                                        {formatCurrency(item.unit_price, header.currency)}
                                    </td>
                                    <td className="px-6 py-4 text-right font-bold text-slate-900 font-mono text-sm">
                                        {formatCurrency(item.line_total, header.currency)}
                                    </td>
                                </tr>
                            ))
                        ) : (
                            <tr>
                                <td colSpan={5} className="px-6 py-12 text-center text-slate-300 italic">
                                    No items added yet.
                                </td>
                            </tr>
                        )}
                    </tbody>
                    <tfoot className="bg-slate-50/80 border-t border-slate-100">
                        <tr>
                            <td colSpan={2}></td>
                            <td colSpan={2} className="px-6 py-3 text-right text-slate-500 text-xs uppercase font-bold tracking-wider">Subtotal</td>
                            <td className="px-6 py-3 text-right font-medium text-slate-700 font-mono">{formatCurrency(totals.subtotal, header.currency)}</td>
                        </tr>
                        <tr>
                            <td colSpan={2}></td>
                            <td colSpan={2} className="px-6 py-3 text-right text-slate-500 text-xs uppercase font-bold tracking-wider">VAT Total</td>
                            <td className="px-6 py-3 text-right font-medium text-slate-700 font-mono">{formatCurrency(totals.vatTotal, header.currency)}</td>
                        </tr>
                        <tr className="bg-slate-100/50">
                            <td colSpan={2}></td>
                            <td colSpan={2} className="px-6 py-4 text-right font-bold text-slate-900 text-sm uppercase tracking-wider">Grand Total</td>
                            <td className="px-6 py-4 text-right font-bold text-blue-600 text-lg font-mono">
                                {formatCurrency(totals.grandTotal, header.currency)}
                            </td>
                        </tr>
                    </tfoot>
                </table>
            </div>

            {/* Terms Summary */}
            {(terms.general || terms.goods_services?.text || terms.specific_product || terms.custom) && (
                <div className="bg-slate-50 rounded-xl p-6 text-xs space-y-4 border border-slate-100">
                    <h4 className="font-bold text-slate-800 uppercase tracking-widest border-b border-slate-200 pb-2 mb-2">Terms & Conditions</h4>

                    {terms.general && (
                        <div>
                            <span className="font-bold text-slate-700 block mb-1">General Terms</span>
                            <span className="text-slate-600 leading-relaxed">{terms.general}</span>
                        </div>
                    )}

                    {terms.goods_services?.text && (
                        <div>
                            <span className="font-bold text-slate-700 block mb-1">
                                {terms.goods_services.appliesTo === 'GOODS' ? 'Goods' : terms.goods_services.appliesTo === 'SERVICE' ? 'Services' : 'Goods & Services'}
                            </span>
                            <span className="text-slate-600 leading-relaxed">{terms.goods_services.text}</span>
                        </div>
                    )}

                    {terms.specific_product && (
                        <div>
                            <span className="font-bold text-slate-700 block mb-1">Product Specific</span>
                            <span className="text-slate-600 leading-relaxed">{terms.specific_product}</span>
                        </div>
                    )}

                    {terms.custom && (
                        <div>
                            <span className="font-bold text-slate-700 block mb-1">Additional Notes</span>
                            <span className="text-slate-600 leading-relaxed">{terms.custom}</span>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};
