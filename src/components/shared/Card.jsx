export default function Card({ children, className = '', glow = null, hover = false }) {
  const glowClass = glow === 'cyan' ? 'glow-cyan' : glow === 'green' ? 'glow-green' : glow === 'purple' ? 'glow-purple' : '';
  const hoverClass = hover ? 'hover:-translate-y-1 hover:border-zinc-700 cursor-pointer' : '';

  return (
    <div
      className={`bg-zinc-900 border border-zinc-800 rounded-2xl transition-all duration-200 ${glowClass} ${hoverClass} ${className}`}
    >
      {children}
    </div>
  );
}

export function CardHeader({ children, className = '' }) {
  return (
    <div className={`px-6 pt-6 pb-4 border-b border-zinc-800 ${className}`}>
      {children}
    </div>
  );
}

export function CardBody({ children, className = '' }) {
  return (
    <div className={`p-6 ${className}`}>
      {children}
    </div>
  );
}
