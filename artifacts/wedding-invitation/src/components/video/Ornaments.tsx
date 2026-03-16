export const CornerFlourish = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 100 100" className={className} fill="none" stroke="currentColor" strokeWidth="2">
    <path d="M 0,20 L 20,20 L 20,0" />
    <path d="M 20,20 L 40,40" />
    <rect x="35" y="35" width="10" height="10" transform="rotate(45 40 40)" fill="currentColor" stroke="none" />
  </svg>
);

export const Medallion = ({ className }: { className?: string }) => (
  <div className={`relative ${className}`}>
    <div className="absolute inset-0 border border-current rotate-45" />
    <div className="absolute inset-0 border border-current" />
    <div className="absolute inset-[20%] border border-current rounded-full" />
    <div className="absolute inset-[40%] bg-current rounded-full" />
  </div>
);

export const Divider = ({ className }: { className?: string }) => (
  <div className={`flex items-center justify-center ${className}`}>
    <div className="h-px bg-current flex-1 opacity-50" />
    <div className="w-2 h-2 rotate-45 bg-current mx-2" />
    <div className="h-px bg-current flex-1 opacity-50" />
  </div>
);