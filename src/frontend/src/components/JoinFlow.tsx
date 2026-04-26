import { Modal } from "@/components/ui/Modal";
import { NeonButton } from "@/components/ui/NeonButton";
import { toast } from "@/components/ui/Toast";
import type { Tournament } from "@/types";
import {
  AlertTriangle,
  CheckCircle2,
  ChevronRight,
  Trophy,
  Wallet,
} from "lucide-react";
import { useCallback, useState } from "react";

type Step =
  | "PRE_JOIN"
  | "CONFIRM"
  | "SEAT_SELECT"
  | "PLAYER_DETAILS"
  | "SUCCESS";

interface JoinFlowProps {
  tournament: Tournament;
  walletBalance: number;
  onClose: () => void;
  onSuccess: () => void;
}

const STEP_KEYS = ["pre-join", "confirm", "seat", "details", "success"];
const CONFETTI_ANGLES = [0, 1, 2, 3, 4, 5, 6, 7];
function StepIndicator({ current, total }: { current: number; total: number }) {
  return (
    <div className="flex items-center gap-1.5 justify-center mb-4">
      {STEP_KEYS.slice(0, total).map((key, i) => (
        <div
          key={key}
          className={`h-1 rounded-full transition-all duration-300 ${
            i < current
              ? "bg-accent w-6"
              : i === current
                ? "bg-primary w-8"
                : "bg-muted w-3"
          }`}
        />
      ))}
    </div>
  );
}

