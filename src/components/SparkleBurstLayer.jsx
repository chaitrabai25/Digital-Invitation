import React, { useState, useEffect, useCallback } from 'react';

const SYMBOLS = ['✦', '❀', '✧', '✿', '❋'];
const COLORS = ['#E6CA82', '#C49A3E', '#F4978E', '#F7B267', '#FFF1C1'];

/**
 * Global interactive click/tap burst effect rendering radial gold sparkles
 * and delicate floral particles wherever guests click or tap.
 */
export default function SparkleBurstLayer({ burstTrigger }) {
  const [bursts, setBursts] = useState([]);

  const spawnBurst = useCallback((x, y, count = 10) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    const particles = Array.from({ length: count }, (_, idx) => {
      const angle = (Math.PI * 2 * idx) / count + (Math.random() - 0.5) * 0.4;
      const distance = 28 + Math.random() * 44;
      return {
        dx: `${Math.round(Math.cos(angle) * distance)}px`,
        dy: `${Math.round(Math.sin(angle) * distance)}px`,
        rot: `${Math.round((Math.random() - 0.5) * 260)}deg`,
        symbol: SYMBOLS[idx % SYMBOLS.length],
        color: COLORS[idx % COLORS.length],
        size: `${11 + (idx % 3) * 4}px`,
      };
    });

    setBursts((prev) => [...prev.slice(-6), { id, x, y, particles }]);
    window.setTimeout(() => {
      setBursts((prev) => prev.filter((b) => b.id !== id));
    }, 850);
  }, []);

  // Listen to pointer clicks across the document
  useEffect(() => {
    const handlePointerDown = (e) => {
      // Skip bursts when interacting inside form controls inside drawer
      if (e.target.closest('.drawer-panel')) return;
      spawnBurst(e.clientX, e.clientY, 10);
    };

    window.addEventListener('pointerdown', handlePointerDown, { passive: true });
    return () => window.removeEventListener('pointerdown', handlePointerDown);
  }, [spawnBurst]);

  // Allow programmatic celebratory bursts (e.g. clicking Save the Date)
  useEffect(() => {
    if (burstTrigger && burstTrigger.ts) {
      spawnBurst(burstTrigger.x, burstTrigger.y, 18);
    }
  }, [burstTrigger, spawnBurst]);

  return (
    <div className="sparkle-layer" aria-hidden="true">
      {bursts.map((burst) => (
        <div
          key={burst.id}
          className="sparkle-burst"
          style={{ left: `${burst.x}px`, top: `${burst.y}px` }}
        >
          {burst.particles.map((p, idx) => (
            <span
              key={idx}
              className="sparkle-particle"
              style={{
                '--dx': p.dx,
                '--dy': p.dy,
                '--rot': p.rot,
                color: p.color,
                fontSize: p.size,
              }}
            >
              {p.symbol}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}
