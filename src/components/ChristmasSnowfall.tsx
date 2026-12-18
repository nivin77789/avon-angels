import { useMemo } from "react";

const SnowflakeSvg = ({ size }: { size: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    aria-hidden="true"
  >
    <path d="M12 2v20M2 12h20M4.93 4.93l14.14 14.14M19.07 4.93L4.93 19.07" />
    <path d="M12 5l-2-2M12 5l2-2M12 19l-2 2M12 19l2 2M5 12l-2-2M5 12l-2 2M19 12l2-2M19 12l2 2" />
  </svg>
);

const ChristmasSnowfall = () => {
  const flakes = useMemo(
    () =>
      Array.from({ length: 22 }, (_, i) => ({
        id: i,
        left: `${(i * 4.7 + (i % 3) * 2.1) % 98}%`,
        size: 10 + (i % 4) * 3,
        duration: `${10 + (i % 6) * 2.5}s`,
        delay: `-${(i * 1.7) % 12}s`,
        opacity: 0.22 + (i % 4) * 0.1,
        isGold: i % 5 === 0,
      })),
    []
  );

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-30 overflow-hidden select-none"
    >
      {flakes.map((flake) => (
        <span
          key={flake.id}
          className={`christmas-snowflake absolute -top-6 ${
            flake.isGold ? "text-amber-300/70" : "text-white/80"
          }`}
          style={{
            left: flake.left,
            opacity: flake.opacity,
            animationDuration: flake.duration,
            animationDelay: flake.delay,
          }}
        >
          <SnowflakeSvg size={flake.size} />
        </span>
      ))}
    </div>
  );
};

export default ChristmasSnowfall;