// Step 1 — Pre-join validation
function PreJoinStep({
  tournament,
  walletBalance,
  onConfirm,
  onCancel,
}: {
  tournament: Tournament;
  walletBalance: number;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  const canAfford = walletBalance >= tournament.entryFee;
  const remaining = walletBalance - tournament.entryFee;

  return (
    <div className="space-y-4">
      <StepIndicator current={0} total={5} />

      <div className="flex items-center gap-3 p-3 bg-muted/40 rounded-xl border border-border/30">
        <Wallet className="w-5 h-5 text-secondary shrink-0" />
        <div className="flex-1">
          <p className="text-xs text-muted-foreground">Wallet Balance</p>
          <p className="text-base font-mono font-bold text-foreground">
            ₹{walletBalance.toLocaleString()}
          </p>
        </div>
      </div>

      <div className="flex items-center gap-3 p-3 bg-primary/10 rounded-xl border border-primary/30">
        <Trophy className="w-5 h-5 text-primary shrink-0" />
        <div className="flex-1">
          <p className="text-xs text-muted-foreground">Entry Fee</p>
          <p className="text-base font-mono font-bold text-primary">
            ₹{tournament.entryFee}
          </p>
        </div>
      </div>

      {canAfford ? (
        <div className="flex items-start gap-2.5 p-3 bg-accent/10 rounded-xl border border-accent/30">
          <CheckCircle2 className="w-4 h-4 text-accent mt-0.5 shrink-0" />
          <div>
            <p className="text-sm font-semibold text-accent">
              Sufficient Balance
            </p>
            <p className="text-xs text-muted-foreground mt-0.5">
              After joining:{" "}
              <span className="text-foreground font-mono">
                ₹{remaining.toLocaleString()}
              </span>{" "}
              remaining
            </p>
          </div>
        </div>
      ) : (
        <div className="flex items-start gap-2.5 p-3 bg-destructive/10 rounded-xl border border-destructive/30">
          <AlertTriangle className="w-4 h-4 text-destructive mt-0.5 shrink-0" />
          <div>
            <p className="text-sm font-semibold text-destructive">
              Insufficient Balance
            </p>
            <p className="text-xs text-muted-foreground mt-0.5">
              You need{" "}
              <span className="text-destructive font-mono">
                ₹{(tournament.entryFee - walletBalance).toLocaleString()}
              </span>{" "}
              more. Add funds to your wallet.
            </p>
          </div>
        </div>
      )}

      <div className="flex gap-3">
        <NeonButton
          variant="ghost"
          fullWidth
          onClick={onCancel}
          data-ocid="join_flow.prejoin.cancel_button"
        >
          Cancel
        </NeonButton>
        <NeonButton
          variant="primary"
          fullWidth
          disabled={!canAfford}
          onClick={onConfirm}
          data-ocid="join_flow.prejoin.confirm_button"
        >
          Continue <ChevronRight className="w-4 h-4" />
        </NeonButton>
      </div>
    </div>
  );
}

// Step 2 — Confirm
function ConfirmStep({
  tournament,
  onConfirm,
  onBack,
  loading,
}: {
  tournament: Tournament;
  onConfirm: () => void;
  onBack: () => void;
  loading: boolean;
}) {
  return (
    <div className="space-y-4">
      <StepIndicator current={1} total={5} />

      <div className="rounded-xl border border-border/40 overflow-hidden">
        <div className="bg-primary/10 px-4 py-3 border-b border-border/30">
          <p className="font-display font-black text-sm tracking-wider text-foreground">
            {tournament.title}
          </p>
          <p className="text-xs text-muted-foreground mt-0.5">
            {tournament.gameMode} • {tournament.map} • {tournament.roomType}
          </p>
        </div>
        <div className="divide-y divide-border/30">
          {[
            {
              label: "Entry Fee",
              value: `₹${tournament.entryFee}`,
              color: "text-destructive",
            },
            {
              label: "Prize Pool",
              value: `₹${tournament.prizePool.toLocaleString()}`,
              color: "text-accent",
            },
            {
              label: "Per Kill Reward",
              value: `₹${tournament.perKillReward}`,
              color: "text-accent",
            },
            {
              label: "Total Slots",
              value: `${tournament.totalSlots}`,
              color: "text-foreground",
            },
          ].map(({ label, value, color }) => (
            <div
              key={label}
              className="flex items-center justify-between px-4 py-2.5"
            >
              <p className="text-xs text-muted-foreground">{label}</p>
              <p className={`text-sm font-mono font-bold ${color}`}>{value}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-start gap-2.5 p-3 bg-destructive/10 rounded-xl border border-destructive/30">
        <AlertTriangle className="w-4 h-4 text-destructive mt-0.5 shrink-0" />
        <p className="text-xs text-muted-foreground leading-relaxed">
          <span className="text-destructive font-semibold">
            No refund after match starts.
          </span>{" "}
          Entry fee will be deducted from your wallet immediately upon
          confirmation.
        </p>
      </div>

      <div className="flex gap-3">
        <NeonButton
          variant="ghost"
          fullWidth
          onClick={onBack}
          disabled={loading}
          data-ocid="join_flow.confirm.cancel_button"
        >
          Back
        </NeonButton>
        <NeonButton
          variant="primary"
          fullWidth
          loading={loading}
          onClick={onConfirm}
          className="shadow-[0_0_20px_oklch(var(--primary)/0.4)]"
          data-ocid="join_flow.confirm.confirm_button"
        >
          Confirm Join
        </NeonButton>
      </div>
    </div>
  );
}

// Step 3 — Seat Selection (passed up)
// Step 4 — Player Details (passed up)
// Step 5 — Success (passed up)

export function JoinFlow({
  tournament,
  walletBalance,
  onClose,
  onSuccess,
}: JoinFlowProps) {
  const [step, setStep] = useState<Step>("PRE_JOIN");
  const [selectedSeat, setSelectedSeat] = useState<number | null>(null);
  const [gameUID, setGameUID] = useState("");
  const [inGameName, setInGameName] = useState("");
  const [uidError, setUidError] = useState("");
  const [nameError, setNameError] = useState("");
  const [confirmLoading, setConfirmLoading] = useState(false);
  const [submitLoading, setSubmitLoading] = useState(false);

  const BOOKED_SEATS = [
    3, 7, 12, 15, 18, 22, 27, 31, 35, 40, 44, 48, 53, 57, 61, 66, 70, 75, 79,
    83, 88, 92, 95, 98,
  ];

  const handleConfirm = useCallback(() => {
    setConfirmLoading(true);
    setTimeout(() => {
      setConfirmLoading(false);
      setStep("SEAT_SELECT");
    }, 1200);
  }, []);

  const handleSubmitDetails = useCallback(() => {
    let valid = true;
    if (!gameUID.trim() || gameUID.trim().length < 6) {
      setUidError("Enter a valid Game UID (min 6 characters)");
      valid = false;
    } else {
      setUidError("");
    }
    if (!inGameName.trim() || inGameName.trim().length < 2) {
      setNameError("Enter your in-game name (min 2 characters)");
      valid = false;
    } else {
      setNameError("");
    }
    if (!valid) return;

    setSubmitLoading(true);
    setTimeout(() => {
      setSubmitLoading(false);
      setStep("SUCCESS");
    }, 1500);
  }, [gameUID, inGameName]);

  const stepTitles: Record<Step, string> = {
    PRE_JOIN: "Wallet Check",
    CONFIRM: "Confirm Entry",
    SEAT_SELECT: "Pick Your Seat",
    PLAYER_DETAILS: "Player Details",
    SUCCESS: "",
  };

  if (step === "SUCCESS") {
    return (
      <Modal
        open
        onClose={onSuccess}
        size="md"
        data-ocid="join_flow.success.dialog"
      >
        <div className="text-center space-y-4 py-2">
          <div className="relative w-20 h-20 mx-auto">
            <div className="w-20 h-20 rounded-full bg-accent/20 border-2 border-accent/50 flex items-center justify-center">
              <CheckCircle2 className="w-10 h-10 text-accent" />
            </div>
            {CONFETTI_ANGLES.map((i) => (
              <div
                key={`confetti-${i}`}
                className="absolute w-1.5 h-1.5 rounded-full bg-accent animate-ping"
                style={{
                  top: `${50 + 45 * Math.sin((i * Math.PI * 2) / 8)}%`,
                  left: `${50 + 45 * Math.cos((i * Math.PI * 2) / 8)}%`,
                  animationDelay: `${i * 0.15}s`,
                  transform: "translate(-50%, -50%)",
                }}
              />
            ))}
          </div>

          <div>
            <p className="font-display font-black text-xl text-accent tracking-wider">
              YOU'RE IN!
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              {tournament.title}
            </p>
          </div>

          <div className="bg-muted/40 rounded-xl border border-border/30 divide-y divide-border/30">
            <div className="flex justify-between items-center px-4 py-3">
              <span className="text-xs text-muted-foreground">Seat Number</span>
              <span className="font-mono font-black text-primary text-lg">
                #{selectedSeat}
              </span>
            </div>
            <div className="flex justify-between items-center px-4 py-3">
              <span className="text-xs text-muted-foreground">
                Entry Fee Deducted
              </span>
              <span className="font-mono font-bold text-destructive text-sm">
                -₹{tournament.entryFee}
              </span>
            </div>
            <div className="flex justify-between items-center px-4 py-3">
              <span className="text-xs text-muted-foreground">New Balance</span>
              <span className="font-mono font-bold text-accent text-sm">
                ₹{(walletBalance - tournament.entryFee).toLocaleString()}
              </span>
            </div>
          </div>

          <p className="text-xs text-muted-foreground">
            Room ID & Password will be revealed{" "}
            <span className="text-secondary font-semibold">
              10 minutes before match
            </span>
          </p>

          <NeonButton
            variant="primary"
            fullWidth
            onClick={() => {
              onSuccess();
              toast.success(
                "Joined successfully! Good luck!",
                "Tournament Joined",
              );
            }}
            data-ocid="join_flow.success.close_button"
          >
            View My Matches
          </NeonButton>
        </div>
      </Modal>
    );
  }

  return (
    <Modal open onClose={onClose} title={stepTitles[step]} size="md">
      {step === "PRE_JOIN" && (
        <PreJoinStep
          tournament={tournament}
          walletBalance={walletBalance}
          onConfirm={() => setStep("CONFIRM")}
          onCancel={onClose}
        />
      )}

      {step === "CONFIRM" && (
        <ConfirmStep
          tournament={tournament}
          onConfirm={handleConfirm}
          onBack={() => setStep("PRE_JOIN")}
          loading={confirmLoading}
        />
      )}

      {step === "SEAT_SELECT" && (
        <div className="space-y-4">
          <StepIndicator current={2} total={5} />
          <div className="flex items-center justify-between text-xs text-muted-foreground mb-2">
            <div className="flex items-center gap-3">
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-sm bg-secondary/50 border border-secondary/70 inline-block" />
                Available
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-sm bg-primary border border-primary/70 inline-block" />
                Selected
              </span>
              <span className="flex items-center gap-1.5">
                <span className="w-3 h-3 rounded-sm bg-muted border border-border/40 inline-block" />
                Booked
              </span>
            </div>
            {selectedSeat && (
              <span className="text-primary font-semibold">
                Seat #{selectedSeat}
              </span>
            )}
          </div>

          <div className="grid grid-cols-10 gap-1 p-3 bg-muted/20 rounded-xl border border-border/30 max-h-56 overflow-y-auto">
            {Array.from({ length: 100 }, (_, i) => i + 1).map((seat) => {
              const isBooked = BOOKED_SEATS.includes(seat);
              const isSelected = selectedSeat === seat;
              return (
                <button
                  key={seat}
                  type="button"
                  disabled={isBooked}
                  onClick={() => setSelectedSeat(seat)}
                  className={`w-full aspect-square rounded-sm text-[9px] font-bold transition-all duration-150 ${
                    isBooked
                      ? "bg-muted border border-border/30 text-muted-foreground/40 cursor-not-allowed"
                      : isSelected
                        ? "bg-primary border border-primary/80 text-primary-foreground shadow-[0_0_8px_oklch(var(--primary)/0.5)]"
                        : "bg-secondary/30 border border-secondary/50 text-secondary hover:bg-secondary/60 hover:border-secondary cursor-pointer"
                  }`}
                  aria-label={`Seat ${seat}${isBooked ? " (booked)" : isSelected ? " (selected)" : ""}`}
                  data-ocid={`join_flow.seat.${seat}`}
                >
                  {seat}
                </button>
              );
            })}
          </div>

          <div className="text-center">
            <p className="text-xs text-muted-foreground">
              {tournament.joinedCount} / {tournament.totalSlots} seats filled
            </p>
          </div>

          <div className="flex gap-3">
            <NeonButton
              variant="ghost"
              fullWidth
              onClick={() => setStep("CONFIRM")}
              data-ocid="join_flow.seat.back_button"
            >
              Back
            </NeonButton>
            <NeonButton
              variant="primary"
              fullWidth
              disabled={!selectedSeat}
              onClick={() => setStep("PLAYER_DETAILS")}
              data-ocid="join_flow.seat.proceed_button"
            >
              Proceed
            </NeonButton>
          </div>
        </div>
      )}

      {step === "PLAYER_DETAILS" && (
        <div className="space-y-4">
          <StepIndicator current={3} total={5} />

          <div className="space-y-3">
            <div>
              <label
                htmlFor="gameUID"
                className="block text-xs text-muted-foreground font-semibold mb-1.5 uppercase tracking-wider"
              >
                Game UID <span className="text-destructive">*</span>
              </label>
              <input
                id="gameUID"
                type="text"
                value={gameUID}
                onChange={(e) => setGameUID(e.target.value)}
                onBlur={() => {
                  if (!gameUID.trim() || gameUID.trim().length < 6)
                    setUidError("Enter a valid Game UID (min 6 characters)");
                  else setUidError("");
                }}
                placeholder="e.g. 1234567890"
                className={`w-full px-3 py-2.5 bg-muted/40 border rounded-xl text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 transition-all ${
                  uidError
                    ? "border-destructive/60 focus:ring-destructive/40"
                    : "border-border/40 focus:ring-primary/40 focus:border-primary/50"
                }`}
                data-ocid="join_flow.details.uid_input"
              />
              {uidError && (
                <p
                  className="text-xs text-destructive mt-1 flex items-center gap-1"
                  data-ocid="join_flow.details.uid_field_error"
                >
                  <AlertTriangle className="w-3 h-3" /> {uidError}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="inGameName"
                className="block text-xs text-muted-foreground font-semibold mb-1.5 uppercase tracking-wider"
              >
                In-Game Name <span className="text-destructive">*</span>
              </label>
              <input
                id="inGameName"
                type="text"
                value={inGameName}
                onChange={(e) => setInGameName(e.target.value)}
                onBlur={() => {
                  if (!inGameName.trim() || inGameName.trim().length < 2)
                    setNameError("Enter your in-game name (min 2 characters)");
                  else setNameError("");
                }}
                placeholder="e.g. SNIPER_KING99"
                className={`w-full px-3 py-2.5 bg-muted/40 border rounded-xl text-sm text-foreground placeholder:text-muted-foreground/50 focus:outline-none focus:ring-1 transition-all ${
                  nameError
                    ? "border-destructive/60 focus:ring-destructive/40"
                    : "border-border/40 focus:ring-primary/40 focus:border-primary/50"
                }`}
                data-ocid="join_flow.details.name_input"
              />
              {nameError && (
                <p
                  className="text-xs text-destructive mt-1 flex items-center gap-1"
                  data-ocid="join_flow.details.name_field_error"
                >
                  <AlertTriangle className="w-3 h-3" /> {nameError}
                </p>
              )}
            </div>
          </div>

          <div className="flex gap-3">
            <NeonButton
              variant="ghost"
              fullWidth
              onClick={() => setStep("SEAT_SELECT")}
              disabled={submitLoading}
              data-ocid="join_flow.details.back_button"
            >
              Back
            </NeonButton>
            <NeonButton
              variant="primary"
              fullWidth
              loading={submitLoading}
              onClick={handleSubmitDetails}
              data-ocid="join_flow.details.submit_button"
            >
              Submit & Join
            </NeonButton>
          </div>
        </div>
      )}
    </Modal>
  );
}
