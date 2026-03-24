"use client";

import { useToast } from "@/context/toast-context";
import { AlertCircle, AlertTriangle, CheckCircle, Info, X } from "lucide-react";

export function ToastContainer() {
    const { toasts, removeToast } = useToast();

    const getIcon = (type: string) => {
        switch (type) {
            case "success":
                return <CheckCircle className="w-5 h-5" />;
            case "error":
                return <AlertCircle className="w-5 h-5" />;
            case "warning":
                return <AlertTriangle className="w-5 h-5" />;
            default:
                return <Info className="w-5 h-5" />;
        }
    };

    const getStyles = (type: string) => {
        switch (type) {
            case "success":
                return "bg-green-50 text-green-800 border-green-200 dark:bg-green-900/20 dark:text-green-200 dark:border-green-800";
            case "error":
                return "bg-red-50 text-red-800 border-red-200 dark:bg-red-900/20 dark:text-red-200 dark:border-red-800";
            case "warning":
                return "bg-yellow-50 text-yellow-800 border-yellow-200 dark:bg-yellow-900/20 dark:text-yellow-200 dark:border-yellow-800";
            default:
                return "bg-blue-50 text-blue-800 border-blue-200 dark:bg-blue-900/20 dark:text-blue-200 dark:border-blue-800";
        }
    };

    const getIconColor = (type: string) => {
        switch (type) {
            case "success":
                return "text-green-500 dark:text-green-400";
            case "error":
                return "text-red-500 dark:text-red-400";
            case "warning":
                return "text-yellow-500 dark:text-yellow-400";
            default:
                return "text-blue-500 dark:text-blue-400";
        }
    };

    return (
        <div className="fixed bottom-4 right-4 z-50 flex flex-col-reverse gap-2 max-w-md">
            {toasts.map((toast) => (
                <div
                    key={toast.id}
                    className={`flex items-start gap-3 px-4 py-3 rounded-lg border shadow-lg animate-in slide-in-from-bottom ${getStyles(
                        toast.type,
                    )}`}
                >
                    <div
                        className={`flex-shrink-0 ${getIconColor(toast.type)} mt-0.5`}
                    >
                        {getIcon(toast.type)}
                    </div>
                    <div className="flex-1">
                        <p className="text-sm font-medium">{toast.message}</p>
                    </div>
                    <button
                        onClick={() => removeToast(toast.id)}
                        className="flex-shrink-0 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors"
                    >
                        <X className="w-4 h-4" />
                    </button>
                </div>
            ))}
        </div>
    );
}
