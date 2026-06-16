import React, { useEffect, useState } from 'react';

interface Particle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  size: number;
  rotation: number;
  vRot: number;
  opacity: number;
}

interface CelebrationProps {
  trigger: number; // Increment this to trigger a burst
  x?: number; // Center X relative to parent
  y?: number; // Center Y relative to parent
}

const COLORS = [
  '#10b981', // emerald-500
  '#3b82f6', // blue-500
  '#6366f1', // indigo-500
  '#8b5cf6', // violet-500
  '#ec4899', // pink-500
  '#f59e0b', // amber-500
];

export const Celebration: React.FC<CelebrationProps> = ({ trigger, x = 20, y = 20 }) => {
  const [particles, setParticles] = useState<Particle[]>([]);

  useEffect(() => {
    if (trigger === 0) return;

    // Spawn 24 particles
    const newParticles: Particle[] = Array.from({ length: 24 }).map((_, idx) => {
      const angle = Math.random() * Math.PI * 2;
      const speed = 1.5 + Math.random() * 3.5;
      return {
        id: Date.now() + idx,
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 2, // Slight upward bias
        color: COLORS[Math.floor(Math.random() * COLORS.length)],
        size: 5 + Math.random() * 8,
        rotation: Math.random() * 360,
        vRot: (Math.random() - 0.5) * 10,
        opacity: 1
      };
    });

    setParticles((prev) => [...prev, ...newParticles]);
  }, [trigger, x, y]);

  useEffect(() => {
    if (particles.length === 0) return;

    let animFrame: number;

    const updatePhysics = () => {
      setParticles((prevParticles) =>
        prevParticles
          .map((p) => ({
            ...p,
            x: p.x + p.vx,
            y: p.y + p.vy,
            vy: p.vy + 0.1, // gravity
            vx: p.vx * 0.98, // drag
            rotation: p.rotation + p.vRot,
            opacity: p.opacity - 0.02
          }))
          .filter((p) => p.opacity > 0)
      );

      animFrame = requestAnimationFrame(updatePhysics);
    };

    animFrame = requestAnimationFrame(updatePhysics);
    return () => cancelAnimationFrame(animFrame);
  }, [particles.length]);

  return (
    <div className="absolute inset-0 pointer-events-none overflow-visible z-50">
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-sm"
          style={{
            left: `${p.x}px`,
            top: `${p.y}px`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            backgroundColor: p.color,
            opacity: p.opacity,
            transform: `translate(-50%, -50%) rotate(${p.rotation}deg)`,
            transition: 'opacity 0.05s linear',
          }}
        />
      ))}
    </div>
  );
};
