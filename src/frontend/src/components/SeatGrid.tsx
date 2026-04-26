import { cn } from "@/lib/utils";

interface SeatGridProps {
  totalSeats: number;
  bookedSeats: number[];
  selectedSeat: number | null;
  onSelect: (seat: number) => void;
  joinedCount?: number;
}

export function SeatGrid({
  totalSeats,
  bookedSeats,
  selectedSeat,
  onSelect,
  joinedCount,
}: SeatGridProps) {
  const bookedSet = new Set(bookedSeats);

  return (
    <div className="space-y-3">
      {/* Legend */}
      <div className="flex items-center gap-4 text-xs text-muted-foreground">
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-sm bg-secondary/40 border border-secondary/60 inline-block" />
          Available
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-sm bg-primary border border-primary inline-block" />
          Selected
        </span>
        <span className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-sm bg-muted/80 border border-border/30 inline-block" />
          Booked
        </span>
      </div>

      {/* Grid */}
      <div
        className="grid gap-1 p-3 bg-muted/20 rounded-xl border border-border/30"
        style={{ gridTemplateColumns: "repeat(10, minmax(0, 1fr))" }}
      >
        {Array.from({ length: totalSeats }, (_, i) => i + 1).map((seat) => {
          const isBooked = bookedSet.has(seat);
          const isSelected = selectedSeat === seat;
          return (
            <button
              key={seat}
              type="button"
              disabled={isBooked}
              onClick={() => onSelect(seat)}
              aria-label={`Seat ${seat}${isBooked ? " — booked" : isSelected ? " — selected" : " — available"}`}
              aria-pressed={isSelected}
              className={cn(
                "w-full aspect-square rounded-sm text-[9px] font-bold transition-all duration-150 focus:outline-none focus-visible:ring-1 focus-visible:ring-ring",
                isBooked
                  ? "bg-muted/80 border border-border/30 text-muted-foreground/30 cursor-not-allowed"
                  : isSelected
                    ? "bg-primary border border-primary text-primary-foreground cursor-pointer"
                    : "bg-secondary/30 border border-secondary/50 text-secondary hover:bg-secondary/60 hover:border-secondary cursor-pointer",
              )}
              data-ocid={`seat_grid.seat.${seat}`}
            >
              {seat}
            </button>
          );
        })}
      </div>

      {/* Stats */}
      <div className="flex items-center justify-between text-xs">
        <span className="text-muted-foreground">
          <span className="text-foreground font-mono font-semibold">
            {joinedCount ?? bookedSeats.length}
          </span>{" "}
          / {totalSeats} filled
        </span>
        {selectedSeat && (
          <span className="text-primary font-mono font-bold">
            Seat #{selectedSeat} selected
          </span>
        )}
      </div>
    </div>
  );
}
