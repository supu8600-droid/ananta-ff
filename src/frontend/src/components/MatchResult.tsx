import { Modal } from "@/components/ui/Modal";
import { NeonButton } from "@/components/ui/NeonButton";
import { toast } from "@/components/ui/Toast";
import type { Tournament } from "@/types";
import {
  AlertTriangle,
  Calculator,
  ChevronDown,
  Trophy,
  Upload,
} from "lucide-react";
import { useCallback, useRef, useState } from "react";

interface MatchResultProps {
  tournament: Tournament;
  seatNumber: number;
  onClose: () => void;
}

const PLACEMENT_OPTIONS = Array.from({ length: 100 }, (_, i) => i + 1);

export function MatchResult({
  tournament,
  seatNumber,
  onClose,
}: MatchResultProps) {
  const [kills, setKills] = useState<number>(0);
  const [placement, setPlacement] = useState<number>(1);
  const [screenshot, setScreenshot] = useState<File | null>(null);
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploading, setUploading] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const calculateWinnings = useCallback(() => {
    let winnings = tournament.perKillReward * kills;
    // Prize distribution based on placement
    if (placement === 1) winnings += tournament.prizePool * 0.3;
    else if (placement === 2) winnings += tournament.prizePool * 0.15;
    else if (placement === 3) winnings += tournament.prizePool * 0.08;
    else if (placement <= 5) winnings += tournament.prizePool * 0.04;
    else if (placement <= 10) winnings += tournament.prizePool * 0.02;
    return Math.round(winnings);
  }, [kills, placement, tournament]);

  const totalWinnings = calculateWinnings();
  const profit = totalWinnings - tournament.entryFee;

  const handleFileSelect = (file: File) => {
    setScreenshot(file);
    setUploading(true);
    setUploadProgress(0);
    const interval = setInterval(() => {
      setUploadProgress((prev) => {
        if (prev >= 100) {
          clearInterval(interval);
          setUploading(false);
          return 100;
        }
        return prev + 10;
      });
    }, 120);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    const file = e.dataTransfer.files?.[0];
    if (file?.type.startsWith("image/")) handleFileSelect(file);
  };

  const handleSubmit = () => {
    if (!screenshot) {
      toast.error("Please upload your match screenshot", "Screenshot Required");
      return;
    }
    setLoading(true);
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 2000);
  };

  if (submitted) {
    return (
      <Modal open onClose={onClose} size="md">
        <div
          className="text-center space-y-4 py-2"
          data-ocid="match_result.success.dialog"
        >
          <div className="w-16 h-16 rounded-full bg-accent/20 border-2 border-accent/50 flex items-center justify-center mx-auto">
            <Trophy className="w-8 h-8 text-accent" />
          </div>
          <div>
            <p className="font-display font-black text-xl text-accent tracking-wider">
              RESULT SUBMITTED
            </p>
            <p className="text-sm text-muted-foreground mt-1">
              Under review by admin
            </p>
          </div>
          <div className="bg-muted/40 rounded-xl border border-border/30 divide-y divide-border/30">
            <div className="flex justify-between items-center px-4 py-3">
              <span className="text-xs text-muted-foreground">Kills</span>
              <span className="font-mono font-bold text-foreground">
                {kills}
              </span>
            </div>
            <div className="flex justify-between items-center px-4 py-3">
              <span className="text-xs text-muted-foreground">Placement</span>
              <span className="font-mono font-bold text-foreground">
                #{placement}
              </span>
            </div>
            <div className="flex justify-between items-center px-4 py-3">
              <span className="text-xs text-muted-foreground">
                Estimated Winnings
              </span>
              <span
                className={`font-mono font-bold text-sm ${profit >= 0 ? "text-accent" : "text-destructive"}`}
              >
                {profit >= 0 ? "+" : ""}₹{totalWinnings}
              </span>
            </div>
          </div>
          <p className="text-xs text-muted-foreground">
            Winnings will be credited to your wallet within{" "}
            <span className="text-secondary font-semibold">24 hours</span>
          </p>
          <NeonButton
            variant="primary"
            fullWidth
            onClick={onClose}
            data-ocid="match_result.success.close_button"
          >
            Back to Tournaments
          </NeonButton>
        </div>
      </Modal>
    );
  }

  return (
    <Modal open onClose={onClose} title="Submit Match Result" size="md">
      <div className="space-y-4" data-ocid="match_result.dialog">
        {/* Tournament info */}
        <div className="flex items-start gap-3 p-3 bg-muted/30 rounded-xl border border-border/30 text-sm">
          <Trophy className="w-4 h-4 text-primary shrink-0 mt-0.5" />
          <div className="flex-1 min-w-0">
            <p className="font-bold text-foreground truncate">
              {tournament.title}
            </p>
            <p className="text-xs text-muted-foreground mt-0.5">
              Seat #{seatNumber} • {tournament.gameMode}
            </p>
          </div>
        </div>

        {/* Screenshot Upload */}
        <div>
          <label
            htmlFor="match-screenshot"
            className="block text-xs text-muted-foreground font-semibold mb-2 uppercase tracking-wider"
          >
            Match Screenshot <span className="text-destructive">*</span>
          </label>
          <button
            type="button"
            className={`w-full relative rounded-xl border-2 border-dashed transition-all cursor-pointer text-left ${
              screenshot
                ? "border-accent/60 bg-accent/5"
                : "border-border/40 bg-muted/20 hover:border-secondary/50 hover:bg-muted/30"
            }`}
            onClick={() => fileRef.current?.click()}
            onDrop={handleDrop}
            onDragOver={(e) => e.preventDefault()}
            data-ocid="match_result.screenshot_dropzone"
            aria-label="Upload match screenshot"
          >
            <input
              id="match-screenshot"
              ref={fileRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) handleFileSelect(file);
              }}
              data-ocid="match_result.screenshot_upload"
            />
            {screenshot ? (
              <div className="p-3 flex items-center gap-3">
                <div className="w-10 h-10 rounded-lg bg-accent/20 border border-accent/40 flex items-center justify-center shrink-0">
                  <Upload className="w-5 h-5 text-accent" />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-semibold text-foreground truncate">
                    {screenshot.name}
                  </p>
                  {uploading ? (
                    <div className="mt-1.5">
                      <div className="h-1 bg-muted rounded-full overflow-hidden">
                        <div
                          className="h-full bg-accent rounded-full transition-all duration-150"
                          style={{ width: `${uploadProgress}%` }}
                          data-ocid="match_result.upload_progress"
                        />
                      </div>
                      <p className="text-[10px] text-muted-foreground mt-0.5">
                        {uploadProgress}% uploaded
                      </p>
                    </div>
                  ) : (
                    <p className="text-[10px] text-accent mt-0.5">
                      ✓ Upload complete
                    </p>
                  )}
                </div>
              </div>
            ) : (
              <div className="py-6 flex flex-col items-center gap-2 text-muted-foreground">
                <Upload className="w-8 h-8" />
                <p className="text-sm font-semibold">
                  Tap to upload screenshot
                </p>
                <p className="text-xs">JPG, PNG — max 10MB</p>
              </div>
            )}
          </button>
        </div>

        {/* Stats inputs */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label
              htmlFor="kills"
              className="block text-xs text-muted-foreground font-semibold mb-1.5 uppercase tracking-wider"
            >
              Kills (0–99)
            </label>
            <input
              id="kills"
              type="number"
              min={0}
              max={99}
              value={kills}
              onChange={(e) =>
                setKills(Math.max(0, Math.min(99, Number(e.target.value))))
              }
              className="w-full px-3 py-2.5 bg-muted/40 border border-border/40 rounded-xl text-sm text-foreground font-mono font-bold focus:outline-none focus:ring-1 focus:ring-primary/40 focus:border-primary/50 transition-all text-center"
              data-ocid="match_result.kills_input"
            />
          </div>

          <div>
            <label
              htmlFor="placement"
              className="block text-xs text-muted-foreground font-semibold mb-1.5 uppercase tracking-wider"
            >
              Placement
            </label>
            <div className="relative">
              <select
                id="placement"
                value={placement}
                onChange={(e) => setPlacement(Number(e.target.value))}
                className="w-full appearance-none px-3 py-2.5 bg-muted/40 border border-border/40 rounded-xl text-sm text-foreground font-mono font-bold focus:outline-none focus:ring-1 focus:ring-primary/40 focus:border-primary/50 transition-all pr-8"
                data-ocid="match_result.placement_select"
              >
                {PLACEMENT_OPTIONS.map((p) => (
                  <option key={p} value={p} className="bg-card">
                    #{p} Place
                  </option>
                ))}
              </select>
              <ChevronDown className="absolute right-2.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground pointer-events-none" />
            </div>
          </div>
        </div>

        {/* Auto-calculated winnings */}
        <div
          className="rounded-xl p-3 space-y-2"
          style={{
            background:
              "linear-gradient(135deg, oklch(var(--accent)/0.08), oklch(var(--primary)/0.05))",
            border: "1px solid oklch(var(--accent)/0.25)",
          }}
        >
          <div className="flex items-center gap-2 mb-2">
            <Calculator className="w-4 h-4 text-accent" />
            <p className="text-xs font-semibold text-accent uppercase tracking-wider">
              Auto-Calculated
            </p>
          </div>
          <div className="space-y-1.5 text-xs">
            <div className="flex justify-between">
              <span className="text-muted-foreground">
                Kill Rewards ({kills} × ₹{tournament.perKillReward})
              </span>
              <span className="font-mono text-foreground">
                ₹{kills * tournament.perKillReward}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">
                Placement Bonus (#{placement})
              </span>
              <span className="font-mono text-foreground">
                ₹{Math.round(totalWinnings - kills * tournament.perKillReward)}
              </span>
            </div>
            <div className="border-t border-border/30 pt-1.5 flex justify-between">
              <span className="font-semibold text-foreground">
                Estimated Winnings
              </span>
              <span className="font-mono font-bold text-accent text-sm">
                ₹{totalWinnings}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-muted-foreground">Entry Fee</span>
              <span className="font-mono text-destructive">
                -₹{tournament.entryFee}
              </span>
            </div>
            <div className="flex justify-between border-t border-border/30 pt-1.5">
              <span className="font-semibold text-foreground">Net Profit</span>
              <span
                className={`font-mono font-bold text-sm ${profit >= 0 ? "text-accent" : "text-destructive"}`}
              >
                {profit >= 0 ? "+" : ""}₹{profit}
              </span>
            </div>
          </div>
        </div>

        {/* Anti-cheat notice */}
        <div className="flex items-start gap-2 p-3 bg-destructive/10 rounded-xl border border-destructive/20">
          <AlertTriangle className="w-4 h-4 text-destructive shrink-0 mt-0.5" />
          <p className="text-xs text-muted-foreground leading-relaxed">
            <span className="text-destructive font-semibold">
              Anti-Cheat Notice:
            </span>{" "}
            Fake results will be auto-flagged and your account may be banned.
            Screenshot must match reported stats.
          </p>
        </div>

        <div className="flex gap-3">
          <NeonButton
            variant="ghost"
            fullWidth
            onClick={onClose}
            disabled={loading}
            data-ocid="match_result.cancel_button"
          >
            Cancel
          </NeonButton>
          <NeonButton
            variant="primary"
            fullWidth
            loading={loading}
            onClick={handleSubmit}
            data-ocid="match_result.submit_button"
          >
            Submit Result
          </NeonButton>
        </div>
      </div>
    </Modal>
  );
}
