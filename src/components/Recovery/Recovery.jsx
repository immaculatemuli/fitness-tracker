import { useState } from 'react';
import { Moon, Plus, AlertTriangle, CheckCircle, Activity } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { today, genId, formatDate } from '../../utils/helpers';

const SORENESS_LABELS = {
  1: 'None',
  2: 'Very mild',
  3: 'Mild',
  4: 'Noticeable',
  5: 'Moderate',
  6: 'Somewhat painful',
  7: 'Painful',
  8: 'Very painful',
  9: 'Severe',
  10: 'Extreme',
};

const SORENESS_COLORS = (v) => {
  if (v <= 3) return 'text-green-400';
  if (v <= 6) return 'text-yellow-400';
  if (v <= 8) return 'text-orange-400';
  return 'text-red-400';
};

const SLEEP_QUALITY = (hours) => {
  if (hours >= 8) return { label: 'Excellent', color: 'text-green-400' };
  if (hours >= 7) return { label: 'Good', color: 'text-cyan-400' };
  if (hours >= 6) return { label: 'Fair', color: 'text-yellow-400' };
  if (hours >= 5) return { label: 'Poor', color: 'text-orange-400' };
  return { label: 'Very poor', color: 'text-red-400' };
};

function RecoveryStatusBadge({ hours, soreness }) {
  const score = Math.round(((hours / 9) * 50) + ((10 - soreness) / 9 * 50));
  const clamped = Math.min(Math.max(score, 0), 100);

  let status, color, Icon;
  if (clamped >= 75) { status = 'Ready to Train'; color = 'text-green-400 bg-green-400/10 border-green-400/20'; Icon = CheckCircle; }
  else if (clamped >= 50) { status = 'Moderate Recovery'; color = 'text-yellow-400 bg-yellow-400/10 border-yellow-400/20'; Icon = Activity; }
  else { status = 'Needs Rest'; color = 'text-red-400 bg-red-400/10 border-red-400/20'; Icon = AlertTriangle; }

  return (
    <div className={`flex items-center gap-2.5 px-4 py-3 rounded-xl border ${color}`}>
      <Icon className="w-5 h-5" />
      <div>
        <p className="font-semibold text-sm">{status}</p>
        <p className="text-xs opacity-70">Recovery score: {clamped}/100</p>
      </div>
    </div>
  );
}

