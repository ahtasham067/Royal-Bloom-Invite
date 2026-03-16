export function PersistentElements() {
  const petals = Array.from({ length: 20 });
  const sparkles = Array.from({ length: 30 });

  return (
    <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
      {/* Deep green ambient radial gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(26,71,49,0.55)_0%,rgba(9,21,16,0.95)_70%)]" />
      {/* Subtle champagne gold warmth from center */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(212,175,106,0.08)_0%,transparent_60%)] animate-pulse-glow" />

      {/* Frame border — double rule in champagne gold */}
      <div className="absolute inset-4 border border-gold-primary/40" style={{ margin: '16px' }} />
      <div className="absolute border border-gold-primary/20" style={{ inset: '22px' }} />

      {/* Petals — emerald green and champagne gold tones */}
      {petals.map((_, i) => {
        const left = (i * 5.3 + 2) % 100;
        const delay = (i * 0.73) % 10;
        const duration = 12 + (i * 1.1) % 10;
        const size = 10 + (i * 1.3) % 14;
        const color = i % 3 === 0
          ? 'rgba(168,197,181,0.55)'
          : i % 3 === 1
          ? 'rgba(212,175,106,0.45)'
          : 'rgba(45,106,79,0.5)';
        return (
          <div
            key={`petal-${i}`}
            className="absolute rounded-[50%_0_50%_0] animate-float blur-[1px]"
            style={{
              left: `${left}vw`,
              width: `${size}px`,
              height: `${size * 1.5}px`,
              backgroundColor: color,
              animationDelay: `${delay}s`,
              animationDuration: `${duration}s`,
            }}
          />
        );
      })}

      {/* Sparkles — champagne gold */}
      {sparkles.map((_, i) => {
        const left = (i * 3.37 + 1.2) % 100;
        const top = (i * 3.71 + 2.5) % 100;
        const delay = (i * 0.23) % 5;
        const duration = 2 + (i * 0.31) % 3;
        return (
          <div
            key={`sparkle-${i}`}
            className="absolute w-1 h-1 rounded-full animate-twinkle"
            style={{
              left: `${left}vw`,
              top: `${top}vh`,
              backgroundColor: '#EDD890',
              boxShadow: '0 0 8px 2px rgba(237,216,144,0.7)',
              animationDelay: `${delay}s`,
              animationDuration: `${duration}s`,
            }}
          />
        );
      })}
    </div>
  );
}
