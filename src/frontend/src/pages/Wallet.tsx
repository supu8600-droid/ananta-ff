import { Layout } from "@/components/Layout";
import { NeonButton } from "@/components/ui/NeonButton";
import { ShimmerList } from "@/components/ui/ShimmerCard";
import { StatusBadge, txStatusToVariant } from "@/components/ui/StatusBadge";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { useAuth } from "@/contexts/AuthContext";
import { useBackendActor } from "@/hooks/use-backend";
import type { AdminPaymentConfig, Transaction, TransactionType } from "@/types";
import {
  AlertCircle,
  ArrowDownLeft,
  ArrowUpRight,
  CheckCircle2,
  ChevronRight,
  Clock,
  Copy,
  Gift,
  History,
  ImagePlus,
  Landmark,
  Plus,
  QrCode,
  Shield,
  Smartphone,
  Trophy,
  Wallet,
  XCircle,
  Zap,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";

// ─── Mock data ──────────────────────────────────────────────────────────────

const MOCK_TRANSACTIONS: Transaction[] = [
  {
    id: "tx1",
    txType: "WINNINGS",
    amount: 500,
    status: "COMPLETED",
    createdAt: new Date(Date.now() - 3_600_000),
    note: "Alpha Elite Series — 1st Place",
  },
  {
    id: "tx2",
    txType: "KILL_REWARD",
    amount: 80,
    status: "COMPLETED",
    createdAt: new Date(Date.now() - 7_200_000),
    note: "8 kills × ₹10 each",
  },
  {
    id: "tx3",
    txType: "ENTRY_FEE",
    amount: -50,
    status: "COMPLETED",
    createdAt: new Date(Date.now() - 7_300_000),
    note: "Alpha Elite Series",
  },
  {
    id: "tx4",
    txType: "DEPOSIT",
    amount: 1000,
    status: "COMPLETED",
    createdAt: new Date(Date.now() - 86_400_000),
    note: "UPI Deposit via GPay",
  },
  {
    id: "tx5",
    txType: "REFERRAL_BONUS",
    amount: 50,
    status: "COMPLETED",
    createdAt: new Date(Date.now() - 129_600_000),
    note: "Referral Bonus — PLAYER99",
  },
  {
    id: "tx6",
    txType: "ENTRY_FEE",
    amount: -30,
    status: "COMPLETED",
    createdAt: new Date(Date.now() - 172_800_000),
    note: "Midnight Clash Solo",
  },
  {
    id: "tx7",
    txType: "WITHDRAW",
    amount: -1000,
    status: "PENDING",
    createdAt: new Date(Date.now() - 259_200_000),
    note: "UPI Withdrawal",
  },
  {
    id: "tx8",
    txType: "DEPOSIT",
    amount: 500,
    status: "FAILED",
    createdAt: new Date(Date.now() - 345_600_000),
    note: "UPI Deposit via PhonePe",
  },
];

const TX_LABELS: Record<TransactionType, string> = {
  WINNINGS: "Match Winnings",
  KILL_REWARD: "Kill Reward",
  ENTRY_FEE: "Entry Fee",
  DEPOSIT: "Deposit",
  WITHDRAW: "Withdrawal",
  REFERRAL_BONUS: "Referral Bonus",
};

const TX_ICONS: Record<TransactionType, React.ReactNode> = {
  WINNINGS: <Trophy className="w-4 h-4" />,
  KILL_REWARD: <Zap className="w-4 h-4" />,
  ENTRY_FEE: <ArrowUpRight className="w-4 h-4" />,
  DEPOSIT: <ArrowDownLeft className="w-4 h-4" />,
  WITHDRAW: <Landmark className="w-4 h-4" />,
  REFERRAL_BONUS: <Gift className="w-4 h-4" />,
};

type FilterTab = "ALL" | "DEPOSIT" | "WITHDRAW" | "ENTRY_FEE" | "WINNINGS";

const FILTER_TABS: { key: FilterTab; label: string }[] = [
  { key: "ALL", label: "All" },
  { key: "DEPOSIT", label: "Deposit" },
  { key: "WITHDRAW", label: "Withdraw" },
  { key: "ENTRY_FEE", label: "Entry Fee" },
  { key: "WINNINGS", label: "Winnings" },
];

const UPI_APPS = [
  { id: "gpay", label: "GPay", icon: "🟢" },
  { id: "phonepe", label: "PhonePe", icon: "🟣" },
  { id: "paytm", label: "Paytm", icon: "🔵" },
];

const PRESET_AMOUNTS = [10, 50, 100, 500, 1000];

// ─── Helpers ─────────────────────────────────────────────────────────────────

function formatDate(d: Date) {
  return d.toLocaleDateString("en-IN", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function formatINR(n: number) {
  return n.toLocaleString("en-IN", { minimumFractionDigits: 2 });
}

// ─── TxRow ───────────────────────────────────────────────────────────────────

function TxRow({ tx, index }: { tx: Transaction; index: number }) {
  const isCredit = tx.amount > 0;
  return (
    <div
      className="flex items-center gap-3 py-3 border-b border-border/20 last:border-0"
      data-ocid={`wallet.tx_item.${index + 1}`}
    >
      <div
        className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 ${
          isCredit
            ? "bg-accent/15 text-accent"
            : "bg-destructive/15 text-destructive"
        }`}
      >
        {TX_ICONS[tx.txType]}
      </div>
      <div className="flex-1 min-w-0">
        <p className="text-sm font-semibold text-foreground truncate">
          {TX_LABELS[tx.txType]}
        </p>
        <p className="text-xs text-muted-foreground truncate">{tx.note}</p>
        <p className="text-[10px] text-muted-foreground/60 mt-0.5">
          {formatDate(tx.createdAt)}
        </p>
      </div>
      <div className="text-right shrink-0 flex flex-col items-end gap-1">
        <p
          className={`font-mono font-bold text-sm ${
            isCredit ? "text-accent" : "text-destructive"
          }`}
        >
          {isCredit ? "+" : "−"}₹{formatINR(Math.abs(tx.amount))}
        </p>
        <StatusBadge
          variant={txStatusToVariant(tx.status)}
          className="text-[9px] px-1.5 py-0.5"
        />
      </div>
    </div>
  );
}

// ─── AdminPaymentBanner ───────────────────────────────────────────────────────

function AdminPaymentBanner({ config }: { config: AdminPaymentConfig }) {
  const [copied, setCopied] = useState(false);

  function handleCopy() {
    navigator.clipboard.writeText(config.upiId).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }

  const instructionLines = config.instructions
    ? config.instructions.split("\\n").filter(Boolean)
    : [];

  return (
    <div
      className="rounded-2xl overflow-hidden"
      style={{
        background:
          "linear-gradient(135deg, oklch(0.10 0.025 290 / 1) 0%, oklch(0.12 0.03 260 / 1) 100%)",
        border: "1.5px solid oklch(0.58 0.32 300 / 0.55)",
        boxShadow:
          "0 0 28px oklch(0.58 0.32 300 / 0.18), 0 0 60px oklch(0.58 0.28 200 / 0.10), inset 0 1px 0 oklch(0.58 0.32 300 / 0.18)",
      }}
      data-ocid="wallet.admin_payment_banner"
    >
      {/* Header bar */}
      <div
        className="flex items-center gap-2 px-4 py-2.5"
        style={{
          background:
            "linear-gradient(90deg, oklch(0.58 0.32 300 / 0.18) 0%, oklch(0.58 0.28 200 / 0.12) 100%)",
          borderBottom: "1px solid oklch(0.58 0.32 300 / 0.25)",
        }}
      >
        <QrCode className="w-4 h-4 text-primary shrink-0" />
        <span
          className="font-display font-black text-sm uppercase tracking-widest"
          style={{
            background:
              "linear-gradient(90deg, oklch(0.75 0.22 300), oklch(0.72 0.22 200))",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent",
            backgroundClip: "text",
          }}
        >
          Pay To — {config.adminName || "ANANTA FF Admin"}
        </span>
      </div>

      <div className="p-4 space-y-4">
        {/* QR Code section */}
        <div className="flex flex-col items-center gap-2">
          {config.qrCodeUrl ? (
            <div
              className="rounded-xl p-2 bg-foreground"
              style={{
                boxShadow: "0 0 20px oklch(0.58 0.32 300 / 0.3)",
              }}
            >
              <img
                src={config.qrCodeUrl}
                alt="Admin UPI QR Code"
                className="w-40 h-40 object-contain rounded-lg"
                data-ocid="wallet.admin_qr_code"
              />
            </div>
          ) : (
            <div
              className="w-40 h-40 rounded-xl flex flex-col items-center justify-center gap-2"
              style={{
                background: "oklch(0.14 0.02 270 / 1)",
                border: "1px dashed oklch(0.58 0.32 300 / 0.35)",
              }}
            >
              <QrCode className="w-10 h-10 text-primary/50" />
              <p className="text-[10px] text-muted-foreground text-center px-2">
                Use UPI ID below to pay
              </p>
            </div>
          )}
          <p className="text-[10px] text-muted-foreground font-semibold uppercase tracking-widest">
            Scan QR Code
          </p>
        </div>

        {/* UPI ID copyable box */}
        <div>
          <p className="text-[10px] font-semibold text-muted-foreground uppercase tracking-widest mb-1.5">
            UPI ID
          </p>
          <div
            className="flex items-center gap-3 px-4 py-3 rounded-xl"
            style={{
              background: "oklch(0.14 0.022 270 / 1)",
              border: "1px solid oklch(0.58 0.32 300 / 0.30)",
            }}
          >
            <span
              className="flex-1 font-mono font-bold text-base min-w-0 truncate"
              style={{
                background:
                  "linear-gradient(90deg, oklch(0.85 0.15 300), oklch(0.82 0.15 200))",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
              data-ocid="wallet.admin_upi_id"
            >
              {config.upiId || "Not configured"}
            </span>
            <button
              type="button"
              onClick={handleCopy}
              className="shrink-0 flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all text-xs font-semibold"
              style={{
                background: copied
                  ? "oklch(0.72 0.22 145 / 0.2)"
                  : "oklch(0.58 0.32 300 / 0.15)",
                border: copied
                  ? "1px solid oklch(0.72 0.22 145 / 0.5)"
                  : "1px solid oklch(0.58 0.32 300 / 0.4)",
                color: copied ? "oklch(0.72 0.22 145)" : "oklch(0.75 0.22 300)",
              }}
              data-ocid="wallet.copy_upi_button"
            >
              {copied ? (
                <>
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5" />
                  Copy
                </>
              )}
            </button>
          </div>
        </div>

        {/* Instructions */}
        {instructionLines.length > 0 && (
          <div
            className="flex items-start gap-2.5 px-3 py-2.5 rounded-xl"
            style={{
              background: "oklch(0.58 0.28 200 / 0.08)",
              border: "1px solid oklch(0.58 0.28 200 / 0.25)",
            }}
          >
            <AlertCircle className="w-3.5 h-3.5 text-secondary shrink-0 mt-0.5" />
            <div className="space-y-0.5">
              {instructionLines.map((line) => (
                <p
                  key={line}
                  className="text-xs text-muted-foreground leading-relaxed"
                >
                  {line}
                </p>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ─── AdminPaymentSkeleton ─────────────────────────────────────────────────────

function AdminPaymentSkeleton() {
  return (
    <div
      className="rounded-2xl overflow-hidden"
      style={{
        background: "oklch(0.10 0.025 290 / 1)",
        border: "1.5px solid oklch(0.58 0.32 300 / 0.25)",
      }}
      data-ocid="wallet.admin_payment_banner.loading_state"
    >
      <div
        className="h-9"
        style={{
          background: "oklch(0.14 0.022 270 / 0.6)",
          borderBottom: "1px solid oklch(0.58 0.32 300 / 0.15)",
        }}
      />
      <div className="p-4 space-y-4 flex flex-col items-center">
        <div className="w-40 h-40 rounded-xl shimmer-bg" />
        <div className="w-full h-12 rounded-xl shimmer-bg" />
        <div className="w-full h-10 rounded-xl shimmer-bg" />
      </div>
    </div>
  );
}

// ─── AddMoneySheet ───────────────────────────────────────────────────────────

function AddMoneySheet({
  open,
  onClose,
  onSuccess,
}: {
  open: boolean;
  onClose: () => void;
  onSuccess: (amt: number) => void;
}) {
  const { actor } = useBackendActor();
  const [adminConfig, setAdminConfig] = useState<AdminPaymentConfig | null>(
    null,
  );
  const [configLoading, setConfigLoading] = useState(true);
  const [configError, setConfigError] = useState(false);

  const [amount, setAmount] = useState("");
  const [selectedUpi, setSelectedUpi] = useState("gpay");
  const [upiId, setUpiId] = useState("");
  const [screenshot, setScreenshot] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success" | "error">("idle");
  const [upiIdError, setUpiIdError] = useState("");
  const fileRef = useRef<HTMLInputElement>(null);

  // Fetch admin payment config when sheet opens
  useEffect(() => {
    if (!open) return;
    setConfigLoading(true);
    setConfigError(false);

    if (!actor) {
      // Try again after short delay for actor to initialise
      const t = setTimeout(() => {
        setConfigLoading(false);
        setConfigError(true);
      }, 3000);
      return () => clearTimeout(t);
    }

    actor
      .getAdminPaymentConfig()
      .then((cfg) => {
        setAdminConfig(cfg);
        setConfigLoading(false);
      })
      .catch(() => {
        setConfigError(true);
        setConfigLoading(false);
      });
  }, [open, actor]);

  function reset() {
    setAmount("");
    setUpiId("");
    setScreenshot(null);
    setUploadProgress(0);
    setStatus("idle");
    setUpiIdError("");
    setSubmitting(false);
  }

  function handleClose() {
    reset();
    onClose();
  }

  function handlePreset(val: number) {
    setAmount(String(val));
  }

  function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0] ?? null;
    if (!file) return;
    setScreenshot(file);
    setUploadProgress(0);
    let p = 0;
    const iv = setInterval(() => {
      p += Math.random() * 20;
      if (p >= 100) {
        p = 100;
        clearInterval(iv);
      }
      setUploadProgress(Math.min(p, 100));
    }, 120);
  }

  function validateUpi(val: string) {
    if (!val.includes("@")) return "Enter a valid UPI ID (e.g. name@upi)";
    return "";
  }

  async function handleSubmit() {
    const err = validateUpi(upiId);
    if (err) {
      setUpiIdError(err);
      return;
    }
    const parsed = Number.parseFloat(amount);
    if (!parsed || parsed < 10) return;
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 1500));
    setSubmitting(false);
    setStatus("success");
    onSuccess(parsed);
  }

  return (
    <Sheet open={open} onOpenChange={(v) => !v && handleClose()}>
      <SheetContent
        side="bottom"
        className="bg-card border-t border-primary/30 rounded-t-3xl max-h-[92vh] overflow-y-auto px-5 pb-10"
        data-ocid="wallet.add_money_sheet"
      >
        <SheetHeader className="pt-2 pb-4">
          <div className="w-10 h-1 rounded-full bg-muted mx-auto mb-3" />
          <SheetTitle className="font-display font-black text-xl text-foreground text-left flex items-center gap-2">
            <Plus className="w-5 h-5 text-primary" />
            Add Money
          </SheetTitle>
        </SheetHeader>

        {status === "success" ? (
          <div
            className="flex flex-col items-center py-8 gap-4"
            data-ocid="wallet.add_money.success_state"
          >
            <div className="w-20 h-20 rounded-full bg-accent/15 flex items-center justify-center">
              <CheckCircle2 className="w-10 h-10 text-accent" />
            </div>
            <div className="text-center">
              <p className="font-display font-black text-2xl text-accent">
                ₹{formatINR(Number.parseFloat(amount))}
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                Payment request submitted!
              </p>
              <div className="flex items-center gap-1.5 justify-center mt-2">
                <Clock className="w-3 h-3 text-primary" />
                <span className="text-xs text-primary font-semibold">
                  Approval within 30 minutes
                </span>
              </div>
            </div>
            <StatusBadge variant="pending" label="PENDING APPROVAL" pulseDot />
            <NeonButton
              variant="outline"
              onClick={handleClose}
              data-ocid="wallet.add_money.close_button"
            >
              Done
            </NeonButton>
          </div>
        ) : (
          <div className="space-y-5">
            {/* ── Step 1: Admin payment details (TOP) ── */}
            <div>
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <span
                  className="inline-flex items-center justify-center w-4 h-4 rounded-full text-[9px] font-black"
                  style={{
                    background: "oklch(0.58 0.32 300 / 0.25)",
                    color: "oklch(0.75 0.22 300)",
                    border: "1px solid oklch(0.58 0.32 300 / 0.5)",
                  }}
                >
                  1
                </span>
                Send Money To Admin
              </p>

              {configLoading ? (
                <AdminPaymentSkeleton />
              ) : configError ? (
                <div
                  className="flex items-start gap-3 p-4 rounded-2xl"
                  style={{
                    background: "oklch(0.6 0.28 10 / 0.08)",
                    border: "1.5px solid oklch(0.6 0.28 10 / 0.3)",
                  }}
                  data-ocid="wallet.admin_payment_banner.error_state"
                >
                  <AlertCircle className="w-5 h-5 text-destructive shrink-0 mt-0.5" />
                  <div>
                    <p className="text-sm font-semibold text-destructive">
                      Unable to load payment details
                    </p>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      Please contact support or try again later.
                    </p>
                  </div>
                </div>
              ) : adminConfig ? (
                <AdminPaymentBanner config={adminConfig} />
              ) : null}
            </div>

            {/* Divider */}
            <div className="flex items-center gap-3">
              <div className="flex-1 h-px bg-border/30" />
              <span className="text-[10px] font-semibold text-muted-foreground uppercase tracking-widest px-2">
                Then fill details below
              </span>
              <div className="flex-1 h-px bg-border/30" />
            </div>

            {/* ── Step 2: Your payment details ── */}
            <div>
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-3 flex items-center gap-1.5">
                <span
                  className="inline-flex items-center justify-center w-4 h-4 rounded-full text-[9px] font-black"
                  style={{
                    background: "oklch(0.58 0.28 200 / 0.25)",
                    color: "oklch(0.72 0.22 200)",
                    border: "1px solid oklch(0.58 0.28 200 / 0.5)",
                  }}
                >
                  2
                </span>
                Upload Payment Proof
              </p>
            </div>

            {/* Preset amounts */}
            <div>
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                Quick Select
              </p>
              <div className="flex gap-2 flex-wrap">
                {PRESET_AMOUNTS.map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => handlePreset(p)}
                    className={`px-4 py-2 rounded-xl text-sm font-mono font-bold transition-all ${
                      amount === String(p)
                        ? "bg-primary text-primary-foreground shadow-lg"
                        : "bg-muted/50 border border-border/40 text-foreground hover:border-primary/50 hover:bg-primary/10"
                    }`}
                    data-ocid={`wallet.preset_amount.${p}`}
                  >
                    ₹{p}
                  </button>
                ))}
              </div>
            </div>

            {/* Custom amount */}
            <div>
              <label
                htmlFor="add-amount"
                className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block"
              >
                Custom Amount (Min ₹10)
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground font-mono font-bold">
                  ₹
                </span>
                <Input
                  id="add-amount"
                  type="number"
                  min={10}
                  placeholder="0.00"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  className="pl-7 bg-muted/30 border-border/50 font-mono text-lg font-bold focus:border-primary/60"
                  data-ocid="wallet.amount_input"
                />
              </div>
            </div>

            {/* UPI App selector */}
            <div>
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                Paid via
              </p>
              <div className="flex gap-2">
                {UPI_APPS.map((app) => (
                  <button
                    key={app.id}
                    type="button"
                    onClick={() => setSelectedUpi(app.id)}
                    className={`flex-1 flex flex-col items-center gap-1.5 py-3 rounded-xl border transition-all ${
                      selectedUpi === app.id
                        ? "border-primary/70 bg-primary/10 shadow-lg"
                        : "border-border/40 bg-muted/30 hover:border-primary/40"
                    }`}
                    data-ocid={`wallet.upi_app.${app.id}`}
                  >
                    <span className="text-2xl">{app.icon}</span>
                    <span className="text-xs font-semibold text-foreground">
                      {app.label}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            {/* User UPI ID */}
            <div>
              <label
                htmlFor="add-upi-id"
                className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block"
              >
                Your UPI ID
              </label>
              <div className="relative">
                <Smartphone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  id="add-upi-id"
                  type="text"
                  placeholder="yourname@upi"
                  value={upiId}
                  onChange={(e) => {
                    setUpiId(e.target.value);
                    setUpiIdError("");
                  }}
                  onBlur={() => setUpiIdError(validateUpi(upiId))}
                  className="pl-9 bg-muted/30 border-border/50 focus:border-primary/60"
                  data-ocid="wallet.upi_id_input"
                />
              </div>
              {upiIdError && (
                <p
                  className="text-xs text-destructive mt-1"
                  data-ocid="wallet.upi_id_input.field_error"
                >
                  {upiIdError}
                </p>
              )}
            </div>

            {/* Screenshot upload */}
            <div>
              <p className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">
                Payment Screenshot
              </p>
              <button
                type="button"
                onClick={() => fileRef.current?.click()}
                className={`w-full flex items-center gap-3 p-4 rounded-xl border-2 border-dashed transition-all ${
                  screenshot
                    ? "border-accent/50 bg-accent/5"
                    : "border-border/40 bg-muted/20 hover:border-primary/40 hover:bg-primary/5"
                }`}
                data-ocid="wallet.screenshot_upload"
              >
                {screenshot ? (
                  <>
                    <CheckCircle2 className="w-5 h-5 text-accent shrink-0" />
                    <span className="text-sm text-accent font-semibold truncate">
                      {screenshot.name}
                    </span>
                  </>
                ) : (
                  <>
                    <ImagePlus className="w-5 h-5 text-muted-foreground shrink-0" />
                    <span className="text-sm text-muted-foreground">
                      Tap to upload screenshot
                    </span>
                  </>
                )}
              </button>
              <input
                ref={fileRef}
                type="file"
                accept="image/*"
                className="hidden"
                onChange={handleFile}
              />
              {screenshot && uploadProgress < 100 && (
                <div className="mt-2 space-y-1">
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Uploading…</span>
                    <span>{Math.round(uploadProgress)}%</span>
                  </div>
                  <Progress value={uploadProgress} className="h-1.5" />
                </div>
              )}
            </div>

            <NeonButton
              variant="primary"
              fullWidth
              size="lg"
              loading={submitting}
              disabled={
                !amount ||
                Number.parseFloat(amount) < 10 ||
                !upiId ||
                !screenshot ||
                uploadProgress < 100
              }
              onClick={handleSubmit}
              data-ocid="wallet.add_money.submit_button"
            >
              Submit Payment Request
            </NeonButton>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}

// ─── WithdrawSheet ────────────────────────────────────────────────────────────

function WithdrawSheet({
  open,
  onClose,
  balance,
}: {
  open: boolean;
  onClose: () => void;
  balance: number;
}) {
  const [amount, setAmount] = useState("");
  const [upiId, setUpiId] = useState("");
  const [upiError, setUpiError] = useState("");
  const [amtError, setAmtError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<"idle" | "success">("idle");

  function reset() {
    setAmount("");
    setUpiId("");
    setUpiError("");
    setAmtError("");
    setSubmitting(false);
    setStatus("idle");
  }

  function handleClose() {
    reset();
    onClose();
  }

  function validateAmt(val: string) {
    const n = Number.parseFloat(val);
    if (!val || Number.isNaN(n)) return "Enter a valid amount";
    if (n < 100) return "Minimum withdrawal is ₹100";
    if (n > balance) return `Insufficient balance (Max ₹${formatINR(balance)})`;
    return "";
  }

  function validateUpi(val: string) {
    if (!val.includes("@")) return "Enter a valid UPI ID (e.g. name@upi)";
    return "";
  }

  async function handleSubmit() {
    const ae = validateAmt(amount);
    const ue = validateUpi(upiId);
    if (ae) {
      setAmtError(ae);
      return;
    }
    if (ue) {
      setUpiError(ue);
      return;
    }
    setSubmitting(true);
    await new Promise((r) => setTimeout(r, 1500));
    setSubmitting(false);
    setStatus("success");
  }

  const parsed = Number.parseFloat(amount);
  const isValid =
    !Number.isNaN(parsed) &&
    parsed >= 100 &&
    parsed <= balance &&
    upiId.includes("@");

  return (
    <Sheet open={open} onOpenChange={(v) => !v && handleClose()}>
      <SheetContent
        side="bottom"
        className="bg-card border-t border-secondary/30 rounded-t-3xl max-h-[85vh] overflow-y-auto px-5 pb-10"
        data-ocid="wallet.withdraw_sheet"
      >
        <SheetHeader className="pt-2 pb-4">
          <div className="w-10 h-1 rounded-full bg-muted mx-auto mb-3" />
          <SheetTitle className="font-display font-black text-xl text-foreground text-left flex items-center gap-2">
            <ArrowUpRight className="w-5 h-5 text-secondary" />
            Withdraw
          </SheetTitle>
        </SheetHeader>

        {status === "success" ? (
          <div
            className="flex flex-col items-center py-8 gap-4"
            data-ocid="wallet.withdraw.success_state"
          >
            <div className="w-20 h-20 rounded-full bg-secondary/15 flex items-center justify-center">
              <CheckCircle2 className="w-10 h-10 text-secondary" />
            </div>
            <div className="text-center">
              <p className="font-display font-black text-2xl text-secondary">
                ₹{formatINR(parsed)}
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                Withdrawal request submitted!
              </p>
              <p className="text-xs text-muted-foreground mt-1">UPI: {upiId}</p>
              <div className="flex items-center gap-1.5 justify-center mt-2">
                <Clock className="w-3 h-3 text-primary" />
                <span className="text-xs text-primary font-semibold">
                  Processed within 24 hours
                </span>
              </div>
            </div>
            <StatusBadge variant="pending" label="PROCESSING" pulseDot />
            <NeonButton
              variant="outline"
              onClick={handleClose}
              data-ocid="wallet.withdraw.close_button"
            >
              Done
            </NeonButton>
          </div>
        ) : (
          <div className="space-y-5">
            {/* Available balance */}
            <div className="bg-muted/30 border border-border/30 rounded-xl p-4 flex items-center justify-between">
              <div>
                <p className="text-xs text-muted-foreground uppercase tracking-wider">
                  Available
                </p>
                <p className="font-mono font-black text-xl text-accent">
                  ₹{formatINR(balance)}
                </p>
              </div>
              <Shield className="w-6 h-6 text-primary/50" />
            </div>

            {/* Amount input */}
            <div>
              <label
                htmlFor="withdraw-amount"
                className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block"
              >
                Withdraw Amount (Min ₹100)
              </label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground font-mono font-bold">
                  ₹
                </span>
                <Input
                  id="withdraw-amount"
                  type="number"
                  min={100}
                  max={balance}
                  placeholder="0.00"
                  value={amount}
                  onChange={(e) => {
                    setAmount(e.target.value);
                    setAmtError("");
                  }}
                  onBlur={() => setAmtError(validateAmt(amount))}
                  className="pl-7 bg-muted/30 border-border/50 font-mono text-lg font-bold focus:border-secondary/60"
                  data-ocid="wallet.withdraw_amount_input"
                />
              </div>
              {amtError && (
                <p
                  className="text-xs text-destructive mt-1"
                  data-ocid="wallet.withdraw_amount.field_error"
                >
                  {amtError}
                </p>
              )}
              <div className="flex gap-2 mt-2">
                {[100, 500, 1000].map((p) => (
                  <button
                    key={p}
                    type="button"
                    onClick={() => {
                      setAmount(String(Math.min(p, balance)));
                      setAmtError("");
                    }}
                    className="px-3 py-1.5 rounded-lg text-xs font-mono font-bold bg-muted/40 border border-border/30 text-muted-foreground hover:text-foreground hover:border-secondary/40 transition-all"
                    data-ocid={`wallet.withdraw_preset.${p}`}
                  >
                    ₹{p}
                  </button>
                ))}
                <button
                  type="button"
                  onClick={() => {
                    setAmount(String(balance));
                    setAmtError("");
                  }}
                  className="px-3 py-1.5 rounded-lg text-xs font-mono font-bold bg-muted/40 border border-border/30 text-muted-foreground hover:text-foreground hover:border-secondary/40 transition-all"
                  data-ocid="wallet.withdraw_all_button"
                >
                  All
                </button>
              </div>
            </div>

            {/* UPI ID */}
            <div>
              <label
                htmlFor="withdraw-upi"
                className="text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1.5 block"
              >
                Your UPI ID
              </label>
              <div className="relative">
                <Landmark className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                <Input
                  id="withdraw-upi"
                  type="text"
                  placeholder="yourname@upi"
                  value={upiId}
                  onChange={(e) => {
                    setUpiId(e.target.value);
                    setUpiError("");
                  }}
                  onBlur={() => setUpiError(validateUpi(upiId))}
                  className="pl-9 bg-muted/30 border-border/50 focus:border-secondary/60"
                  data-ocid="wallet.withdraw_upi_input"
                />
              </div>
              {upiError && (
                <p
                  className="text-xs text-destructive mt-1"
                  data-ocid="wallet.withdraw_upi.field_error"
                >
                  {upiError}
                </p>
              )}
            </div>

            {/* Warning note */}
            <div className="flex items-start gap-2 p-3 bg-primary/5 border border-primary/20 rounded-xl">
              <Shield className="w-4 h-4 text-primary shrink-0 mt-0.5" />
              <p className="text-xs text-muted-foreground leading-relaxed">
                Funds will be sent to your UPI within{" "}
                <span className="text-foreground font-semibold">24 hours</span>.
                Ensure UPI ID is correct — wrong transfers cannot be reversed.
              </p>
            </div>

            <NeonButton
              variant="secondary"
              fullWidth
              size="lg"
              loading={submitting}
              disabled={!isValid}
              onClick={handleSubmit}
              data-ocid="wallet.withdraw.submit_button"
            >
              Confirm Withdrawal
            </NeonButton>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}

// ─── BalanceCard ──────────────────────────────────────────────────────────────

function BalanceCard({
  balance,
  onAddMoney,
  onWithdraw,
}: {
  balance: number;
  onAddMoney: () => void;
  onWithdraw: () => void;
}) {
  const [animated, setAnimated] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setAnimated(true), 100);
    return () => clearTimeout(t);
  }, []);

  return (
    <div
      className="relative overflow-hidden rounded-2xl p-5"
      style={{
        background:
          "linear-gradient(135deg, oklch(0.11 0.03 300 / 0.9) 0%, oklch(0.09 0.025 270 / 0.95) 50%, oklch(0.11 0.03 200 / 0.8) 100%)",
        border: "1px solid oklch(0.58 0.32 300 / 0.4)",
        boxShadow:
          "0 0 40px oklch(0.58 0.32 300 / 0.15), 0 0 80px oklch(0.58 0.28 200 / 0.08), inset 0 1px 0 oklch(0.58 0.32 300 / 0.2)",
      }}
    >
      {/* Glow orbs */}
      <div
        className="absolute -top-8 -right-8 w-40 h-40 rounded-full blur-3xl pointer-events-none"
        style={{ background: "oklch(0.58 0.32 300 / 0.18)" }}
      />
      <div
        className="absolute -bottom-6 -left-6 w-32 h-32 rounded-full blur-2xl pointer-events-none"
        style={{ background: "oklch(0.58 0.28 200 / 0.15)" }}
      />

      <div className="relative z-10">
        <div className="flex items-center justify-between mb-1">
          <p className="text-xs font-semibold text-muted-foreground uppercase tracking-[0.15em]">
            Available Balance
          </p>
          <div className="w-8 h-8 rounded-full bg-primary/20 flex items-center justify-center">
            <Wallet className="w-4 h-4 text-primary" />
          </div>
        </div>

        <p
          className={`font-display font-black text-4xl text-accent transition-all duration-700 ${
            animated ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
          }`}
          data-ocid="wallet.balance_display"
        >
          ₹{formatINR(balance)}
        </p>

        {/* Stats row */}
        <div className="grid grid-cols-3 gap-2 mt-4 mb-4">
          <div className="text-center p-2.5 bg-muted/20 rounded-xl border border-border/20">
            <p className="text-[9px] text-muted-foreground uppercase tracking-wider mb-0.5">
              Total Earned
            </p>
            <p className="text-accent font-mono font-bold text-sm">₹12,450</p>
          </div>
          <div className="text-center p-2.5 bg-muted/20 rounded-xl border border-border/20">
            <p className="text-[9px] text-muted-foreground uppercase tracking-wider mb-0.5">
              Withdrawn
            </p>
            <p className="text-foreground font-mono font-bold text-sm">
              ₹8,200
            </p>
          </div>
          <div className="text-center p-2.5 bg-muted/20 rounded-xl border border-border/20">
            <p className="text-[9px] text-muted-foreground uppercase tracking-wider mb-0.5">
              This Month
            </p>
            <p className="text-accent font-mono font-bold text-sm">₹2,130</p>
          </div>
        </div>

        {/* Action buttons */}
        <div className="flex gap-3">
          <NeonButton
            variant="primary"
            fullWidth
            size="sm"
            icon={<Plus className="w-4 h-4" />}
            onClick={onAddMoney}
            data-ocid="wallet.add_money_button"
          >
            Add Money
          </NeonButton>
          <NeonButton
            variant="outline"
            fullWidth
            size="sm"
            icon={<ArrowUpRight className="w-4 h-4" />}
            onClick={onWithdraw}
            data-ocid="wallet.withdraw_button"
          >
            Withdraw
          </NeonButton>
        </div>
      </div>
    </div>
  );
}

// ─── TransactionHistory ───────────────────────────────────────────────────────

function TransactionHistory() {
  const [filter, setFilter] = useState<FilterTab>("ALL");
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 800);
    return () => clearTimeout(t);
  }, []);

  const filtered =
    filter === "ALL"
      ? MOCK_TRANSACTIONS
      : filter === "WINNINGS"
        ? MOCK_TRANSACTIONS.filter(
            (t) => t.txType === "WINNINGS" || t.txType === "KILL_REWARD",
          )
        : MOCK_TRANSACTIONS.filter((t) => t.txType === filter);

  return (
    <div className="bg-card border border-border/40 rounded-2xl overflow-hidden">
      {/* Header */}
      <div className="flex items-center justify-between px-4 pt-4 pb-3 border-b border-border/20">
        <h2 className="font-display font-bold text-base text-foreground flex items-center gap-2">
          <History className="w-4 h-4 text-primary" />
          Transactions
        </h2>
        <ChevronRight className="w-4 h-4 text-muted-foreground" />
      </div>

      {/* Filter tabs */}
      <div className="flex gap-1 px-3 py-2.5 overflow-x-auto scrollbar-none border-b border-border/20">
        {FILTER_TABS.map((tab) => (
          <button
            key={tab.key}
            type="button"
            onClick={() => setFilter(tab.key)}
            className={`shrink-0 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
              filter === tab.key
                ? "bg-primary text-primary-foreground shadow-lg"
                : "text-muted-foreground hover:text-foreground hover:bg-muted/50"
            }`}
            data-ocid={`wallet.tx_filter.${tab.key.toLowerCase()}`}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* List */}
      <div className="px-4">
        {loading ? (
          <div className="py-3" data-ocid="wallet.transactions.loading_state">
            <ShimmerList count={4} className="space-y-0" />
          </div>
        ) : filtered.length === 0 ? (
          <div
            className="flex flex-col items-center py-10 gap-3"
            data-ocid="wallet.transactions.empty_state"
          >
            <div className="w-14 h-14 rounded-full bg-muted/30 flex items-center justify-center">
              <XCircle className="w-7 h-7 text-muted-foreground" />
            </div>
            <div className="text-center">
              <p className="text-sm font-semibold text-foreground">
                No transactions
              </p>
              <p className="text-xs text-muted-foreground mt-0.5">
                No{" "}
                {filter !== "ALL" ? filter.toLowerCase().replace("_", " ") : ""}{" "}
                records found
              </p>
            </div>
          </div>
        ) : (
          <div data-ocid="wallet.transactions.list">
            {filtered.map((tx, i) => (
              <TxRow key={tx.id} tx={tx} index={i} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── Main page ────────────────────────────────────────────────────────────────

export default function WalletPage() {
  const { walletBalance, isAuthenticated, isLoading, login } = useAuth();
  const [addMoneyOpen, setAddMoneyOpen] = useState(false);
  const [withdrawOpen, setWithdrawOpen] = useState(false);
  const [localBalance, setLocalBalance] = useState(walletBalance);

  useEffect(() => {
    setLocalBalance(walletBalance);
  }, [walletBalance]);

  function handleAddSuccess(amt: number) {
    // Optimistic update — will reconcile with backend on approval
    setLocalBalance((b) => b + amt);
  }

  if (isLoading) {
    return (
      <Layout>
        <div className="py-4">
          <ShimmerList count={5} />
        </div>
      </Layout>
    );
  }

  if (!isAuthenticated) {
    return (
      <Layout>
        <div className="flex flex-col items-center justify-center py-20 text-center gap-4">
          <div
            className="w-20 h-20 rounded-full flex items-center justify-center"
            style={{
              background: "oklch(0.58 0.32 300 / 0.1)",
              border: "1px solid oklch(0.58 0.32 300 / 0.3)",
              boxShadow: "0 0 24px oklch(0.58 0.32 300 / 0.15)",
            }}
          >
            <Wallet className="w-9 h-9 text-primary" />
          </div>
          <div>
            <h2 className="font-display font-black text-2xl text-foreground">
              My Wallet
            </h2>
            <p className="text-muted-foreground text-sm mt-1">
              Login to manage your balance and transactions
            </p>
          </div>
          <NeonButton
            variant="primary"
            size="lg"
            onClick={login}
            data-ocid="wallet.login_button"
          >
            Login to Continue
          </NeonButton>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="py-4 space-y-4" data-ocid="wallet.page">
        {/* Page title */}
        <h1 className="font-display font-black text-xl uppercase tracking-wider text-foreground flex items-center gap-2">
          <Wallet className="w-5 h-5 text-primary" />
          My Wallet
        </h1>

        {/* Balance card */}
        <BalanceCard
          balance={localBalance}
          onAddMoney={() => setAddMoneyOpen(true)}
          onWithdraw={() => setWithdrawOpen(true)}
        />

        {/* Quick add chips */}
        <div>
          <p className="text-xs font-display font-semibold text-muted-foreground uppercase tracking-wider mb-2">
            Quick Add
          </p>
          <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-none">
            {PRESET_AMOUNTS.map((amt) => (
              <button
                key={amt}
                type="button"
                onClick={() => setAddMoneyOpen(true)}
                className="shrink-0 px-4 py-2 bg-muted/40 border border-border/30 rounded-xl text-sm font-mono font-semibold text-foreground hover:border-primary/50 hover:bg-primary/10 transition-all"
                data-ocid={`wallet.quick_add.${amt}`}
              >
                +₹{amt}
              </button>
            ))}
          </div>
        </div>

        {/* Transaction history */}
        <TransactionHistory />
      </div>

      {/* Sheets */}
      <AddMoneySheet
        open={addMoneyOpen}
        onClose={() => setAddMoneyOpen(false)}
        onSuccess={handleAddSuccess}
      />
      <WithdrawSheet
        open={withdrawOpen}
        onClose={() => setWithdrawOpen(false)}
        balance={localBalance}
      />
    </Layout>
  );
}
