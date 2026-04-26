import { cn } from "@/lib/utils";

const SHIMMER_IDS_3 = ["s1", "s2", "s3"];
const SHIMMER_IDS_4 = ["s1", "s2", "s3", "s4"];
const SHIMMER_IDS_5 = ["s1", "s2", "s3", "s4", "s5"];

function getIds(n: number): string[] {
  if (n <= 3) return SHIMMER_IDS_3.slice(0, n);
  if (n <= 4) return SHIMMER_IDS_4.slice(0, n);
  if (n <= 5) return SHIMMER_IDS_5.slice(0, n);
  return Array.from({ length: n }, (_, i) => `s${i + 1}`);
}

function ShimmerLine({ className, id }: { className?: string; id: string }) {
  return (
    <div
      key={id}
      className={cn("h-3 rounded-full bg-muted shimmer-bg", className)}
    />
  );
}

interface ShimmerCardProps {
  className?: string;
  lines?: number;
  showAvatar?: boolean;
  height?: string;
}

export function ShimmerCard({
  className,
  lines = 3,
  showAvatar = false,
  height,
}: ShimmerCardProps) {
  const ids = getIds(lines);
  const lineWidths = ["w-full h-4", "w-5/6", "w-4/5", "w-3/4", "w-2/3"];

  return (
    <div
      className={cn(
        "bg-card border border-border/40 rounded-xl p-4 overflow-hidden",
        height,
        className,
      )}
    >
      {showAvatar && (
        <div className="flex items-center gap-3 mb-4">
          <div className="w-10 h-10 rounded-full bg-muted shimmer-bg shrink-0" />
          <div className="flex-1 space-y-2">
            <div className="h-3 rounded-full bg-muted shimmer-bg w-3/4" />
            <div className="h-3 rounded-full bg-muted shimmer-bg w-1/2" />
          </div>
        </div>
      )}
      <div className="space-y-3">
        {ids.map((id, i) => (
          <ShimmerLine
            key={id}
            id={id}
            className={lineWidths[Math.min(i, lineWidths.length - 1)]}
          />
        ))}
      </div>
    </div>
  );
}

export function ShimmerTournamentCard({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "bg-card border border-border/40 rounded-xl overflow-hidden",
        className,
      )}
    >
      <div className="h-36 bg-muted shimmer-bg" />
      <div className="p-4 space-y-3">
        <div className="h-5 rounded-full bg-muted shimmer-bg w-3/4" />
        <div className="flex gap-3">
          <div className="h-3 rounded-full bg-muted shimmer-bg w-1/3" />
          <div className="h-3 rounded-full bg-muted shimmer-bg w-1/3" />
          <div className="h-3 rounded-full bg-muted shimmer-bg w-1/4" />
        </div>
        <div className="h-10 rounded-lg bg-muted shimmer-bg w-full" />
      </div>
    </div>
  );
}

const LIST_IDS = ["l1", "l2", "l3", "l4", "l5", "l6"];

export function ShimmerList({
  count = 4,
  className,
}: { count?: number; className?: string }) {
  const ids = LIST_IDS.slice(0, Math.min(count, LIST_IDS.length));
  return (
    <div className={cn("space-y-3", className)}>
      {ids.map((id) => (
        <ShimmerCard key={id} showAvatar lines={2} />
      ))}
    </div>
  );
}
