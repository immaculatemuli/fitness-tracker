import { useState } from 'react';
import { Settings as SettingsIcon, User, Target, Sliders, Trash2, CheckCircle, Save } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const GOALS = [
  { id: 'lose_weight',       label: 'Lose Weight'       },
  { id: 'build_muscle',      label: 'Build Muscle'      },
  { id: 'improve_endurance', label: 'Improve Endurance' },
  { id: 'general_fitness',   label: 'General Fitness'   },
  { id: 'sport_performance', label: 'Sport Performance' },
];

const FITNESS_LEVELS = [
  { id: 'beginner',     label: 'Beginner'     },
  { id: 'intermediate', label: 'Intermediate' },
  { id: 'advanced',     label: 'Advanced'     },
];

const EQUIPMENT_OPTS = [
  { id: 'none',      label: 'No Equipment' },
  { id: 'minimal',   label: 'Minimal'      },
  { id: 'home_gym',  label: 'Home Gym'     },
  { id: 'full_gym',  label: 'Full Gym'     },
];

function Section({ title, icon: Icon, children }) {
  return (
    <div className="bg-zinc-900 border border-zinc-800 rounded-2xl overflow-hidden">
      <div className="px-6 py-4 border-b border-zinc-800 flex items-center gap-3">
        <Icon className="w-5 h-5 text-zinc-400" />
        <h2 className="text-white font-semibold">{title}</h2>
      </div>
      <div className="p-6 space-y-4">
        {children}
      </div>
    </div>
  );
}

function RadioGroup({ options, value, onChange }) {
  return (
    <div className="flex flex-wrap gap-2">
      {options.map((opt) => (
        <button
          key={opt.id}
          type="button"
          onClick={() => onChange(opt.id)}
          className={`px-4 py-2 rounded-xl border text-sm font-medium transition-all ${
            value === opt.id
              ? 'bg-cyan-500/15 border-cyan-500/40 text-cyan-400'
              : 'bg-zinc-800 border-zinc-700 text-zinc-400 hover:border-zinc-600 hover:text-zinc-200'
          }`}
        >
          {opt.label}
        </button>
      ))}
    </div>
  );
}

