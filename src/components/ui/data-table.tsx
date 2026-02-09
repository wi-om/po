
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
        <div className="rounded-md border overflow-hidden">
            <table className="w-full text-sm">
                <thead className="bg-gray-100 dark:bg-gray-800">
                    <tr className="border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted">
                        {columns.map((col, index) => (
                            <th
                                key={index}
                                className={cn(
                                    "h-12 px-4 text-left align-middle font-medium text-muted-foreground [&:has([role=checkbox])]:pr-0",
                                    col.className
                                )}
                            >
                                {col.header}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody className="[&_tr:last-child]:border-0 bg-white dark:bg-black">
                    {data.map((row) => (
                        <tr
                            key={row.id}
                            className={cn(
                                "border-b transition-colors hover:bg-muted/50 data-[state=selected]:bg-muted",
                                onRowClick && "cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-900"
                            )}
                            onClick={() => onRowClick && onRowClick(row)}
                        >
                            {columns.map((col, index) => (
                                <td
                                    key={index}
                                    className={cn("p-4 align-middle [&:has([role=checkbox])]:pr-0", col.className)}
                                >
                                    {col.accessor(row)}
                                </td>
                            ))}
                        </tr>
                    ))}
                    {data.length === 0 && (
                        <tr>
                            <td colSpan={columns.length} className="h-24 text-center">
                                No results.
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
}
