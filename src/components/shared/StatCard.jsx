const COLORS = {
  cyan:   { icon: 'text-cyan-400',   bg: 'bg-cyan-400/10',   border: 'border-cyan-400/20' },
  green:  { icon: 'text-green-400',  bg: 'bg-green-400/10',  border: 'border-green-400/20' },
  orange: { icon: 'text-orange-400', bg: 'bg-orange-400/10', border: 'border-orange-400/20' },
  purple: { icon: 'text-purple-400', bg: 'bg-purple-400/10', border: 'border-purple-400/20' },
  blue:   { icon: 'text-blue-400',   bg: 'bg-blue-400/10',   border: 'border-blue-400/20' },
  red:    { icon: 'text-red-400',    bg: 'bg-red-400/10',    border: 'border-red-400/20' },
};

export default function StatCard({ icon: Icon, label, value, unit = '', sub = '', color = 'cyan', onClick }) {
  const c = COLORS[color] || COLORS.cyan;

  return (
    <div
      className={`bg-zinc-900 border border-zinc-800 rounded-2xl p-5 flex items-center gap-4 transition-all duration-200 hover:-translate-y-1 hover:border-zinc-700 ${onClick ? 'cursor-pointer' : ''}`}
      onClick={onClick}
    >
      <div className={`p-3 rounded-xl border ${c.bg} ${c.border} flex-shrink-0`}>
        <Icon className={`w-5 h-5 ${c.icon}`} />
      </div>
      <div className="min-w-0">
        <p className="text-zinc-500 text-xs font-medium uppercase tracking-wider truncate">{label}</p>
        <p className="text-white text-2xl font-bold leading-tight">
          {value}
          {unit && <span className="text-zinc-400 text-sm font-normal ml-1">{unit}</span>}
        </p>
        {sub && <p className="text-zinc-500 text-xs mt-0.5 truncate">{sub}</p>}
      </div>
    </div>
  );
}
