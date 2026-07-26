import React from "react";

// Deterministic pseudo-random generator (seeded, pure function)
const seededRandom = (seed: number) => {
  const x = Math.sin(seed) * 10000;
  return x - Math.floor(x);
};

const DROP_COUNT = 60;

const drops = Array.from({ length: DROP_COUNT }).map((_, i) => ({
  id: i,
  left: seededRandom(i * 1.1) * 100, // %
  delay: seededRandom(i * 2.7) * 5, // s
  duration: 0.5 + seededRandom(i * 3.3) * 0.6, // s
  opacity: 0.15 + seededRandom(i * 4.9) * 0.35,
  height: 60 + seededRandom(i * 5.5) * 60, // px
}));

const RainEffect = () => {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden z-0">
      {drops.map((drop) => (
        <span
          key={drop.id}
          className="absolute top-[-100px] w-[1px] bg-gradient-to-b from-transparent via-green-300 to-transparent animate-rain-fall"
          style={{
            left: `${drop.left}%`,
            height: `${drop.height}px`,
            opacity: drop.opacity,
            animationDelay: `${drop.delay}s`,
            animationDuration: `${drop.duration}s`,
          }}
        />
      ))}
    </div>
  );
};

export default RainEffect;