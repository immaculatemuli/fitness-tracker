import { useState } from 'react';
import { Apple, Plus, Trash2, BarChart2, Flame } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { today, genId, formatDate } from '../../utils/helpers';

const MACRO_COLORS = {
  protein: { color: 'bg-blue-500',   text: 'text-blue-400',   label: 'Protein'       },
  carbs:   { color: 'bg-orange-500', text: 'text-orange-400', label: 'Carbohydrates' },
  fat:     { color: 'bg-yellow-500', text: 'text-yellow-400', label: 'Fat'           },
  fiber:   { color: 'bg-green-500',  text: 'text-green-400',  label: 'Fiber'         },
};

function MacroBar({ label, value, total, color, textColor }) {
  const pct = total > 0 ? (value / total) * 100 : 0;
  return (
    <div className="space-y-1">
      <div className="flex justify-between text-xs">
        <span className={`font-medium ${textColor}`}>{label}</span>
        <span className="text-zinc-400">{Math.round(value)}g</span>
      </div>
      <div className="h-1.5 bg-zinc-800 rounded-full overflow-hidden">
        <div className={`h-full ${color} rounded-full transition-all duration-500`} style={{ width: `${Math.min(pct, 100)}%` }} />
      </div>
    </div>
  );
}

function MealCard({ meal, onDelete }) {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-4 group">
      <div className="flex items-start justify-between gap-3">
        <div className="flex-1 min-w-0">
          <p className="text-white text-sm font-medium leading-snug">{meal.description}</p>
          <div className="flex items-center gap-3 mt-2 flex-wrap">
            <span className="flex items-center gap-1 text-orange-400 text-xs font-semibold">
              <Flame className="w-3 h-3" />
              {meal.calories} kcal
            </span>
            <span className="text-zinc-500 text-xs">P: {meal.protein}g</span>
            <span className="text-zinc-500 text-xs">C: {meal.carbs}g</span>
            <span className="text-zinc-500 text-xs">F: {meal.fat}g</span>
          </div>
          {meal.note && <p className="text-zinc-600 text-xs mt-1.5 italic">{meal.note}</p>}
        </div>
        <button
          onClick={onDelete}
          className="p-1.5 rounded-lg opacity-0 group-hover:opacity-100 hover:bg-zinc-800 text-zinc-600 hover:text-red-400 transition-all"
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}

const EMPTY_FORM = { description: '', calories: '', protein: '', carbs: '', fat: '', fiber: '' };

