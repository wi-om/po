import React, { createContext, useContext, useState, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { X, CheckCircle, AlertCircle, Info } from 'lucide-react';
import { cn } from '../components/ui/base';

export type ToastType = 'success' | 'error' | 'info' | 'warning';

export interface Toast {
    id: string;
    message: string;
    type: ToastType;
    duration?: number;
}

interface ToastContextType {
    showToast: (message: string, type: ToastType, duration?: number) => void;
}

const ToastContext = createContext<ToastContextType | undefined>(undefined);

export const useToast = () => {
    const context = useContext(ToastContext);
    if (!context) {
        throw new Error('useToast must be used within a ToastProvider');
    }
    return context;
};

export const ToastProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const [toasts, setToasts] = useState<Toast[]>([]);

    const removeToast = useCallback((id: string) => {
        setToasts((prev) => prev.filter((t) => t.id !== id));
    }, []);

    const showToast = useCallback((message: string, type: ToastType, duration = 3000) => {
        const id = Math.random().toString(36).substring(2, 9);
        setToasts((prev) => [...prev, { id, message, type, duration }]);

        if (duration > 0) {
            setTimeout(() => {
                removeToast(id);
            }, duration);
        }
    }, [removeToast]);

    return (
        <ToastContext.Provider value={{ showToast }}>
            {children}
            {createPortal(
                <div className="fixed top-6 left-1/2 -translate-x-1/2 z-[9999] flex flex-col gap-3 pointer-events-none w-full max-w-md px-4">
                    {toasts.map((toast) => (
                        <div
                            key={toast.id}
                            className="bg-white pointer-events-auto flex items-start gap-4 p-4 rounded-2xl shadow-2xl border border-slate-100 ring-1 ring-black/5 animate-in slide-in-from-top-4 fade-in duration-300"
                        >
                            <div className={cn(
                                "w-10 h-10 rounded-full flex items-center justify-center shrink-0 shadow-sm",
                                {
                                    'bg-emerald-100 text-emerald-600': toast.type === 'success',
                                    'bg-rose-100 text-rose-600': toast.type === 'error',
                                    'bg-blue-100 text-blue-600': toast.type === 'info',
                                    'bg-amber-100 text-amber-600': toast.type === 'warning',
                                }
                            )}>
                                {toast.type === 'success' && <CheckCircle className="w-5 h-5" />}
                                {toast.type === 'error' && <AlertCircle className="w-5 h-5" />}
                                {toast.type === 'info' && <Info className="w-5 h-5" />}
                                {toast.type === 'warning' && <AlertCircle className="w-5 h-5" />}
                            </div>

                            <div className="flex-1 pt-0.5">
                                <h4 className={cn("font-bold text-sm mb-0.5 capitalize", {
                                    'text-emerald-900': toast.type === 'success',
                                    'text-rose-900': toast.type === 'error',
                                    'text-blue-900': toast.type === 'info',
                                    'text-amber-900': toast.type === 'warning',
                                })}>
                                    {toast.type}
                                </h4>
                                <p className="text-sm font-medium text-slate-600 leading-relaxed">{toast.message}</p>
                            </div>

                            <button
                                onClick={() => removeToast(toast.id)}
                                className="text-slate-400 hover:text-slate-600 transition-colors p-1 hover:bg-slate-100 rounded-lg -mr-2 -mt-2"
                            >
                                <X className="w-4 h-4" />
                            </button>
                        </div>
                    ))}
                </div>,
                document.body
            )}
        </ToastContext.Provider>
    );
};
