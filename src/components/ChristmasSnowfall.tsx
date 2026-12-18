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

const NewYearStarSvg = ({ size }: { size: number }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="currentColor"
    aria-hidden="true"
  >
    <path d="M12 1L14.8 9.2L23 12L14.8 14.8L12 23L9.2 14.8L1 12L9.2 9.2L12 1Z" />
  </svg>
);

const ChristmasSnowfall = () => {
  const flakes = useMemo(
    () =>
      Array.from({ length: 24 }, (_, i) => ({
        id: i,
        left: `${(i * 4.3 + (i % 3) * 2.2) % 98}%`,
        size: 10 + (i % 4) * 3,
        duration: `${10 + (i % 6) * 2.4}s`,
        delay: `-${(i * 1.6) % 12}s`,
        opacity: 0.24 + (i % 4) * 0.1,
        isNewYearStar: i % 4 === 0,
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
            flake.isNewYearStar ? "text-amber-300/80" : "text-white/80"
          }`}
          style={{
            left: flake.left,
            opacity: flake.opacity,
            animationDuration: flake.duration,
            animationDelay: flake.delay,
          }}
        >
          {flake.isNewYearStar ? (
            <NewYearStarSvg size={flake.size} />
          ) : (
            <SnowflakeSvg size={flake.size} />
          )}
        </span>
      ))}
    </div>
  );
};

export default ChristmasSnowfall;
