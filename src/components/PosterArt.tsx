interface PosterArtProps {
  title: string;
  slateCode: string;
  category: string;
  year: string;
  tone?: string;
  aspect?: "cinema" | "poster" | "wide";
}

const TONE_MAP: Record<
  string,
  { from: string; via: string; glow: string; secondaryGlow: string; badge: string }
> = {
  terracotta: {
    from: "#331912",
    via: "#130e0c",
    glow: "rgba(224, 90, 54, 0.38)",
    secondaryGlow: "rgba(212, 175, 122, 0.16)",
    badge: "#f08c6e",
  },
  olive: {
    from: "#1c2618",
    via: "#0e120d",
    glow: "rgba(126, 154, 98, 0.36)",
    secondaryGlow: "rgba(212, 175, 122, 0.14)",
    badge: "#a5c485",
  },
  charcoal: {
    from: "#221f1c",
    via: "#0e0d0c",
    glow: "rgba(212, 175, 122, 0.28)",
    secondaryGlow: "rgba(224, 90, 54, 0.14)",
    badge: "#e2c191",
  },
  ochre: {
    from: "#2c2113",
    via: "#120f0b",
    glow: "rgba(218, 160, 74, 0.36)",
    secondaryGlow: "rgba(224, 90, 54, 0.15)",
    badge: "#eab86a",
  },
};

export function PosterArt({
  title,
  slateCode,
  category,
  year,
  tone = "terracotta",
  aspect = "cinema",
}: PosterArtProps) {
  const palette = TONE_MAP[tone] ?? TONE_MAP.terracotta;
  const aspectClass =
    aspect === "poster"
      ? "aspect-[4/5]"
      : aspect === "wide"
        ? "aspect-[21/9]"
        : "aspect-[16/10]";

  return (
    <div
      className={`relative w-full overflow-hidden rounded-[20px] border border-[#f6eee0]/[0.1] ${aspectClass}`}
      style={{
        background: `radial-gradient(circle at 76% 26%, ${palette.glow}, transparent 54%), radial-gradient(circle at 18% 82%, ${palette.secondaryGlow}, transparent 50%), linear-gradient(155deg, ${palette.from} 0%, ${palette.via} 100%)`,
      }}
    >
      {/* Subtle optical aperture geometry that gently expands on card hover */}
      <svg
        viewBox="0 0 800 500"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full opacity-65 transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        aria-hidden="true"
      >
        <circle
          cx="605"
          cy="165"
          r="175"
          fill="none"
          stroke="rgba(247,244,238,0.14)"
          strokeWidth="1"
        />
        <circle
          cx="605"
          cy="165"
          r="102"
          fill="none"
          stroke="rgba(247,244,238,0.09)"
          strokeWidth="1"
        />
        <line
          x1="0"
          y1="340"
          x2="800"
          y2="340"
          stroke="rgba(247,244,238,0.08)"
          strokeWidth="1"
        />
      </svg>

      {/* Top Metadata Pills */}
      <div className="relative z-10 flex items-center justify-between p-4 sm:p-5">
        <span className="rounded-full border border-[#f6eee0]/15 bg-black/45 px-3 py-1 font-mono text-[10px] font-medium tracking-[0.08em] text-[#f7f4ee]/90 backdrop-blur-md">
          {slateCode}
        </span>
        <span className="rounded-full bg-black/35 px-3 py-1 font-mono text-[10px] font-medium text-[#f7f4ee]/75 backdrop-blur-md">
          {year}
        </span>
      </div>

      {/* Bottom Title Plate */}
      <div className="absolute inset-x-0 bottom-0 z-10 bg-gradient-to-t from-black/90 via-black/45 to-transparent p-5 sm:p-6">
        <p
          className="font-mono text-[10px] font-medium uppercase tracking-[0.12em]"
          style={{ color: palette.badge }}
        >
          {category}
        </p>
        <p className="mt-1.5 font-serif text-2xl font-medium leading-tight tracking-[-0.02em] text-[#f7f4ee] sm:text-3xl">
          {title}
        </p>
      </div>
    </div>
  );
}