export default function Settings() {
  const { state, dispatch } = useApp();
  const { settings, profile } = state;

  const [localSettings, setLocalSettings] = useState({ ...settings });
  const [localProfile, setLocalProfile] = useState({ ...profile });
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [showClearConfirm, setShowClearConfirm] = useState(false);

  const handleSave = () => {
    dispatch({ type: 'SET_SETTINGS', payload: localSettings });
    dispatch({ type: 'SET_PROFILE', payload: localProfile });
    setSaveSuccess(true);
    setTimeout(() => setSaveSuccess(false), 3000);
  };

  const handleClearAll = () => {
    dispatch({ type: 'CLEAR_ALL' });
    setShowClearConfirm(false);
    setLocalSettings({ userName: '', dailyWaterGoal: 8, dailyCalorieGoal: 2000, dailyStepGoal: 10000 });
    setLocalProfile({ goal: 'build_muscle', fitnessLevel: 'intermediate', equipment: 'full_gym', daysPerWeek: 4, weight: '', height: '', age: '' });
  };

  return (
    <div className="space-y-6 animate-fadeInUp">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white flex items-center gap-3">
          <SettingsIcon className="w-8 h-8 text-zinc-400" />
          Settings
        </h1>
        <p className="text-zinc-500 mt-1">Configure your profile and goals.</p>
      </div>

      {/* User Profile */}
      <Section title="Your Profile" icon={User}>
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-400">Name</label>
            <input
              type="text"
              value={localSettings.userName}
              onChange={(e) => setLocalSettings((s) => ({ ...s, userName: e.target.value }))}
              placeholder="Your name"
              className="input-field"
            />
          </div>

          <div className="grid sm:grid-cols-3 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-400">Age</label>
              <input
                type="number"
                min="13"
                max="120"
                value={localProfile.age}
                onChange={(e) => setLocalProfile((p) => ({ ...p, age: e.target.value }))}
                placeholder="e.g. 28"
                className="input-field"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-400">Height (cm)</label>
              <input
                type="number"
                min="100"
                max="250"
                value={localProfile.height}
                onChange={(e) => setLocalProfile((p) => ({ ...p, height: e.target.value }))}
                placeholder="e.g. 175"
                className="input-field"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-400">Weight (kg)</label>
              <input
                type="number"
                min="20"
                max="500"
                step="0.1"
                value={localProfile.weight}
                onChange={(e) => setLocalProfile((p) => ({ ...p, weight: e.target.value }))}
                placeholder="e.g. 75"
                className="input-field"
              />
            </div>
          </div>
        </div>
      </Section>

      {/* Fitness Goals */}
      <Section title="Fitness Goals" icon={Target}>
        <div className="space-y-4">
          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-400">Primary Goal</label>
            <RadioGroup options={GOALS} value={localProfile.goal} onChange={(v) => setLocalProfile((p) => ({ ...p, goal: v }))} />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-400">Fitness Level</label>
            <RadioGroup options={FITNESS_LEVELS} value={localProfile.fitnessLevel} onChange={(v) => setLocalProfile((p) => ({ ...p, fitnessLevel: v }))} />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-400">Available Equipment</label>
            <RadioGroup options={EQUIPMENT_OPTS} value={localProfile.equipment} onChange={(v) => setLocalProfile((p) => ({ ...p, equipment: v }))} />
          </div>
          <div className="space-y-2">
            <label className="text-sm font-medium text-zinc-400">Workout Days Per Week</label>
            <div className="flex gap-2">
              {[2, 3, 4, 5, 6, 7].map((d) => (
                <button
                  key={d}
                  type="button"
                  onClick={() => setLocalProfile((p) => ({ ...p, daysPerWeek: d }))}
                  className={`w-11 h-11 rounded-xl border font-bold text-sm transition-all ${
                    localProfile.daysPerWeek === d
                      ? 'bg-cyan-500/15 border-cyan-500/40 text-cyan-400'
                      : 'bg-zinc-800 border-zinc-700 text-zinc-400 hover:border-zinc-600'
                  }`}
                >
                  {d}
                </button>
              ))}
            </div>
          </div>
        </div>
      </Section>

      {/* Daily Goals */}
      <Section title="Daily Goals" icon={Sliders}>
        <div className="space-y-4">
          <div className="grid sm:grid-cols-3 gap-4">
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-400">Calorie Goal (kcal)</label>
              <input
                type="number"
                min="1000"
                max="6000"
                step="50"
                value={localSettings.dailyCalorieGoal}
                onChange={(e) => setLocalSettings((s) => ({ ...s, dailyCalorieGoal: parseInt(e.target.value) }))}
                className="input-field"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-400">Water Goal (glasses)</label>
              <input
                type="number"
                min="4"
                max="20"
                value={localSettings.dailyWaterGoal}
                onChange={(e) => setLocalSettings((s) => ({ ...s, dailyWaterGoal: parseInt(e.target.value) }))}
                className="input-field"
              />
            </div>
            <div className="space-y-2">
              <label className="text-sm font-medium text-zinc-400">Step Goal</label>
              <input
                type="number"
                min="1000"
                max="50000"
                step="500"
                value={localSettings.dailyStepGoal}
                onChange={(e) => setLocalSettings((s) => ({ ...s, dailyStepGoal: parseInt(e.target.value) }))}
                className="input-field"
              />
            </div>
          </div>
        </div>
      </Section>

      {/* Save button */}
      {saveSuccess ? (
        <div className="flex items-center justify-center gap-2 py-3 bg-green-500/10 border border-green-500/20 rounded-2xl animate-fadeIn">
          <CheckCircle className="w-5 h-5 text-green-400" />
          <p className="text-green-400 font-medium">Settings saved!</p>
        </div>
      ) : (
        <button onClick={handleSave} className="btn-primary w-full flex items-center justify-center gap-2">
          <Save className="w-5 h-5" />
          Save Settings
        </button>
      )}

      {/* Danger Zone */}
      <div className="bg-red-500/5 border border-red-500/20 rounded-2xl overflow-hidden">
        <div className="px-6 py-4 border-b border-red-500/10">
          <h2 className="text-red-400 font-semibold">Danger Zone</h2>
        </div>
        <div className="p-6 space-y-3">
          <p className="text-zinc-400 text-sm">
            Clear all your fitness data. This cannot be undone.
          </p>
          {showClearConfirm ? (
            <div className="space-y-3">
              <p className="text-red-400 text-sm font-medium">Are you sure? All workouts, meals, metrics, and chat history will be deleted.</p>
              <div className="flex gap-3">
                <button onClick={handleClearAll} className="flex-1 py-3 rounded-xl bg-red-500 text-white font-semibold hover:bg-red-400 transition-colors text-sm">
                  Yes, delete everything
                </button>
                <button onClick={() => setShowClearConfirm(false)} className="flex-1 btn-secondary text-sm">
                  Cancel
                </button>
              </div>
            </div>
          ) : (
            <button
              onClick={() => setShowClearConfirm(true)}
              className="flex items-center gap-2 px-5 py-3 rounded-xl border border-red-500/30 text-red-400 hover:bg-red-500/10 transition-colors text-sm font-medium"
            >
              <Trash2 className="w-4 h-4" />
              Clear All Data
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
