import { cn } from "@/lib/utils";
import { AlertCircle, CheckCircle2, Info, X, XCircle } from "lucide-react";
import { useEffect, useState } from "react";

export type ToastType = "success" | "error" | "warning" | "info";

interface ToastItemData {
  id: string;
  type: ToastType;
  message: string;
  title?: string;
  duration?: number;
}

interface ToastItemProps extends ToastItemData {
  onDismiss: (id: string) => void;
}

const toastConfig: Record<
  ToastType,
  { icon: React.ReactNode; className: string }
> = {
  success: {
    icon: <CheckCircle2 className="w-5 h-5 text-accent" />,
    className: "border-accent/40 bg-card shadow-neon-glow-accent",
  },
  error: {
    icon: <XCircle className="w-5 h-5 text-destructive" />,
    className: "border-destructive/40 bg-card",
  },
  warning: {
    icon: <AlertCircle className="w-5 h-5 text-yellow-400" />,
    className: "border-yellow-500/40 bg-card",
  },
  info: {
    icon: <Info className="w-5 h-5 text-secondary" />,
    className: "border-secondary/40 bg-card",
  },
};

function ToastItem({
  id,
  type,
  message,
  title,
  duration = 4500,
  onDismiss,
}: ToastItemProps) {
  const [exiting, setExiting] = useState(false);
  const config = toastConfig[type];

  useEffect(() => {
    const timeout = setTimeout(() => {
      setExiting(true);
      setTimeout(() => onDismiss(id), 300);
    }, duration);
    return () => clearTimeout(timeout);
  }, [id, duration, onDismiss]);

  return (
    <div
      data-ocid="toast"
      className={cn(
        "flex items-start gap-3 px-4 py-3 rounded-xl border min-w-[280px] max-w-[340px]",
        "transition-all duration-300",
        config.className,
        exiting ? "opacity-0 translate-x-full" : "opacity-100 translate-x-0",
      )}
    >
      <div className="shrink-0 mt-0.5">{config.icon}</div>
      <div className="flex-1 min-w-0">
        {title && (
          <p className="text-sm font-semibold text-foreground mb-0.5">
            {title}
          </p>
        )}
        <p className="text-sm text-muted-foreground leading-snug">{message}</p>
      </div>
      <button
        type="button"
        onClick={() => {
          setExiting(true);
          setTimeout(() => onDismiss(id), 300);
        }}
        className="shrink-0 text-muted-foreground hover:text-foreground transition-colors"
        aria-label="Dismiss toast"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}

// Toast state manager — exported as singleton
let toastQueue: ToastItemData[] = [];
let setToastsFn: ((t: ToastItemData[]) => void) | null = null;

export const toast = {
  show: (
    type: ToastType,
    message: string,
    title?: string,
    duration?: number,
  ) => {
    const item: ToastItemData = {
      id: Math.random().toString(36).slice(2),
      type,
      message,
      title,
      duration,
    };
    toastQueue = [...toastQueue, item];
    setToastsFn?.(toastQueue);
  },
  success: (message: string, title?: string) =>
    toast.show("success", message, title),
  error: (message: string, title?: string) =>
    toast.show("error", message, title),
  warning: (message: string, title?: string) =>
    toast.show("warning", message, title),
  info: (message: string, title?: string) => toast.show("info", message, title),
};

export function ToastContainer() {
  const [toasts, setToasts] = useState<ToastItemData[]>([]);

  useEffect(() => {
    setToastsFn = setToasts;
    return () => {
      setToastsFn = null;
    };
  }, []);

  const dismiss = (id: string) => {
    toastQueue = toastQueue.filter((t) => t.id !== id);
    setToasts([...toastQueue]);
  };

  if (toasts.length === 0) return null;

  return (
    <div className="fixed top-4 right-4 z-[9999] flex flex-col gap-2 pointer-events-none">
      {toasts.map((t) => (
        <div key={t.id} className="pointer-events-auto">
          <ToastItem {...t} onDismiss={dismiss} />
        </div>
      ))}
    </div>
  );
}
