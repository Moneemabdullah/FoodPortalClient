import { X } from "lucide-react";

interface ToastProps {
  message: string;
  type?: "success" | "error" | "warning" | "info";
  onClose?: () => void;
}

export function Toast({ message, type = "info", onClose }: ToastProps) {
  const typeClasses = {
    success: "alert-success",
    error: "alert-error",
    warning: "alert-warning",
    info: "alert-info",
  };

  return (
    <div className={`alert ${typeClasses[type]} shadow-lg`}>
      <span>{message}</span>
      {onClose && (
        <button onClick={onClose} className="btn btn-sm btn-ghost">
          <X className="w-4 h-4" />
        </button>
      )}
    </div>
  );
}
