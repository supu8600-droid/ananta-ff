import { Modal } from "@/components/ui/Modal";
import { NeonButton } from "@/components/ui/NeonButton";
import { Sparkles } from "lucide-react";
import { useEffect, useRef, useState } from "react";

interface Segment {
  label: string;
  color: string;
  glow: string;
  value: number | null;
}

const SEGMENTS: Segment[] = [
  {
    label: "₹5",
    color: "oklch(0.58 0.32 300)",
    glow: "oklch(0.58 0.32 300 / 0.6)",
    value: 5,
  },
  {
    label: "₹10",
    color: "oklch(0.58 0.28 200)",
    glow: "oklch(0.58 0.28 200 / 0.6)",
    value: 10,
  },
  {
    label: "₹25",
    color: "oklch(0.72 0.22 145)",
    glow: "oklch(0.72 0.22 145 / 0.6)",
    value: 25,
  },
  {
    label: "₹50",
    color: "oklch(0.58 0.32 300)",
    glow: "oklch(0.58 0.32 300 / 0.6)",
    value: 50,
  },
  {
    label: "₹100",
    color: "oklch(0.72 0.22 145)",
    glow: "oklch(0.72 0.22 145 / 0.6)",
    value: 100,
  },
  {
    label: "BONUS",
    color: "oklch(0.6 0.28 10)",
    glow: "oklch(0.6 0.28 10 / 0.6)",
    value: null,
  },
  {
    label: "TRY\nAGAIN",
    color: "oklch(0.16 0.02 270)",
    glow: "oklch(0.16 0.02 270 / 0.6)",
    value: 0,
  },
  {
    label: "₹20",
    color: "oklch(0.58 0.28 200)",
    glow: "oklch(0.58 0.28 200 / 0.6)",
    value: 20,
  },
];

const NUM_SEGMENTS = SEGMENTS.length;
const ARC = (2 * Math.PI) / NUM_SEGMENTS;

