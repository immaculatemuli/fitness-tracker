import { useState } from 'react';
import { Dumbbell, Plus, Clock, Zap, FileText, Trash2, ChevronDown, ChevronUp } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { today, genId, estimateCalories, formatDate, WORKOUT_TYPE_COLORS, INTENSITY_COLORS } from '../../utils/helpers';

const WORKOUT_TYPES = [
  { id: 'cardio',      label: 'Cardio',      emoji: '🏃' },
  { id: 'strength',    label: 'Strength',    emoji: '💪' },
  { id: 'flexibility', label: 'Flexibility', emoji: '🧘' },
  { id: 'sports',      label: 'Sports',      emoji: '⚽' },
];

const INTENSITIES = [
  { id: 'easy',     label: 'Easy',     color: 'text-green-400',  bg: 'bg-green-400/10 border-green-400/30'  },
  { id: 'moderate', label: 'Moderate', color: 'text-yellow-400', bg: 'bg-yellow-400/10 border-yellow-400/30' },
  { id: 'hard',     label: 'Hard',     color: 'text-orange-400', bg: 'bg-orange-400/10 border-orange-400/30' },
  { id: 'max',      label: 'Max',      color: 'text-red-400',    bg: 'bg-red-400/10 border-red-400/30'    },
];

export default function WorkoutLogger({ setCurrentPage }) {
  const { state, dispatch } = useApp();
  const { workouts } = state;

  const [form, setForm] = useState({
    type: 'strength',
    duration: '',
    intensity: 'moderate',
    notes: '',
    date: today(),
  });
  const [expandedId, setExpandedId] = useState(null);
  const [successMsg, setSuccessMsg] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.duration || parseInt(form.duration) < 1) return;

    const calories = estimateCalories(parseInt(form.duration), form.intensity, form.type);
    const workout = {
      id: genId(),
      ...form,
      duration: parseInt(form.duration),
      caloriesBurned: calories,
      createdAt: new Date().toISOString(),
      aiFeedback: '',
    };

    dispatch({ type: 'ADD_WORKOUT', payload: workout });
    setSuccessMsg(`Workout logged! ~${calories} kcal burned.`);
    setTimeout(() => setSuccessMsg(''), 4000);

    // Reset form
    setForm({ type: 'strength', duration: '', intensity: 'moderate', notes: '', date: today() });
  };

  const deleteWorkout = (id) => {
    dispatch({ type: 'DELETE_WORKOUT', payload: id });
  };

  return (
    <div className="space-y-6 animate-fadeInUp">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white flex items-center gap-3">
          <Dumbbell className="w-8 h-8 text-cyan-400" />
          Log Workout
        </h1>
        <p className="text-zinc-500 mt-1">Record your training sessions.</p>
      </div>

      {/* Form */}
      <form onSubmit={handleSubmit} className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-6">
        {/* Workout Type */}
        <div className="space-y-3">
          <label className="text-sm font-medium text-zinc-400 flex items-center gap-2">
            <Dumbbell className="w-4 h-4" /> Workout Type
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {WORKOUT_TYPES.map(({ id, label, emoji }) => {
              const isSelected = form.type === id;
              const c = WORKOUT_TYPE_COLORS[id];
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setForm((f) => ({ ...f, type: id }))}
                  className={`flex items-center justify-center gap-2 py-3 px-4 rounded-xl border font-medium text-sm transition-all duration-150 ${
                    isSelected
                      ? `${c.bg} ${c.text} ${c.border}`
                      : 'bg-zinc-800 border-zinc-700 text-zinc-400 hover:border-zinc-600 hover:text-zinc-200'
                  }`}
                >
                  <span>{emoji}</span>
                  <span>{label}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Duration & Date row */}
        <div className="grid sm:grid-cols-2 gap-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-400 flex items-center gap-2">
              <Clock className="w-4 h-4" /> Duration (minutes)
            </label>
            <input
              type="number"
              min="1"
              max="600"
              value={form.duration}
              onChange={(e) => setForm((f) => ({ ...f, duration: e.target.value }))}
              placeholder="e.g. 45"
              className="input-field"
              required
            />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-400">Date</label>
            <input
              type="date"
              value={form.date}
              max={today()}
              onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))}
              className="input-field"
            />
          </div>
        </div>

        {/* Intensity */}
        <div className="space-y-3">
          <label className="text-sm font-medium text-zinc-400 flex items-center gap-2">
            <Zap className="w-4 h-4" /> Intensity
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
            {INTENSITIES.map(({ id, label, color, bg }) => (
              <button
                key={id}
                type="button"
                onClick={() => setForm((f) => ({ ...f, intensity: id }))}
                className={`py-3 px-4 rounded-xl border font-medium text-sm transition-all duration-150 ${
                  form.intensity === id ? `${bg} ${color}` : 'bg-zinc-800 border-zinc-700 text-zinc-400 hover:border-zinc-600 hover:text-zinc-200'
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Notes */}
        <div className="space-y-2">
          <label className="text-sm font-medium text-zinc-400 flex items-center gap-2">
            <FileText className="w-4 h-4" /> Notes <span className="text-zinc-600 font-normal">(optional)</span>
          </label>
          <textarea
            value={form.notes}
            onChange={(e) => setForm((f) => ({ ...f, notes: e.target.value }))}
            placeholder="How did it go? Any PRs, pain points, or highlights..."
            rows={3}
            className="input-field resize-none"
          />
        </div>

        {/* Calorie preview */}
        {form.duration && (
          <div className="flex items-center gap-2 text-zinc-500 text-sm">
            <Zap className="w-4 h-4 text-orange-400" />
            <span>
              Estimated burn: <strong className="text-orange-400">
                {estimateCalories(parseInt(form.duration) || 0, form.intensity, form.type).toLocaleString()} kcal
              </strong>
            </span>
          </div>
        )}

        <button type="submit" className="btn-primary w-full flex items-center justify-center gap-2" disabled={!form.duration}>
          <Plus className="w-5 h-5" />
          Log Workout
        </button>
      </form>

      {/* Success message */}
      {successMsg && (
        <div className="bg-green-500/10 border border-green-500/20 rounded-2xl p-4 animate-fadeIn">
          <p className="text-green-400 text-sm font-medium">✓ {successMsg}</p>
        </div>
      )}

      {/* Recent Workouts */}
      {workouts.length > 0 && (
        <div className="space-y-3">
          <h2 className="text-lg font-semibold text-white">Recent Workouts</h2>
          <div className="space-y-3">
            {workouts.slice(0, 10).map((w) => {
              const c = WORKOUT_TYPE_COLORS[w.type] || WORKOUT_TYPE_COLORS.cardio;
              const ic = INTENSITY_COLORS[w.intensity];
              const isExpanded = expandedId === w.id;

              return (
                <div key={w.id} className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden">
                  <div className="p-4 flex items-center gap-4">
                    {/* Type badge */}
                    <div className={`px-3 py-1.5 rounded-xl text-xs font-semibold border ${c.bg} ${c.text} ${c.border} flex-shrink-0`}>
                      {w.type.charAt(0).toUpperCase() + w.type.slice(1)}
                    </div>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-3 flex-wrap">
                        <span className="text-white font-medium text-sm">{w.duration} min</span>
                        <span className={`text-xs font-medium ${ic}`}>{w.intensity}</span>
                        <span className="text-zinc-500 text-xs">~{w.caloriesBurned} kcal</span>
                      </div>
                      <p className="text-zinc-500 text-xs mt-0.5">{formatDate(w.date)}</p>
                    </div>

                    {/* Actions */}
                    <div className="flex items-center gap-1 flex-shrink-0">
                      {w.notes && (
                        <button
                          onClick={() => setExpandedId(isExpanded ? null : w.id)}
                          className="p-2 rounded-lg hover:bg-zinc-800 text-zinc-400 hover:text-cyan-400 transition-colors"
                        >
                          {isExpanded ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
                        </button>
                      )}
                      <button
                        onClick={() => deleteWorkout(w.id)}
                        className="p-2 rounded-lg hover:bg-zinc-800 text-zinc-600 hover:text-red-400 transition-colors"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Notes preview */}
                  {w.notes && !isExpanded && (
                    <div className="px-4 pb-3">
                      <p className="text-zinc-500 text-xs truncate">{w.notes}</p>
                    </div>
                  )}

                  {/* Expanded notes */}
                  {isExpanded && w.notes && (
                    <div className="px-4 pb-4 border-t border-zinc-800 pt-3">
                      <p className="text-zinc-400 text-sm italic">"{w.notes}"</p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {workouts.length === 0 && (
        <div className="text-center py-12">
          <Dumbbell className="w-12 h-12 text-zinc-700 mx-auto mb-3" />
          <p className="text-zinc-500">No workouts logged yet. Start tracking!</p>
        </div>
      )}
    </div>
  );
}
