import { cn } from "@/lib/utils";
import { useCallback, useEffect, useRef, useState } from "react";

interface Banner {
  id: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  gradient: string;
  accentColor: string;
  emoji: string;
}

const BANNERS: Banner[] = [
  {
    id: "b1",
    title: "MEGA TOURNAMENT",
    subtitle: "₹50,000 Prize Pool • Squad • Bermuda",
    ctaLabel: "Join Now",
    gradient: "from-violet-900/90 via-purple-800/80 to-cyan-900/60",
    accentColor: "text-primary",
    emoji: "🏆",
  },
  {
    id: "b2",
    title: "PLAY & EARN CASH",
    subtitle: "Real Money Every Match • Per Kill Reward",
    ctaLabel: "Start Playing",
    gradient: "from-cyan-900/90 via-blue-800/80 to-purple-900/60",
    accentColor: "text-secondary",
    emoji: "💰",
  },
  {
    id: "b3",
    title: "DAILY REWARDS",
    subtitle: "Login Streak Bonus • Spin & Win ₹500",
    ctaLabel: "Claim Now",
    gradient: "from-emerald-900/90 via-teal-800/80 to-cyan-900/60",
    accentColor: "text-accent",
    emoji: "🎁",
  },
];

interface BannerSliderProps {
  className?: string;
}

export function BannerSlider({ className }: BannerSliderProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const stopAutoPlay = useCallback(() => {
    if (intervalRef.current) clearInterval(intervalRef.current);
  }, []);

  const startAutoPlay = useCallback(() => {
    stopAutoPlay();
    intervalRef.current = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % BANNERS.length);
    }, 3500);
  }, [stopAutoPlay]);

  useEffect(() => {
    startAutoPlay();
    return stopAutoPlay;
  }, [startAutoPlay, stopAutoPlay]);

  const goTo = (index: number) => {
    setActiveIndex(index);
    stopAutoPlay();
    startAutoPlay();
  };

  return (
    <div
      className={cn("relative overflow-hidden rounded-2xl", className)}
      data-ocid="banner_slider"
      onMouseEnter={stopAutoPlay}
      onMouseLeave={startAutoPlay}
    >
      {/* Slides */}
      <div
        className="flex transition-transform duration-500 ease-in-out"
        style={{ transform: `translateX(-${activeIndex * 100}%)` }}
      >
        {BANNERS.map((banner, i) => (
          <BannerSlide key={banner.id} banner={banner} index={i} />
        ))}
      </div>

      {/* Dot indicators */}
      <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-1.5 z-10">
        {BANNERS.map((banner, i) => (
          <button
            key={banner.id}
            type="button"
            onClick={() => goTo(i)}
            aria-label={`Go to banner ${i + 1}`}
            data-ocid={`banner_slider.dot.${i + 1}`}
            className={cn(
              "rounded-full transition-all duration-300",
              i === activeIndex
                ? "w-6 h-1.5 bg-primary shadow-[0_0_8px_oklch(var(--primary)/0.8)]"
                : "w-1.5 h-1.5 bg-muted-foreground/50 hover:bg-muted-foreground",
            )}
          />
        ))}
      </div>
    </div>
  );
}

function BannerSlide({ banner, index }: { banner: Banner; index: number }) {
  return (
    <div
      className="relative w-full shrink-0 h-[160px] overflow-hidden"
      aria-hidden={false}
    >
      {/* BG gradient */}
      <div
        className={cn("absolute inset-0 bg-gradient-to-r", banner.gradient)}
      />
      {/* Grid texture overlay */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            "linear-gradient(oklch(0.9 0.05 270 / 0.2) 1px, transparent 1px), linear-gradient(90deg, oklch(0.9 0.05 270 / 0.2) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />
      {/* Neon border glow bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary/80 to-transparent" />

      {/* Content */}
      <div className="relative h-full flex flex-col justify-center px-5 gap-1">
        <div className="flex items-center gap-2">
          <span className="text-2xl leading-none">{banner.emoji}</span>
          <h3 className="font-display font-black text-xl text-foreground tracking-wide">
            {banner.title}
          </h3>
        </div>
        <p className="text-sm text-muted-foreground font-body ml-9">
          {banner.subtitle}
        </p>
        <button
          type="button"
          data-ocid={`banner_slider.cta.${index + 1}`}
          className={cn(
            "mt-2 ml-9 self-start px-4 py-1.5 rounded-lg text-xs font-display font-bold",
            "bg-primary/20 border border-primary/50 text-primary",
            "hover:bg-primary/30 hover:border-primary/80 transition-all duration-200",
            "shadow-[0_0_12px_oklch(var(--primary)/0.3)]",
          )}
        >
          {banner.ctaLabel} →
        </button>
      </div>
    </div>
  );
}
