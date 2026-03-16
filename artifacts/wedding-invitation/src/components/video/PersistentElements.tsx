export function PersistentElements() {
  const petals = Array.from({ length: 20 });
  const sparkles = Array.from({ length: 30 });

  return (
    <div className="absolute inset-0 pointer-events-none z-10 overflow-hidden">
      {/* Ambient gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(201,168,76,0.15)_0%,transparent_70%)] animate-pulse-glow" />
      
      {/* Frame border */}
      <div className="absolute inset-4 border border-gold-primary/30 m-4 rounded-sm" />
      <div className="absolute inset-5 border border-gold-primary/20 m-4 rounded-sm" />

      {/* Petals */}
      {petals.map((_, i) => {
        const left = Math.random() * 100;
        const delay = Math.random() * 10;
        const duration = 10 + Math.random() * 10;
        const size = 10 + Math.random() * 15;
        const color = Math.random() > 0.5 ? 'bg-blush-rose/60' : 'bg-gold-primary/60';
        return (
          <div
            key={`petal-${i}`}
            className={`absolute rounded-[50%_0_50%_0] ${color} animate-float blur-[1px]`}
            style={{
              left: `${left}vw`,
              width: `${size}px`,
              height: `${size * 1.5}px`,
              animationDelay: `${delay}s`,
              animationDuration: `${duration}s`,
            }}
          />
        );
      })}

      {/* Sparkles */}
      {sparkles.map((_, i) => {
        const left = Math.random() * 100;
        const top = Math.random() * 100;
        const delay = Math.random() * 5;
        const duration = 2 + Math.random() * 3;
        return (
          <div
            key={`sparkle-${i}`}
            className="absolute w-1 h-1 bg-gold-highlight rounded-full animate-twinkle shadow-[0_0_8px_2px_rgba(240,208,128,0.8)]"
            style={{
              left: `${left}vw`,
              top: `${top}vh`,
              animationDelay: `${delay}s`,
              animationDuration: `${duration}s`,
            }}
          />
        );
      })}
    </div>
  );
}