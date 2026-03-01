export default function LoadingSpinner({ size = 'md', text = '', color = 'cyan' }) {
  const sizes = {
    xs: 'w-4 h-4 border-2',
    sm: 'w-5 h-5 border-2',
    md: 'w-8 h-8 border-2',
    lg: 'w-12 h-12 border-[3px]',
  };
  const borderColors = {
    cyan: 'border-t-cyan-400',
    green: 'border-t-green-400',
    white: 'border-t-white',
  };

  return (
    <div className="flex flex-col items-center justify-center gap-3">
      <div
        className={`${sizes[size]} border-zinc-700 ${borderColors[color]} rounded-full animate-spin`}
      />
      {text && <p className="text-zinc-400 text-sm">{text}</p>}
    </div>
  );
}

export function SkeletonLine({ className = '' }) {
  return (
    <div className={`h-4 bg-zinc-800 rounded-lg shimmer ${className}`} />
  );
}

export function SkeletonCard({ className = '' }) {
  return (
    <div className={`bg-zinc-900 border border-zinc-800 rounded-2xl p-5 space-y-3 ${className}`}>
      <SkeletonLine className="w-1/3" />
      <SkeletonLine className="w-2/3" />
      <SkeletonLine className="w-1/2" />
    </div>
  );
}
