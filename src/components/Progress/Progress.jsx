import { useState } from 'react';
import { TrendingUp, Plus, Trophy, Scale, Ruler } from 'lucide-react';
import {
  LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
} from 'recharts';
import { useApp } from '../../context/AppContext';
import { today, genId, formatDate, formatDateShort } from '../../utils/helpers';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-zinc-800 border border-zinc-700 rounded-xl px-3 py-2 shadow-xl">
        <p className="text-zinc-400 text-xs mb-1">{label}</p>
        {payload.map((p) => (
          <p key={p.dataKey} className="font-semibold text-sm" style={{ color: p.color }}>
            {p.value} {p.name === 'weight' ? 'kg' : 'cm'}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

function MilestoneCard({ metric, previous }) {
  if (!previous) return null;
  const weightChange = metric.weight && previous.weight ? (metric.weight - previous.weight).toFixed(1) : null;
  const waistChange = metric.waist && previous.waist ? (metric.waist - previous.waist).toFixed(1) : null;

  if (!weightChange && !waistChange) return null;

  return (
    <div className="flex items-center gap-3 bg-zinc-800/50 rounded-xl p-3">
      <Trophy className="w-5 h-5 text-yellow-400 flex-shrink-0" />
      <div className="text-sm">
        {weightChange && (
          <span className={`font-medium ${parseFloat(weightChange) < 0 ? 'text-green-400' : 'text-orange-400'}`}>
            {parseFloat(weightChange) < 0 ? '↓' : '↑'} {Math.abs(parseFloat(weightChange))} kg
          </span>
        )}
        {waistChange && (
          <span className={`font-medium ml-2 ${parseFloat(waistChange) < 0 ? 'text-green-400' : 'text-orange-400'}`}>
            {parseFloat(waistChange) < 0 ? '↓' : '↑'} {Math.abs(parseFloat(waistChange))} cm waist
          </span>
        )}
        <span className="text-zinc-500 ml-2 text-xs">since {formatDateShort(previous.date)}</span>
      </div>
    </div>
  );
}

export default function Progress({ setCurrentPage }) {
  const { state, dispatch } = useApp();
  const { metrics } = state;

  const [form, setForm] = useState({
    date: today(),
    weight: '',
    waist: '',
    chest: '',
    hips: '',
    bodyFat: '',
    notes: '',
  });

  const [showForm, setShowForm] = useState(false);
  const [successMsg, setSuccessMsg] = useState('');

  const sortedMetrics = [...metrics].sort((a, b) => a.date.localeCompare(b.date));

  const chartData = sortedMetrics
    .filter((m) => m.weight)
    .map((m) => ({
      date: formatDateShort(m.date),
      weight: parseFloat(m.weight),
      waist: m.waist ? parseFloat(m.waist) : undefined,
    }));

  const latest = metrics[0];
  const previous = metrics[1];

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.weight && !form.waist) return;

    const metric = {
      id: genId(),
      ...form,
      weight: form.weight ? parseFloat(form.weight) : undefined,
      waist: form.waist ? parseFloat(form.waist) : undefined,
      chest: form.chest ? parseFloat(form.chest) : undefined,
      hips: form.hips ? parseFloat(form.hips) : undefined,
      bodyFat: form.bodyFat ? parseFloat(form.bodyFat) : undefined,
      createdAt: new Date().toISOString(),
    };

    dispatch({ type: 'ADD_METRIC', payload: metric });
    setForm({ date: today(), weight: '', waist: '', chest: '', hips: '', bodyFat: '', notes: '' });
    setShowForm(false);
    setSuccessMsg('Metrics logged!');
    setTimeout(() => setSuccessMsg(''), 3000);
  };

  return (
    <div className="space-y-6 animate-fadeInUp">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white flex items-center gap-3">
            <TrendingUp className="w-8 h-8 text-green-400" />
            Progress Tracker
          </h1>
          <p className="text-zinc-500 mt-1">Track body metrics and spot trends over time.</p>
        </div>
        <button
          onClick={() => setShowForm(!showForm)}
          className="btn-primary flex items-center gap-2 py-2.5 px-4 text-sm"
        >
          <Plus className="w-4 h-4" />
          Log Metrics
        </button>
      </div>

      {successMsg && (
        <div className="bg-green-500/10 border border-green-500/20 rounded-xl p-3 animate-fadeIn">
          <p className="text-green-400 text-sm">✓ {successMsg}</p>
        </div>
      )}

      {/* Log Form */}
      {showForm && (
        <form onSubmit={handleSubmit} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-5 animate-fadeInUp">
          <h2 className="text-lg font-semibold text-white">Log Body Metrics</h2>
          <div className="grid sm:grid-cols-2 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-400">Date</label>
              <input type="date" value={form.date} max={today()} onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))} className="input-field" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-400 flex items-center gap-1.5">
                <Scale className="w-4 h-4" /> Weight (kg)
              </label>
              <input type="number" step="0.1" min="20" max="500" value={form.weight} onChange={(e) => setForm((f) => ({ ...f, weight: e.target.value }))} placeholder="e.g. 75.5" className="input-field" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-400 flex items-center gap-1.5">
                <Ruler className="w-4 h-4" /> Waist (cm)
              </label>
              <input type="number" step="0.1" value={form.waist} onChange={(e) => setForm((f) => ({ ...f, waist: e.target.value }))} placeholder="e.g. 82" className="input-field" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-400">Chest (cm)</label>
              <input type="number" step="0.1" value={form.chest} onChange={(e) => setForm((f) => ({ ...f, chest: e.target.value }))} placeholder="e.g. 100" className="input-field" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-400">Hips (cm)</label>
              <input type="number" step="0.1" value={form.hips} onChange={(e) => setForm((f) => ({ ...f, hips: e.target.value }))} placeholder="e.g. 95" className="input-field" />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-400">Body Fat (%)</label>
              <input type="number" step="0.1" min="3" max="60" value={form.bodyFat} onChange={(e) => setForm((f) => ({ ...f, bodyFat: e.target.value }))} placeholder="e.g. 18" className="input-field" />
            </div>
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-400">Notes (optional)</label>
            <textarea value={form.notes} onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))} placeholder="How are you feeling? Any observations..." rows={2} className="input-field resize-none" />
          </div>
          <div className="flex gap-3">
            <button type="submit" className="btn-primary flex-1">Save Metrics</button>
            <button type="button" onClick={() => setShowForm(false)} className="btn-secondary">Cancel</button>
          </div>
        </form>
      )}

      {/* Current Stats */}
      {latest && (
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3">
          {[
            { label: 'Weight', value: latest.weight, unit: 'kg', color: 'text-cyan-400' },
            { label: 'Waist', value: latest.waist, unit: 'cm', color: 'text-blue-400' },
            { label: 'Chest', value: latest.chest, unit: 'cm', color: 'text-purple-400' },
            { label: 'Hips', value: latest.hips, unit: 'cm', color: 'text-pink-400' },
            { label: 'Body Fat', value: latest.bodyFat, unit: '%', color: 'text-orange-400' },
          ].filter((s) => s.value).map(({ label, value, unit, color }) => (
            <div key={label} className="bg-zinc-900 border border-zinc-800 rounded-xl p-4 text-center">
              <p className="text-zinc-500 text-xs mb-1">{label}</p>
              <p className={`text-xl font-bold ${color}`}>{value}<span className="text-zinc-500 text-xs ml-0.5">{unit}</span></p>
            </div>
          ))}
        </div>
      )}

      {/* Progress change */}
      {latest && previous && <MilestoneCard metric={latest} previous={previous} />}

      {/* Weight Chart */}
      {chartData.length >= 2 && (
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-white font-semibold">Weight Trend</h2>
              <p className="text-zinc-500 text-xs mt-0.5">Last {chartData.length} entries</p>
            </div>
          </div>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" stroke="#27272a" />
              <XAxis dataKey="date" tick={{ fill: '#71717a', fontSize: 11 }} axisLine={false} tickLine={false} />
              <YAxis
                domain={['auto', 'auto']}
                tick={{ fill: '#71717a', fontSize: 11 }}
                axisLine={false}
                tickLine={false}
                width={40}
              />
              <Tooltip content={<CustomTooltip />} />
              <Line
                type="monotone"
                dataKey="weight"
                name="weight"
                stroke="#06b6d4"
                strokeWidth={2.5}
                dot={{ fill: '#06b6d4', r: 4, strokeWidth: 0 }}
                activeDot={{ r: 6 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* History */}
      {metrics.length > 0 && (
        <div className="space-y-3">
          <h2 className="text-lg font-semibold text-white">History</h2>
          <div className="space-y-2">
            {metrics.slice(0, 12).map((m, i) => (
              <div key={m.id} className="bg-zinc-900/60 border border-zinc-800/60 rounded-xl p-4">
                <div className="flex items-center justify-between mb-2">
                  <p className="text-zinc-300 text-sm font-medium">{formatDate(m.date)}</p>
                  {i === 0 && (
                    <span className="text-xs bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 px-2 py-0.5 rounded-full">Latest</span>
                  )}
                </div>
                <div className="flex flex-wrap gap-3 text-xs">
                  {m.weight && <span className="text-zinc-400">Weight: <strong className="text-white">{m.weight} kg</strong></span>}
                  {m.waist && <span className="text-zinc-400">Waist: <strong className="text-white">{m.waist} cm</strong></span>}
                  {m.chest && <span className="text-zinc-400">Chest: <strong className="text-white">{m.chest} cm</strong></span>}
                  {m.hips && <span className="text-zinc-400">Hips: <strong className="text-white">{m.hips} cm</strong></span>}
                  {m.bodyFat && <span className="text-zinc-400">BF%: <strong className="text-white">{m.bodyFat}%</strong></span>}
                </div>
                {m.notes && <p className="text-zinc-600 text-xs mt-1.5 italic">{m.notes}</p>}
              </div>
            ))}
          </div>
        </div>
      )}

      {metrics.length === 0 && !showForm && (
        <div className="text-center py-16">
          <TrendingUp className="w-14 h-14 text-zinc-700 mx-auto mb-4" />
          <p className="text-zinc-400 font-medium">No metrics logged yet</p>
          <p className="text-zinc-600 text-sm mt-1">Track your body metrics weekly for best results.</p>
          <button onClick={() => setShowForm(true)} className="btn-primary mt-5 inline-flex items-center gap-2">
            <Plus className="w-4 h-4" /> Log First Measurement
          </button>
        </div>
      )}
    </div>
  );
}
