import { useState } from 'react';
import { Droplets, Plus, Minus, Target } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { useApp } from '../../context/AppContext';
import { today, getLast7Days, getDayName, getTodayHydration } from '../../utils/helpers';

const QUICK_AMOUNTS = [1, 2, 3];

function WaterVisual({ current, goal }) {
  const pct = Math.min((current / goal) * 100, 100);
  const isMet = current >= goal;

  return (
    <div className="relative flex flex-col items-center gap-4">
      {/* Big number */}
      <div className="text-center">
        <p className="text-7xl font-black text-white">{current}</p>
        <p className="text-zinc-500 text-sm">of {goal} glasses</p>
      </div>

      {/* Water fill visualization */}
      <div className="relative w-32 h-48 rounded-3xl bg-zinc-800 border border-zinc-700 overflow-hidden">
        {/* Wave */}
        <div
          className="absolute bottom-0 left-0 right-0 transition-all duration-700 ease-out"
          style={{ height: `${pct}%` }}
        >
          <div className="absolute inset-0 bg-gradient-to-t from-cyan-600 to-cyan-400 opacity-90" />
          {/* Wave SVG */}
          <svg
            className="absolute -top-3 left-0 w-[200%] h-6"
            viewBox="0 0 400 24"
            xmlns="http://www.w3.org/2000/svg"
            style={{ animation: 'waveAnim 2s linear infinite' }}
          >
            <path d="M0,12 C50,24 100,0 150,12 C200,24 250,0 300,12 C350,24 400,0 400,12 L400,24 L0,24 Z" fill="#06b6d4" opacity="0.6" />
          </svg>
        </div>

        {/* Percentage text */}
        <div className="absolute inset-0 flex items-center justify-center">
          <p className={`font-bold text-xl ${pct > 50 ? 'text-white' : 'text-cyan-400'}`}>
            {Math.round(pct)}%
          </p>
        </div>
      </div>

      {isMet && (
        <p className="text-green-400 text-sm font-semibold">🎉 Daily goal reached!</p>
      )}

      <style>{`
        @keyframes waveAnim {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
      `}</style>
    </div>
  );
}

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-zinc-800 border border-zinc-700 rounded-xl px-3 py-2">
        <p className="text-zinc-400 text-xs">{label}</p>
        <p className="text-cyan-400 font-semibold text-sm">{payload[0].value} glasses</p>
      </div>
    );
  }
  return null;
};

