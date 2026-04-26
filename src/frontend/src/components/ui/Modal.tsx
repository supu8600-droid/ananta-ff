import { cn } from "@/lib/utils";
import { X } from "lucide-react";
import { type ReactNode, useEffect, useRef } from "react";

interface ModalProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  description?: string;
  children: ReactNode;
  className?: string;
  size?: "sm" | "md" | "lg";
}

const sizeClasses = {
  sm: "max-w-sm",
  md: "max-w-md",
  lg: "max-w-lg",
};

export function Modal({
  open,
  onClose,
  title,
  description,
  children,
  className,
  size = "md",
}: ModalProps) {
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", handleKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === overlayRef.current) onClose();
  };

  return (
    // biome-ignore lint/a11y/useKeyWithClickEvents: overlay click handled via keyboard in useEffect
    <div
      ref={overlayRef}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      onClick={handleOverlayClick}
      data-ocid="modal.dialog"
    >
      <dialog
        open
        className={cn(
          "relative w-full bg-card border border-border/60 rounded-2xl shadow-2xl m-0",
          "animate-in slide-in-from-bottom-4 duration-300",
          sizeClasses[size],
          className,
        )}
        aria-labelledby={title ? "modal-title" : undefined}
      >
        {/* Header */}
        {(title || description) && (
          <div className="flex items-start justify-between px-5 pt-5 pb-4 border-b border-border/40">
            <div>
              {title && (
                <h2
                  id="modal-title"
                  className="text-base font-display font-bold text-foreground"
                >
                  {title}
                </h2>
              )}
              {description && (
                <p className="text-sm text-muted-foreground mt-0.5">
                  {description}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={onClose}
              className="ml-3 shrink-0 text-muted-foreground hover:text-foreground transition-colors"
              aria-label="Close modal"
              data-ocid="modal.close_button"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        )}
        {!title && !description && (
          <button
            type="button"
            onClick={onClose}
            className="absolute top-4 right-4 text-muted-foreground hover:text-foreground transition-colors z-10"
            aria-label="Close modal"
            data-ocid="modal.close_button"
          >
            <X className="w-5 h-5" />
          </button>
        )}
        {/* Content */}
        <div className="px-5 py-4">{children}</div>
      </dialog>
    </div>
  );
}

interface ConfirmModalProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  title: string;
  description?: string;
  confirmLabel?: string;
  cancelLabel?: string;
  danger?: boolean;
  loading?: boolean;
}

export function ConfirmModal({
  open,
  onClose,
  onConfirm,
  title,
  description,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  danger = false,
  loading = false,
}: ConfirmModalProps) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title={title}
      description={description}
      size="sm"
    >
      <div className="flex gap-3 mt-2">
        <button
          type="button"
          onClick={onClose}
          className="flex-1 py-2.5 rounded-xl border border-border/60 text-sm font-semibold text-muted-foreground hover:text-foreground hover:border-border transition-all"
          data-ocid="modal.cancel_button"
        >
          {cancelLabel}
        </button>
        <button
          type="button"
          onClick={onConfirm}
          disabled={loading}
          className={cn(
            "flex-1 py-2.5 rounded-xl text-sm font-semibold transition-all",
            "disabled:opacity-50 disabled:cursor-not-allowed",
            danger
              ? "bg-destructive text-destructive-foreground hover:brightness-110"
              : "bg-primary text-primary-foreground hover:shadow-neon-glow hover:brightness-110",
          )}
          data-ocid="modal.confirm_button"
        >
          {loading ? (
            <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin inline-block" />
          ) : (
            confirmLabel
          )}
        </button>
      </div>
    </Modal>
  );
}