export default function Recovery({ setCurrentPage }) {
  const { state, dispatch } = useApp();
  const { sleep } = state;

  const todayStr = today();

  const [form, setForm] = useState({
    date: todayStr,
    hours: 7,
    soreness: 3,
    notes: '',
  });

  const [successMsg, setSuccessMsg] = useState('');
  const [showForm, setShowForm] = useState(true);

  const handleSubmit = (e) => {
    e.preventDefault();

    const entry = {
      id: genId(),
      ...form,
      hours: parseFloat(form.hours),
      soreness: parseInt(form.soreness),
      createdAt: new Date().toISOString(),
    };

    dispatch({ type: 'ADD_SLEEP', payload: entry });
    setSuccessMsg('Recovery logged!');
    setTimeout(() => setSuccessMsg(''), 3000);
    setShowForm(false);
  };

  const latestSleep = sleep[0];

  return (
    <div className="space-y-6 animate-fadeInUp">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-3xl font-bold text-white flex items-center gap-3">
            <Moon className="w-8 h-8 text-indigo-400" />
            Rest & Recovery
          </h1>
          <p className="text-zinc-500 mt-1">Monitor sleep and muscle soreness for optimal recovery.</p>
        </div>
        {!showForm && (
          <button onClick={() => setShowForm(true)} className="btn-primary flex items-center gap-2 py-2.5 px-4 text-sm">
            <Plus className="w-4 h-4" /> Log Today
          </button>
        )}
      </div>

      {successMsg && (
        <div className="bg-green-500/10 border border-green-500/20 rounded-xl p-3 animate-fadeIn">
          <p className="text-green-400 text-sm">✓ {successMsg}</p>
        </div>
      )}

      {/* Recovery Summary (from latest) */}
      {latestSleep && !showForm && (
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-white font-semibold">Last Entry</h2>
            <p className="text-zinc-500 text-xs">{formatDate(latestSleep.date)}</p>
          </div>

          <RecoveryStatusBadge hours={latestSleep.hours} soreness={latestSleep.soreness} />

          <div className="grid grid-cols-2 gap-4">
            <div className="bg-zinc-800/50 rounded-xl p-4">
              <p className="text-zinc-500 text-xs mb-1">Sleep</p>
              <p className="text-white text-2xl font-bold">{latestSleep.hours}<span className="text-zinc-500 text-sm ml-1">hrs</span></p>
              <p className={`text-xs mt-0.5 ${SLEEP_QUALITY(latestSleep.hours).color}`}>
                {SLEEP_QUALITY(latestSleep.hours).label}
              </p>
            </div>
            <div className="bg-zinc-800/50 rounded-xl p-4">
              <p className="text-zinc-500 text-xs mb-1">Muscle Soreness</p>
              <p className={`text-2xl font-bold ${SORENESS_COLORS(latestSleep.soreness)}`}>
                {latestSleep.soreness}<span className="text-zinc-500 text-sm ml-0.5">/10</span>
              </p>
              <p className={`text-xs mt-0.5 ${SORENESS_COLORS(latestSleep.soreness)}`}>
                {SORENESS_LABELS[latestSleep.soreness]}
              </p>
            </div>
          </div>

        </div>
      )}

      {/* Log Form */}
      {showForm && (
        <form onSubmit={handleSubmit} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-6 animate-fadeInUp">
          <h2 className="text-lg font-semibold text-white">Log Recovery</h2>

          {/* Date */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-400">Date</label>
            <input
              type="date"
              value={form.date}
              max={todayStr}
              onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))}
              className="input-field"
            />
          </div>

          {/* Sleep hours */}
          <div className="space-y-3">
            <label className="text-sm font-medium text-zinc-400 flex items-center justify-between">
              <span className="flex items-center gap-2"><Moon className="w-4 h-4" /> Sleep Duration</span>
              <span className={`font-bold text-base ${SLEEP_QUALITY(form.hours).color}`}>
                {form.hours} hrs — {SLEEP_QUALITY(form.hours).label}
              </span>
            </label>
            <input
              type="range"
              min="0"
              max="12"
              step="0.5"
              value={form.hours}
              onChange={(e) => setForm((f) => ({ ...f, hours: parseFloat(e.target.value) }))}
              className="w-full accent-cyan-400 h-2 cursor-pointer"
            />
            <div className="flex justify-between text-xs text-zinc-600">
              <span>0 hrs</span>
              <span className="text-green-500">8 hrs optimal</span>
              <span>12 hrs</span>
            </div>
          </div>

          {/* Soreness */}
          <div className="space-y-3">
            <label className="text-sm font-medium text-zinc-400 flex items-center justify-between">
              <span>Muscle Soreness</span>
              <span className={`font-bold text-base ${SORENESS_COLORS(form.soreness)}`}>
                {form.soreness}/10 — {SORENESS_LABELS[form.soreness]}
              </span>
            </label>
            <input
              type="range"
              min="1"
              max="10"
              step="1"
              value={form.soreness}
              onChange={(e) => setForm((f) => ({ ...f, soreness: parseInt(e.target.value) }))}
              className="w-full accent-orange-400 h-2 cursor-pointer"
            />
            <div className="grid grid-cols-10 gap-0.5">
              {Array.from({ length: 10 }, (_, i) => i + 1).map((n) => (
                <div
                  key={n}
                  className={`h-1.5 rounded-full transition-colors ${
                    n <= form.soreness
                      ? n <= 3 ? 'bg-green-400' : n <= 6 ? 'bg-yellow-400' : n <= 8 ? 'bg-orange-400' : 'bg-red-400'
                      : 'bg-zinc-800'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Recovery Status Preview */}
          <RecoveryStatusBadge hours={form.hours} soreness={form.soreness} />

          {/* Notes */}
          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-400">Notes (optional)</label>
            <textarea
              value={form.notes}
              onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
              placeholder="Any injuries, stiffness areas, energy levels, or other notes..."
              rows={2}
              className="input-field resize-none"
            />
          </div>

          <div className="flex gap-3">
            <button type="submit" className="btn-primary flex-1">
              Log Recovery
            </button>
            {sleep.length > 0 && (
              <button type="button" onClick={() => setShowForm(false)} className="btn-secondary">
                Cancel
              </button>
            )}
          </div>
        </form>
      )}

      {/* Sleep History */}
      {sleep.length > 0 && (
        <div className="space-y-3">
          <h2 className="text-lg font-semibold text-white">Sleep History</h2>

          {/* Sleep chart (visual bars) */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
            <div className="flex items-end gap-2 h-24">
              {sleep.slice(0, 7).reverse().map((s) => {
                const pct = (s.hours / 10) * 100;
                const q = SLEEP_QUALITY(s.hours);
                return (
                  <div key={s.id} className="flex-1 flex flex-col items-center gap-1">
                    <div className="w-full bg-zinc-800 rounded-t-lg relative" style={{ height: '80px' }}>
                      <div
                        className={`absolute bottom-0 left-0 right-0 rounded-t-lg transition-all ${
                          s.hours >= 8 ? 'bg-green-400' : s.hours >= 6 ? 'bg-cyan-400' : 'bg-orange-400'
                        }`}
                        style={{ height: `${pct}%` }}
                      />
                    </div>
                    <p className="text-zinc-600 text-xs">{s.hours}h</p>
                  </div>
                );
              })}
            </div>
            <p className="text-zinc-600 text-xs mt-2 text-center">Last {Math.min(sleep.length, 7)} entries (oldest → newest)</p>
          </div>

          {/* List */}
          <div className="space-y-2">
            {sleep.slice(0, 7).map((s) => {
              const q = SLEEP_QUALITY(s.hours);
              return (
                <div key={s.id} className="bg-zinc-900/60 border border-zinc-800/60 rounded-xl p-4 flex items-center gap-4">
                  <div>
                    <p className="text-zinc-400 text-xs">{formatDate(s.date)}</p>
                  </div>
                  <div className="flex items-center gap-3 flex-1">
                    <div className="text-center">
                      <p className={`font-bold ${q.color}`}>{s.hours}h</p>
                      <p className={`text-xs ${q.color} opacity-70`}>{q.label}</p>
                    </div>
                    <div className="text-center">
                      <p className={`font-bold ${SORENESS_COLORS(s.soreness)}`}>{s.soreness}/10</p>
                      <p className="text-zinc-600 text-xs">soreness</p>
                    </div>
                  </div>
                  {s.notes && <p className="text-zinc-600 text-xs truncate max-w-[120px]">{s.notes}</p>}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {sleep.length === 0 && !showForm && (
        <div className="text-center py-12">
          <Moon className="w-12 h-12 text-zinc-700 mx-auto mb-3" />
          <p className="text-zinc-500">No recovery data yet. Start tracking your sleep!</p>
        </div>
      )}
    </div>
  );
}