export default function Nutrition({ setCurrentPage }) {
  const { state, dispatch } = useApp();
  const { nutrition, settings } = state;

  const todayStr = today();
  const todayMeals = nutrition.filter((n) => n.date === todayStr);

  const totals = todayMeals.reduce(
    (acc, m) => ({
      calories: acc.calories + (m.calories || 0),
      protein:  acc.protein  + (m.protein  || 0),
      carbs:    acc.carbs    + (m.carbs    || 0),
      fat:      acc.fat      + (m.fat      || 0),
      fiber:    acc.fiber    + (m.fiber    || 0),
    }),
    { calories: 0, protein: 0, carbs: 0, fat: 0, fiber: 0 }
  );

  const calorieGoal = settings.dailyCalorieGoal || 2000;
  const caloriePct = Math.min((totals.calories / calorieGoal) * 100, 100);

  const [form, setForm] = useState(EMPTY_FORM);

  const setField = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const logMeal = () => {
    if (!form.description.trim()) return;
    const entry = {
      id: genId(),
      date: todayStr,
      description: form.description.trim(),
      calories: parseFloat(form.calories) || 0,
      protein:  parseFloat(form.protein)  || 0,
      carbs:    parseFloat(form.carbs)    || 0,
      fat:      parseFloat(form.fat)      || 0,
      fiber:    parseFloat(form.fiber)    || 0,
      createdAt: new Date().toISOString(),
    };
    dispatch({ type: 'ADD_NUTRITION', payload: entry });
    setForm(EMPTY_FORM);
  };

  const deleteEntry = (id) => dispatch({ type: 'DELETE_NUTRITION', payload: id });

  return (
    <div className="space-y-6 animate-fadeInUp">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white flex items-center gap-3">
          <Apple className="w-8 h-8 text-green-400" />
          Nutrition Tracker
        </h1>
        <p className="text-zinc-500 mt-1">Log your meals and track daily calories.</p>
      </div>

      {/* Daily Summary */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
        <div className="flex items-center justify-between mb-5">
          <h2 className="text-lg font-semibold text-white">Today's Totals</h2>
          <BarChart2 className="w-5 h-5 text-zinc-600" />
        </div>

        {/* Calorie progress */}
        <div className="mb-5">
          <div className="flex justify-between items-end mb-2">
            <div>
              <p className="text-4xl font-bold text-white">{Math.round(totals.calories).toLocaleString()}</p>
              <p className="text-zinc-500 text-sm">of {calorieGoal.toLocaleString()} kcal goal</p>
            </div>
            <div className="text-right">
              <p className={`text-2xl font-bold ${calorieGoal - totals.calories >= 0 ? 'text-green-400' : 'text-red-400'}`}>
                {Math.abs(Math.round(calorieGoal - totals.calories)).toLocaleString()}
              </p>
              <p className="text-zinc-500 text-sm">{calorieGoal - totals.calories >= 0 ? 'remaining' : 'over goal'}</p>
            </div>
          </div>
          <div className="w-full bg-zinc-800 rounded-full h-3 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-500 ${caloriePct >= 100 ? 'bg-gradient-to-r from-orange-500 to-red-500' : 'bg-gradient-to-r from-green-500 to-cyan-500'}`}
              style={{ width: `${caloriePct}%` }}
            />
          </div>
        </div>

        {/* Macros */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          {Object.entries(MACRO_COLORS).map(([key, { color, text, label }]) => (
            <div key={key} className="space-y-1">
              <p className={`text-xs font-medium ${text}`}>{label}</p>
              <p className="text-white text-xl font-bold">{Math.round(totals[key])}<span className="text-zinc-500 text-xs font-normal">g</span></p>
              <div className="h-1 bg-zinc-800 rounded-full overflow-hidden">
                <div className={`h-full ${color} rounded-full transition-all duration-500`} style={{ width: `${Math.min((totals[key] / 100) * 50, 100)}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Meal Input */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 space-y-4">
        <h2 className="text-lg font-semibold text-white">Log a Meal</h2>

        <div className="space-y-2">
          <label className="text-sm font-medium text-zinc-400">Meal description</label>
          <input
            type="text"
            value={form.description}
            onChange={setField('description')}
            placeholder="e.g. Ugali, sukuma wiki, grilled chicken..."
            className="input-field"
            onKeyDown={(e) => { if (e.key === 'Enter') logMeal(); }}
          />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
          {[
            { field: 'calories', label: 'Calories', unit: 'kcal', placeholder: '0' },
            { field: 'protein',  label: 'Protein',  unit: 'g',    placeholder: '0' },
            { field: 'carbs',    label: 'Carbs',    unit: 'g',    placeholder: '0' },
            { field: 'fat',      label: 'Fat',      unit: 'g',    placeholder: '0' },
            { field: 'fiber',    label: 'Fiber',    unit: 'g',    placeholder: '0' },
          ].map(({ field, label, unit, placeholder }) => (
            <div key={field} className="space-y-1">
              <label className="text-xs font-medium text-zinc-500">{label} <span className="text-zinc-700">({unit})</span></label>
              <input
                type="number"
                min="0"
                step="0.1"
                value={form[field]}
                onChange={setField(field)}
                placeholder={placeholder}
                className="input-field py-2 text-sm"
              />
            </div>
          ))}
        </div>

        <button
          onClick={logMeal}
          disabled={!form.description.trim()}
          className="btn-primary flex items-center gap-2"
        >
          <Plus className="w-4 h-4" />
          Log Meal
        </button>
      </div>

      {/* Today's Meals */}
      {todayMeals.length > 0 && (
        <div className="space-y-3">
          <h2 className="text-lg font-semibold text-white">Today's Meals</h2>

          {todayMeals.map((meal) => (
            <MealCard key={meal.id} meal={meal} onDelete={() => deleteEntry(meal.id)} />
          ))}
        </div>
      )}

      {/* Past entries (other days) */}
      {(() => {
        const pastEntries = nutrition.filter((n) => n.date !== todayStr);
        if (pastEntries.length === 0) return null;

        const byDate = pastEntries.reduce((acc, n) => {
          if (!acc[n.date]) acc[n.date] = [];
          acc[n.date].push(n);
          return acc;
        }, {});

        const dates = Object.keys(byDate).sort().reverse().slice(0, 7);

        return (
          <div className="space-y-3">
            <h2 className="text-lg font-semibold text-white text-zinc-400 font-normal text-base">Past Entries</h2>
            {dates.map((date) => {
              const dayMeals = byDate[date];
              const dayCalories = dayMeals.reduce((s, m) => s + (m.calories || 0), 0);
              return (
                <div key={date} className="bg-zinc-900/60 border border-zinc-800/60 rounded-2xl p-4">
                  <div className="flex items-center justify-between mb-2">
                    <p className="text-zinc-400 text-sm font-medium">{formatDate(date)}</p>
                    <p className="text-orange-400 text-sm font-semibold">{Math.round(dayCalories)} kcal</p>
                  </div>
                  <div className="space-y-1">
                    {dayMeals.map((m) => (
                      <p key={m.id} className="text-zinc-500 text-xs truncate">• {m.description}</p>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        );
      })()}

      {nutrition.length === 0 && (
        <div className="text-center py-12">
          <Apple className="w-12 h-12 text-zinc-700 mx-auto mb-3" />
          <p className="text-zinc-500">No meals logged yet. Start tracking your nutrition!</p>
        </div>
      )}
    </div>
  );
}