function drawWheel(canvas: HTMLCanvasElement, rotation: number) {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;
  const W = canvas.width;
  const cx = W / 2;
  const cy = W / 2;
  const r = W / 2 - 4;

  ctx.clearRect(0, 0, W, W);

  // Outer ring glow
  ctx.save();
  ctx.shadowColor = "oklch(0.58 0.32 300 / 0.4)";
  ctx.shadowBlur = 20;
  ctx.beginPath();
  ctx.arc(cx, cy, r + 2, 0, 2 * Math.PI);
  ctx.strokeStyle = "oklch(0.58 0.32 300 / 0.6)";
  ctx.lineWidth = 3;
  ctx.stroke();
  ctx.restore();

  for (let i = 0; i < NUM_SEGMENTS; i++) {
    const startAngle = rotation + i * ARC;
    const endAngle = startAngle + ARC;
    const seg = SEGMENTS[i];

    ctx.save();
    ctx.beginPath();
    ctx.moveTo(cx, cy);
    ctx.arc(cx, cy, r, startAngle, endAngle);
    ctx.closePath();
    ctx.fillStyle = seg.color;
    ctx.globalAlpha = 0.9;
    ctx.fill();

    // Segment border
    ctx.strokeStyle = "oklch(0.07 0.015 270)";
    ctx.lineWidth = 1.5;
    ctx.stroke();
    ctx.restore();

    // Text
    ctx.save();
    const textAngle = startAngle + ARC / 2;
    const textR = r * 0.65;
    const tx = cx + Math.cos(textAngle) * textR;
    const ty = cy + Math.sin(textAngle) * textR;
    ctx.translate(tx, ty);
    ctx.rotate(textAngle + Math.PI / 2);
    ctx.fillStyle = "#fff";
    ctx.font = `bold ${W * 0.055}px sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.shadowColor = "rgba(0,0,0,0.6)";
    ctx.shadowBlur = 4;
    const lines = seg.label.split("\n");
    if (lines.length > 1) {
      lines.forEach((line, li) => ctx.fillText(line, 0, (li - 0.5) * W * 0.06));
    } else {
      ctx.fillText(seg.label, 0, 0);
    }
    ctx.restore();
  }

  // Center cap
  ctx.save();
  ctx.beginPath();
  ctx.arc(cx, cy, r * 0.15, 0, 2 * Math.PI);
  ctx.fillStyle = "oklch(0.07 0.015 270)";
  ctx.fill();
  ctx.strokeStyle = "oklch(0.58 0.32 300 / 0.8)";
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.restore();
}

export default function SpinWheel() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [rotation, setRotation] = useState(0);
  const [spinning, setSpinning] = useState(false);
  const [prizeIndex, setPrizeIndex] = useState<number | null>(null);
  const [showModal, setShowModal] = useState(false);
  const [cooldown, setCooldown] = useState(0);
  const animRef = useRef<number>(0);
  const startTime = useRef<number>(0);
  const startRot = useRef<number>(0);
  const targetRot = useRef<number>(0);
  const duration = 4000;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    drawWheel(canvas, rotation);
  }, [rotation]);

  useEffect(() => {
    if (!cooldown) return;
    const interval = setInterval(
      () => setCooldown((prev) => Math.max(0, prev - 1)),
      1000,
    );
    return () => clearInterval(interval);
  }, [cooldown]);

  const easeOut = (t: number) => 1 - (1 - t) ** 4;

  const spin = () => {
    if (spinning || cooldown > 0) return;
    const winIdx = Math.floor(Math.random() * NUM_SEGMENTS);
    const extraSpins = (3 + Math.floor(Math.random() * 3)) * 2 * Math.PI;
    // Target rotation: pointer at top (−π/2) lands on winIdx center
    const segCenter = winIdx * ARC + ARC / 2;
    const target =
      rotation +
      extraSpins +
      (2 * Math.PI -
        (((rotation % (2 * Math.PI)) + segCenter) % (2 * Math.PI)));
    startRot.current = rotation;
    targetRot.current = target;
    startTime.current = performance.now();
    setSpinning(true);
    setPrizeIndex(null);

    const animate = (now: number) => {
      const elapsed = now - startTime.current;
      const t = Math.min(elapsed / duration, 1);
      const cur =
        startRot.current + (targetRot.current - startRot.current) * easeOut(t);
      setRotation(cur);
      if (t < 1) {
        animRef.current = requestAnimationFrame(animate);
      } else {
        setRotation(targetRot.current);
        setSpinning(false);
        setPrizeIndex(winIdx);
        setShowModal(true);
        setCooldown(3600);
      }
    };
    animRef.current = requestAnimationFrame(animate);
  };

  const prize = prizeIndex !== null ? SEGMENTS[prizeIndex] : null;
  const formatCooldown = (s: number) =>
    `${String(Math.floor(s / 3600)).padStart(2, "0")}:${String(Math.floor((s % 3600) / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`;

  return (
    <div
      className="bg-card border border-border/40 rounded-2xl p-5 space-y-5"
      style={{ boxShadow: "0 0 24px oklch(0.58 0.32 300 / 0.08)" }}
      data-ocid="spin_wheel.card"
    >
      {/* Header */}
      <div className="flex items-center gap-2">
        <div className="w-9 h-9 rounded-xl bg-primary/20 border border-primary/30 flex items-center justify-center">
          <Sparkles className="w-5 h-5 text-primary" />
        </div>
        <div>
          <p className="font-display font-black text-sm text-foreground">
            Spin & Win
          </p>
          <p className="text-[11px] text-muted-foreground">
            Once per hour · Win up to ₹100
          </p>
        </div>
      </div>

      {/* Wheel */}
      <div
        className="flex flex-col items-center gap-4"
        data-ocid="spin_wheel.canvas_target"
      >
        <div className="relative">
          {/* Pointer */}
          <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1 z-10">
            <div
              className="w-0 h-0"
              style={{
                borderLeft: "10px solid transparent",
                borderRight: "10px solid transparent",
                borderTop: "22px solid oklch(0.58 0.32 300)",
                filter: "drop-shadow(0 0 6px oklch(0.58 0.32 300 / 0.8))",
              }}
            />
          </div>
          <canvas
            ref={canvasRef}
            width={260}
            height={260}
            className="rounded-full"
            style={{ filter: spinning ? "brightness(1.05)" : "brightness(1)" }}
          />
        </div>

        {/* Spin button */}
        {cooldown > 0 ? (
          <div className="text-center" data-ocid="spin_wheel.cooldown">
            <p className="text-xs text-muted-foreground mb-1 font-semibold">
              Next spin in
            </p>
            <p className="font-mono font-bold text-lg text-foreground">
              {formatCooldown(cooldown)}
            </p>
          </div>
        ) : (
          <NeonButton
            variant="primary"
            size="lg"
            fullWidth
            disabled={spinning}
            loading={spinning}
            onClick={spin}
            data-ocid="spin_wheel.spin_button"
          >
            <Sparkles className="w-5 h-5" />
            {spinning ? "Spinning..." : "SPIN NOW"}
          </NeonButton>
        )}
      </div>

      {/* Prize reveal modal */}
      <Modal
        open={showModal}
        onClose={() => setShowModal(false)}
        size="sm"
        data-ocid="spin_wheel.dialog"
      >
        <div
          className="text-center space-y-4 py-2"
          data-ocid="spin_wheel.prize_modal"
        >
          <div className="text-5xl">🎉</div>
          {prize?.value === 0 ? (
            <>
              <h2 className="font-display font-black text-xl text-foreground">
                Better Luck Next Time!
              </h2>
              <p className="text-muted-foreground text-sm">
                Keep spinning every hour for a chance to win big.
              </p>
            </>
          ) : prize?.label === "BONUS" ? (
            <>
              <h2 className="font-display font-black text-xl text-foreground">
                Special Bonus!
              </h2>
              <p className="text-muted-foreground text-sm">
                A surprise bonus will be credited to your wallet.
              </p>
              <div className="bg-primary/10 border border-primary/30 rounded-xl p-3">
                <p className="font-display font-black text-2xl text-primary">
                  🎁 Mystery Bonus
                </p>
              </div>
            </>
          ) : (
            <>
              <h2 className="font-display font-black text-xl text-foreground">
                You Won!
              </h2>
              <div
                className="bg-accent/15 border border-accent/40 rounded-xl p-4"
                style={{ boxShadow: "0 0 20px oklch(0.72 0.22 145 / 0.2)" }}
              >
                <p
                  className="font-display font-black text-4xl text-accent"
                  style={{ textShadow: "0 0 20px oklch(0.72 0.22 145 / 0.6)" }}
                >
                  {prize?.label}
                </p>
                <p className="text-muted-foreground text-xs mt-1">
                  Credited to your wallet
                </p>
              </div>
            </>
          )}
          <NeonButton
            variant="primary"
            fullWidth
            onClick={() => setShowModal(false)}
            data-ocid="spin_wheel.prize_close_button"
          >
            Awesome!
          </NeonButton>
        </div>
      </Modal>
    </div>
  );
}
