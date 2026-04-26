import { Modal } from "@/components/ui/Modal";
import { NeonButton } from "@/components/ui/NeonButton";
import { toast } from "@/components/ui/Toast";
import type { Tournament } from "@/types";
import { Check, Clock, Copy, Eye, EyeOff, Lock, Shield } from "lucide-react";
import { useEffect, useState } from "react";

interface RoomDetailsProps {
  tournament: Tournament;
  onClose: () => void;
}

const MOCK_ROOM_ID = "FF-8847-2291";
const MOCK_ROOM_PASSWORD = "ALPHA99";
const REVEAL_THRESHOLD_MS = 10 * 60 * 1000; // 10 minutes

function CopyField({
  label,
  value,
  isHidden,
  ocid,
}: {
  label: string;
  value: string;
  isHidden?: boolean;
  ocid: string;
}) {
  const [copied, setCopied] = useState(false);
  const [visible, setVisible] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(value);
    setCopied(true);
    toast.success(`${label} copied!`);
    setTimeout(() => setCopied(false), 2000);
  };

  const displayValue = isHidden && !visible ? "•".repeat(value.length) : value;

  return (
    <div className="rounded-xl border border-border/40 overflow-hidden">
      <div className="px-3 py-1.5 bg-muted/30 border-b border-border/30">
        <p className="text-[10px] text-muted-foreground uppercase tracking-wider font-semibold">
          {label}
        </p>
      </div>
      <div className="flex items-center gap-2 px-3 py-2.5">
        <span
          className="flex-1 font-mono font-bold text-base tracking-widest"
          style={{
            color: "oklch(var(--secondary))",
            textShadow: "0 0 12px oklch(var(--secondary) / 0.5)",
          }}
        >
          {displayValue}
        </span>
        <div className="flex items-center gap-1.5">
          {isHidden && (
            <button
              type="button"
              onClick={() => setVisible((v) => !v)}
              className="w-8 h-8 rounded-lg bg-muted/40 border border-border/30 flex items-center justify-center text-muted-foreground hover:text-foreground transition-colors"
              aria-label={visible ? "Hide value" : "Show value"}
              data-ocid={`room_details.${ocid}_toggle`}
            >
              {visible ? (
                <EyeOff className="w-3.5 h-3.5" />
              ) : (
                <Eye className="w-3.5 h-3.5" />
              )}
            </button>
          )}
          <button
            type="button"
            onClick={handleCopy}
            className="w-8 h-8 rounded-lg bg-secondary/20 border border-secondary/30 flex items-center justify-center text-secondary hover:bg-secondary/30 transition-colors"
            aria-label={`Copy ${label}`}
            data-ocid={`room_details.${ocid}_copy_button`}
          >
            {copied ? (
              <Check className="w-3.5 h-3.5 text-accent" />
            ) : (
              <Copy className="w-3.5 h-3.5" />
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

export function RoomDetails({ tournament, onClose }: RoomDetailsProps) {
  const timeUntilMatch = tournament.matchStartTime.getTime() - Date.now();
  const isRevealed = timeUntilMatch <= REVEAL_THRESHOLD_MS;
  const [secondsLeft, setSecondsLeft] = useState(
    Math.max(0, Math.ceil((timeUntilMatch - REVEAL_THRESHOLD_MS) / 1000)),
  );

  useEffect(() => {
    if (isRevealed) return;
    const interval = setInterval(() => {
      const remaining = Math.max(
        0,
        Math.ceil(
          (tournament.matchStartTime.getTime() -
            REVEAL_THRESHOLD_MS -
            Date.now()) /
            1000,
        ),
      );
      setSecondsLeft(remaining);
      if (remaining === 0) clearInterval(interval);
    }, 1000);
    return () => clearInterval(interval);
  }, [isRevealed, tournament.matchStartTime]);

  const formatTime = (secs: number) => {
    const h = Math.floor(secs / 3600);
    const m = Math.floor((secs % 3600) / 60);
    const s = secs % 60;
    return h > 0 ? `${h}h ${m}m ${s}s` : `${m}m ${s}s`;
  };

  return (
    <Modal open onClose={onClose} title="Room Details" size="md">
      <div className="space-y-4" data-ocid="room_details.dialog">
        {/* Tournament info */}
        <div className="flex items-start gap-3 p-3 bg-muted/30 rounded-xl border border-border/30">
          <Shield className="w-5 h-5 text-primary shrink-0 mt-0.5" />
          <div>
            <p className="font-display font-bold text-sm text-foreground">
              {tournament.title}
            </p>
            <p className="text-xs text-muted-foreground mt-0.5">
              {tournament.gameMode} • {tournament.map} • {tournament.roomType}
            </p>
          </div>
        </div>

        {isRevealed ? (
          <>
            {/* Neon reveal animation container */}
            <div
              className="space-y-3 p-3 rounded-xl"
              style={{
                background:
                  "linear-gradient(135deg, oklch(var(--secondary)/0.05), oklch(var(--primary)/0.05))",
                border: "1px solid oklch(var(--secondary)/0.3)",
                boxShadow:
                  "0 0 20px oklch(var(--secondary)/0.1), inset 0 0 20px oklch(var(--primary)/0.05)",
              }}
            >
              <div className="flex items-center gap-2 mb-3">
                <div className="w-2 h-2 rounded-full bg-accent animate-ping" />
                <p className="text-xs font-semibold text-accent uppercase tracking-wider">
                  Room Revealed
                </p>
              </div>
              <CopyField label="Room ID" value={MOCK_ROOM_ID} ocid="room_id" />
              <CopyField
                label="Password"
                value={MOCK_ROOM_PASSWORD}
                isHidden
                ocid="password"
              />
            </div>

            <div className="flex items-start gap-2 p-3 bg-primary/10 rounded-xl border border-primary/20">
              <Lock className="w-4 h-4 text-primary mt-0.5 shrink-0" />
              <div className="text-xs text-muted-foreground leading-relaxed">
                <span className="text-primary font-semibold">
                  Keep room details private.
                </span>{" "}
                Do not share Room ID/Password publicly. Match starts at{" "}
                <span className="text-foreground font-mono">
                  {tournament.matchStartTime.toLocaleTimeString([], {
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </span>
              </div>
            </div>
          </>
        ) : (
          <div className="text-center py-8 space-y-4">
            <div className="w-16 h-16 rounded-full bg-muted/40 border-2 border-border/40 flex items-center justify-center mx-auto">
              <Lock className="w-8 h-8 text-muted-foreground" />
            </div>
            <div>
              <p className="font-display font-bold text-foreground">
                Room Details Locked
              </p>
              <p className="text-sm text-muted-foreground mt-1">
                Will be revealed 10 minutes before match
              </p>
            </div>
            <div
              className="flex items-center justify-center gap-2 px-5 py-3 rounded-xl mx-auto w-fit"
              style={{
                background: "oklch(var(--secondary)/0.1)",
                border: "1px solid oklch(var(--secondary)/0.3)",
              }}
            >
              <Clock className="w-4 h-4 text-secondary" />
              <span
                className="font-mono font-bold text-secondary text-lg"
                data-ocid="room_details.countdown"
              >
                {formatTime(secondsLeft)}
              </span>
            </div>
            <p className="text-xs text-muted-foreground">until reveal</p>
          </div>
        )}

        <NeonButton
          variant="ghost"
          fullWidth
          onClick={onClose}
          data-ocid="room_details.close_button"
        >
          Close
        </NeonButton>
      </div>
    </Modal>
  );
}
