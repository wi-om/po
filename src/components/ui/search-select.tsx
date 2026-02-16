import React, { useState, useEffect, useRef } from 'react';
import { Button } from './base';
import { Search, Plus, X, ChevronDown, Check } from 'lucide-react';
import { cn } from './base';

interface Option {
    id: string;
    label: string;
    subLabel?: string;
    [key: string]: any;
}

interface SearchSelectProps {
    options: Option[];
    value?: string;
    onChange: (id: string) => void;
    onAddNew?: () => void;
    placeholder?: string;
    label?: string;
    renderOption?: (option: Option) => React.ReactNode;
}

export const SearchSelect: React.FC<SearchSelectProps> = ({
    options,
    value,
    onChange,
    onAddNew,
    placeholder = "Select...",
    label,
    renderOption
}) => {
    const [isOpen, setIsOpen] = useState(false);
    const [search, setSearch] = useState('');
    const wrapperRef = useRef<HTMLDivElement>(null);

    const filteredOptions = options.filter(opt =>
        opt.label.toLowerCase().includes(search.toLowerCase()) ||
        (opt.subLabel && opt.subLabel.toLowerCase().includes(search.toLowerCase()))
    );

    const selectedOption = options.find(o => o.id === value);

    useEffect(() => {
        function handleClickOutside(event: MouseEvent) {
            if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
                setIsOpen(false);
            }
        }
        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    return (
        <div className="relative" ref={wrapperRef}>
            {label && <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-1.5 pl-1">{label}</label>}

            <div
                className={cn(
                    "flex items-center w-full h-11 px-4 border rounded-xl bg-slate-50 border-slate-200 cursor-pointer transition-all hover:bg-white hover:border-slate-300 group",
                    isOpen && "ring-2 ring-slate-900/5 border-slate-900 bg-white"
                )}
                onClick={() => setIsOpen(!isOpen)}
            >
                <div className="flex-1 truncate">
                    {selectedOption ? (
                        <div className="flex items-center gap-2">
                            <span className="font-semibold text-slate-800">{selectedOption.label}</span>
                            {selectedOption.subLabel && <span className="text-[10px] text-slate-400 font-medium px-2 py-0.5 bg-slate-100 rounded-full">{selectedOption.subLabel}</span>}
                        </div>
                    ) : (
                        <span className="text-slate-400 font-medium">{placeholder}</span>
                    )}
                </div>

                <div className="flex items-center gap-2 ml-2">
                    {selectedOption && (
                        <div
                            className="p-1.5 hover:bg-slate-100 rounded-lg text-slate-400 hover:text-rose-500 transition-colors"
                            onClick={(e) => { e.stopPropagation(); onChange(''); }}
                        >
                            <X className="w-3.5 h-3.5" />
                        </div>
                    )}
                    <ChevronDown className={cn("w-4 h-4 text-slate-300 transition-transform duration-300", isOpen && "rotate-180 text-slate-900")} />
                </div>
            </div>

            {isOpen && (
                <div className="absolute z-50 w-full mt-2 bg-white border border-slate-100 rounded-2xl shadow-2xl max-h-80 overflow-hidden flex flex-col animate-in fade-in zoom-in-95 slide-in-from-top-2 duration-300">
                    <div className="p-3 bg-white border-b border-slate-50">
                        <div className="relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                            <input
                                autoFocus
                                placeholder="Start typing to search..."
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                className="w-full h-10 bg-slate-50 border-none rounded-xl pl-10 pr-4 text-sm font-medium focus:ring-2 focus:ring-slate-900/5 transition-all outline-none"
                            />
                        </div>
                    </div>

                    <div className="flex-1 overflow-y-auto p-2 scrollbar-thin scrollbar-thumb-slate-100 scrollbar-track-transparent">
                        {filteredOptions.length > 0 ? (
                            filteredOptions.map(option => (
                                <div
                                    key={option.id}
                                    className={cn(
                                        "px-4 py-3 cursor-pointer rounded-xl flex items-center justify-between transition-colors mb-1 last:mb-0",
                                        value === option.id ? 'bg-slate-900 text-white shadow-lg shadow-slate-900/20' : 'hover:bg-slate-50'
                                    )}
                                    onClick={() => {
                                        onChange(option.id);
                                        setIsOpen(false);
                                        setSearch('');
                                    }}
                                >
                                    {renderOption ? renderOption(option) : (
                                        <div className="flex-1">
                                            <div className={cn("font-bold text-sm", value === option.id ? 'text-white' : 'text-slate-900')}>{option.label}</div>
                                            {option.subLabel && <div className={cn("text-[10px] font-medium uppercase tracking-wider", value === option.id ? 'text-white/60' : 'text-slate-400')}>{option.subLabel}</div>}
                                        </div>
                                    )}
                                    {value === option.id && <Check className="w-4 h-4 text-white" />}
                                </div>
                            ))
                        ) : (
                            <div className="text-center py-8">
                                <Search className="w-8 h-8 text-slate-100 mx-auto mb-2" />
                                <p className="text-xs font-bold text-slate-400 uppercase tracking-widest">No results found</p>
                            </div>
                        )}
                    </div>

                    {onAddNew && (
                        <div className="p-3 bg-slate-50 border-t border-slate-100">
                            <Button
                                variant="default"
                                size="sm"
                                className="w-full h-10 rounded-xl bg-slate-900 hover:bg-slate-800 text-white shadow-sm flex items-center justify-center gap-2"
                                onClick={(e) => {
                                    e.stopPropagation();
                                    onAddNew();
                                    setIsOpen(false);
                                }}
                            >
                                <Plus className="w-4 h-4" /> Add New Profile
                            </Button>
                        </div>
                    )}
                </div>
            )}
        </div>
    );
};
