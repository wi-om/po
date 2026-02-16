import React from 'react';
import { cn } from './base';

interface DataTableProps<T> {
    data: T[];
    columns: {
        header: string;
        accessor: (item: T) => React.ReactNode;
        className?: string;
    }[];
    onRowClick?: (item: T) => void;
}

export function DataTable<T extends { id: string | number }>({ data, columns, onRowClick }: DataTableProps<T>) {
    return (
        <div className="rounded-xl border border-slate-200 bg-white shadow-sm overflow-hidden">
            <table className="w-full text-sm hover:shadow-sm transition-shadow">
                <thead className="bg-slate-50/50 border-b border-slate-100">
                    <tr>
                        {columns.map((col, index) => (
                            <th
                                key={index}
                                className={cn(
                                    "h-12 px-6 text-left align-middle font-bold text-slate-500 uppercase tracking-widest text-[11px]",
                                    col.className
                                )}
                            >
                                {col.header}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody className="divide-y divide-slate-50">
                    {data.map((row) => (
                        <tr
                            key={row.id}
                            className={cn(
                                "transition-colors group hover:bg-slate-50/60",
                                onRowClick && "cursor-pointer"
                            )}
                            onClick={() => onRowClick && onRowClick(row)}
                        >
                            {columns.map((col, index) => (
                                <td
                                    key={index}
                                    className={cn("p-4 px-6 align-middle text-slate-700 font-medium group-hover:text-slate-900 transition-colors", col.className)}
                                >
                                    {col.accessor(row)}
                                </td>
                            ))}
                        </tr>
                    ))}
                    {data.length === 0 && (
                        <tr>
                            <td colSpan={columns.length} className="h-32 text-center text-slate-400 text-xs uppercase tracking-widest font-semibold bg-slate-50/20">
                                No results found
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}
