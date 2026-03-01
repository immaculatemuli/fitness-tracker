export default function ProgressRing({
  progress = 0,
  size = 120,
  strokeWidth = 10,
  color = '#06b6d4',
  trackColor = '#27272a',
  label = '',
  value = '',
  sublabel = '',
}) {
  const radius = (size - strokeWidth) / 2;
  const circumference = radius * 2 * Math.PI;
  const clampedProgress = Math.min(Math.max(progress, 0), 100);
  const offset = circumference - (clampedProgress / 100) * circumference;

  return (
    <div className="relative flex items-center justify-center" style={{ width: size, height: size }}>
      <svg
        className="-rotate-90"
        width={size}
        height={size}
        style={{ transform: 'rotate(-90deg)' }}
      >
        {/* Track */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={trackColor}
          strokeWidth={strokeWidth}
          fill="none"
        />
        {/* Progress */}
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={color}
          strokeWidth={strokeWidth}
          fill="none"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          style={{ transition: 'stroke-dashoffset 0.6s ease' }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className="text-white font-bold" style={{ fontSize: size * 0.18 }}>
          {value}
        </span>
        {label && (
          <span className="text-zinc-500 font-medium" style={{ fontSize: size * 0.1 }}>
            {label}
          </span>
        )}
        {sublabel && (
          <span className="text-zinc-600" style={{ fontSize: size * 0.085 }}>
            {sublabel}
          </span>
        )}
      </div>
    </div>
  );
}

export function MiniProgress({ value, max, color = 'bg-cyan-500', height = 'h-2', label = '', showPercent = false }) {
  const pct = max > 0 ? Math.min((value / max) * 100, 100) : 0;
  return (
    <div className="w-full space-y-1">
      {(label || showPercent) && (
        <div className="flex justify-between text-xs">
          <span className="text-zinc-400">{label}</span>
          {showPercent && <span className="text-zinc-500">{Math.round(pct)}%</span>}
        </div>
      )}
      <div className={`w-full bg-zinc-800 rounded-full ${height} overflow-hidden`}>
        <div
          className={`${color} ${height} rounded-full transition-all duration-500`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