export default function Hydration({ setCurrentPage }) {
  const { state, dispatch } = useApp();
  const { hydration, settings } = state;

  const todayStr = today();
  const todayHydration = getTodayHydration(hydration);
  const waterGoal = settings.dailyWaterGoal || 8;
  const current = todayHydration.glasses || 0;

  const [customAmount, setCustomAmount] = useState('');

  const updateGlasses = (delta) => {
    const newVal = Math.max(0, current + delta);
    dispatch({
      type: 'SET_HYDRATION',
      payload: { date: todayStr, glasses: newVal },
    });
  };

  const addCustom = () => {
    const amount = parseFloat(customAmount);
    if (!amount || amount <= 0) return;
    updateGlasses(amount);
    setCustomAmount('');
  };

  // Weekly chart
  const last7 = getLast7Days();
  const weeklyData = last7.map((d) => {
    const entry = hydration.find((h) => h.date === d);
    return {
      day: getDayName(d),
      glasses: entry?.glasses || 0,
      isToday: d === todayStr,
    };
  });

  return (
    <div className="space-y-6 animate-fadeInUp">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white flex items-center gap-3">
          <Droplets className="w-8 h-8 text-cyan-400" />
          Hydration Tracker
        </h1>
        <p className="text-zinc-500 mt-1">Stay hydrated for better performance and recovery.</p>
      </div>

      <div className="grid lg:grid-cols-2 gap-6">
        {/* Left: Water visual + controls */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 flex flex-col items-center gap-6">
          <WaterVisual current={current} goal={waterGoal} />

          {/* Quick add buttons */}
          <div className="flex items-center gap-3 w-full">
            <button
              onClick={() => updateGlasses(-1)}
              disabled={current === 0}
              className="w-12 h-12 rounded-xl border border-zinc-700 bg-zinc-800 text-zinc-300 hover:bg-zinc-700 hover:text-white disabled:opacity-30 disabled:cursor-not-allowed transition-all flex items-center justify-center"
            >
              <Minus className="w-5 h-5" />
            </button>

            <div className="flex-1 flex gap-2">
              {QUICK_AMOUNTS.map((n) => (
                <button
                  key={n}
                  onClick={() => updateGlasses(n)}
                  className="flex-1 py-3 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-600/10 border border-cyan-500/20 text-cyan-400 font-semibold text-sm hover:from-cyan-500/30 hover:to-blue-600/20 transition-all active:scale-95"
                >
                  +{n}
                </button>
              ))}
            </div>

            <button
              onClick={() => updateGlasses(1)}
              className="w-12 h-12 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 text-white hover:from-cyan-400 hover:to-blue-500 transition-all flex items-center justify-center hover:scale-105 active:scale-95"
            >
              <Plus className="w-5 h-5" />
            </button>
          </div>

          {/* Custom amount */}
          <div className="flex gap-2 w-full">
            <input
              type="number"
              step="0.5"
              min="0.5"
              value={customAmount}
              onChange={(e) => setCustomAmount(e.target.value)}
              placeholder="Custom amount..."
              className="input-field flex-1 py-2"
              onKeyDown={(e) => e.key === 'Enter' && addCustom()}
            />
            <button onClick={addCustom} disabled={!customAmount} className="btn-secondary py-2 px-4 text-sm">
              Add
            </button>
          </div>

          {/* Goal setting */}
          <div className="w-full flex items-center gap-3 bg-zinc-800/50 rounded-xl p-3">
            <Target className="w-4 h-4 text-zinc-500 flex-shrink-0" />
            <span className="text-zinc-400 text-sm flex-1">Daily goal</span>
            <div className="flex items-center gap-2">
              <button
                onClick={() => dispatch({ type: 'SET_SETTINGS', payload: { dailyWaterGoal: Math.max(1, waterGoal - 1) } })}
                className="w-7 h-7 rounded-lg bg-zinc-700 text-zinc-300 hover:bg-zinc-600 flex items-center justify-center text-sm font-bold"
              >
                −
              </button>
              <span className="text-white font-bold text-sm w-8 text-center">{waterGoal}</span>
              <button
                onClick={() => dispatch({ type: 'SET_SETTINGS', payload: { dailyWaterGoal: Math.min(20, waterGoal + 1) } })}
                className="w-7 h-7 rounded-lg bg-zinc-700 text-zinc-300 hover:bg-zinc-600 flex items-center justify-center text-sm font-bold"
              >
                +
              </button>
            </div>
          </div>
        </div>

        {/* Right: Weekly chart + AI tip */}
        <div className="space-y-4">
          {/* Weekly chart */}
          <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-5">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-white font-semibold">Weekly Overview</h2>
            </div>
            <ResponsiveContainer width="100%" height={160}>
              <BarChart data={weeklyData} barSize={28}>
                <XAxis dataKey="day" axisLine={false} tickLine={false} tick={{ fill: '#71717a', fontSize: 11 }} />
                <YAxis hide domain={[0, Math.max(waterGoal + 2, 10)]} />
                <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.03)' }} />
                {/* Goal reference line */}
                <Bar dataKey="glasses" radius={[5, 5, 0, 0]}>
                  {weeklyData.map((entry, i) => (
                    <Cell
                      key={i}
                      fill={
                        entry.glasses >= waterGoal
                          ? '#06b6d4'
                          : entry.isToday
                          ? '#164e63'
                          : '#1e293b'
                      }
                    />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
            <div className="flex items-center gap-2 mt-2">
              <div className="w-3 h-3 rounded-sm bg-cyan-500" />
              <p className="text-zinc-600 text-xs">Goal reached</p>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
              <p className="text-zinc-500 text-xs mb-1">This week avg</p>
              <p className="text-white text-xl font-bold">
                {(weeklyData.reduce((s, d) => s + d.glasses, 0) / 7).toFixed(1)}
                <span className="text-zinc-500 text-xs ml-1">glasses/day</span>
              </p>
            </div>
            <div className="bg-zinc-900 border border-zinc-800 rounded-xl p-4">
              <p className="text-zinc-500 text-xs mb-1">Goal hit</p>
              <p className="text-white text-xl font-bold">
                {weeklyData.filter((d) => d.glasses >= waterGoal).length}
                <span className="text-zinc-500 text-xs ml-1">/ 7 days</span>
              </p>
            </div>
          </div>

          {/* Hydration tips */}
          <div className="bg-zinc-900/60 border border-zinc-800/60 rounded-2xl p-5">
            <p className="text-zinc-400 text-xs font-semibold uppercase tracking-wide mb-3">Hydration Tips</p>
            <ul className="space-y-2 text-zinc-500 text-sm">
              <li className="flex items-start gap-2"><span className="text-cyan-400 mt-0.5">•</span> Drink a glass of water right when you wake up</li>
              <li className="flex items-start gap-2"><span className="text-cyan-400 mt-0.5">•</span> Add extra glasses on workout days (+2–3 glasses)</li>
              <li className="flex items-start gap-2"><span className="text-cyan-400 mt-0.5">•</span> Set reminders every 1–2 hours during the day</li>
              <li className="flex items-start gap-2"><span className="text-cyan-400 mt-0.5">•</span> Check urine color — pale yellow means well hydrated</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
