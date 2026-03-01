import { useState } from 'react';
import {
  Flame, Dumbbell, Droplets, Footprints, TrendingUp,
  Quote, Zap, Plus, ChevronRight, Target, Trophy, Activity,
} from 'lucide-react';
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell,
} from 'recharts';
import { useApp } from '../../context/AppContext';
import StatCard from '../shared/StatCard';
import ProgressRing from '../shared/ProgressRing';
import {
  today, getGreeting, getLast7Days, getDayName, getTodaysQuote,
  getTodayCaloriesBurned, getTodayHydration, getWorkoutsThisWeek, getWorkoutStreak,
} from '../../utils/helpers';

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="bg-zinc-800 border border-zinc-700 rounded-xl px-3 py-2 shadow-xl">
        <p className="text-zinc-400 text-xs mb-1">{label}</p>
        <p className="text-cyan-400 font-semibold text-sm">{payload[0].value} workout{payload[0].value !== 1 ? 's' : ''}</p>
      </div>
    );
  }
  return null;
};

export default function Dashboard({ setCurrentPage }) {
  const { state, dispatch } = useApp();
  const { workouts, nutrition, hydration, steps, settings, profile, metrics } = state;

  const todayStr = today();
  const quote = getTodaysQuote();
  const greeting = getGreeting();
  const userName = settings.userName || 'Athlete';

  // ── Stats ─────────────────────────────────────────────────────────────────
  const caloriesBurned = getTodayCaloriesBurned(workouts);
  const todayHydration = getTodayHydration(hydration);
  const waterGoal = settings.dailyWaterGoal || 8;
  const workoutsThisWeek = getWorkoutsThisWeek(workouts);
  const streak = getWorkoutStreak(workouts);
  const todaySteps = steps.find((s) => s.date === todayStr)?.steps || 0;

  // ── Weekly chart data ──────────────────────────────────────────────────────
  const last7 = getLast7Days();
  const weeklyData = last7.map((d) => ({
    day: getDayName(d),
    workouts: workouts.filter((w) => w.date === d).length,
    isToday: d === todayStr,
  }));

  // ── Weekly goal progress ───────────────────────────────────────────────────
  const weeklyGoal = profile.daysPerWeek || 4;
  const weeklyPct = Math.round((workoutsThisWeek / weeklyGoal) * 100);

  // ── Today's nutrition totals ───────────────────────────────────────────────
  const todayNutrition = nutrition.filter((n) => n.date === todayStr);
  const totalCaloriesIn = todayNutrition.reduce((s, n) => s + (n.calories || 0), 0);
  const calorieGoal = settings.dailyCalorieGoal || 2000;

  // ── Steps input ────────────────────────────────────────────────────────────
  const [stepsInput, setStepsInput] = useState('');
  const [showStepsInput, setShowStepsInput] = useState(false);

  const logSteps = () => {
    const count = parseInt(stepsInput, 10);
    if (!count || count < 0) return;
    dispatch({ type: 'SET_STEPS', payload: { date: todayStr, steps: count } });
    setStepsInput('');
    setShowStepsInput(false);
  };

  // ── Recent activity ────────────────────────────────────────────────────────
  const recentActivity = [
    ...workouts.slice(0, 3).map((w) => ({
      key: w.id,
      icon: Dumbbell,
      color: 'text-blue-400',
      bg: 'bg-blue-400/10',
      text: `${w.type.charAt(0).toUpperCase() + w.type.slice(1)} workout — ${w.duration} min`,
      time: w.date,
    })),
  ].slice(0, 4);

  return (
    <div className="space-y-6 animate-fadeInUp">
      {/* ── Header ──────────────────────────────────────────────────────────── */}
      <div className="flex items-start justify-between">
        <div>
          <p className="text-zinc-500 text-sm font-medium">{greeting},</p>
          <h1 className="text-3xl font-bold text-white mt-0.5">{userName} 👋</h1>
          <p className="text-zinc-500 text-sm mt-1">
            {new Date().toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' })}
          </p>
        </div>
        {streak > 0 && (
          <div className="flex items-center gap-2 bg-orange-500/10 border border-orange-500/20 rounded-2xl px-4 py-2.5">
            <Flame className="w-5 h-5 text-orange-400" />
            <div>
              <p className="text-orange-400 font-bold text-lg leading-none">{streak}</p>
              <p className="text-orange-400/70 text-xs">day streak</p>
            </div>
          </div>
        )}
      </div>

      {/* ── Stat Cards ──────────────────────────────────────────────────────── */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 stagger">
        <StatCard
          icon={Flame}
          label="Calories Burned"
          value={caloriesBurned.toLocaleString()}
          unit="kcal"
          sub="Today"
          color="orange"
          className="animate-fadeInUp"
        />
        <StatCard
          icon={Dumbbell}
          label="Workouts"
          value={workoutsThisWeek}
          unit={`/ ${weeklyGoal}`}
          sub="This week"
          color="blue"
          className="animate-fadeInUp"
        />
        <StatCard
          icon={Droplets}
          label="Water Intake"
          value={todayHydration.glasses}
          unit={`/ ${waterGoal} glasses`}
          sub="Today"
          color="cyan"
          onClick={() => setCurrentPage('hydration')}
          className="animate-fadeInUp"
        />
        <StatCard
          icon={Footprints}
          label="Steps"
          value={todaySteps.toLocaleString() || '—'}
          sub={todaySteps ? `${Math.round((todaySteps / (settings.dailyStepGoal || 10000)) * 100)}% of goal` : 'Tap to log'}
          color="green"
          onClick={() => setShowStepsInput(!showStepsInput)}
          className="animate-fadeInUp"
        />
      </div>

      {/* Steps quick input */}
      {showStepsInput && (
        <div className="flex gap-2 animate-fadeIn">
          <input
            type="number"
            value={stepsInput}
            onChange={(e) => setStepsInput(e.target.value)}
            placeholder="Enter step count..."
            className="input-field flex-1"
            onKeyDown={(e) => e.key === 'Enter' && logSteps()}
            autoFocus
          />
          <button onClick={logSteps} className="btn-primary px-4 py-2 text-sm">Log</button>
          <button onClick={() => setShowStepsInput(false)} className="btn-secondary px-4 py-2 text-sm">Cancel</button>
        </div>
      )}

      {/* ── Chart + Ring Row ─────────────────────────────────────────────────── */}
      <div className="grid lg:grid-cols-3 gap-4">
        {/* Weekly consistency bar chart */}
        <div className="lg:col-span-2 bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-white font-semibold">Weekly Consistency</h2>
              <p className="text-zinc-500 text-xs mt-0.5">Workouts per day — last 7 days</p>
            </div>
            <Activity className="w-5 h-5 text-zinc-600" />
          </div>
          <ResponsiveContainer width="100%" height={160}>
            <BarChart data={weeklyData} barSize={28}>
              <XAxis
                dataKey="day"
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#71717a', fontSize: 12 }}
              />
              <YAxis hide />
              <Tooltip content={<CustomTooltip />} cursor={{ fill: 'rgba(255,255,255,0.03)' }} />
              <Bar dataKey="workouts" radius={[6, 6, 0, 0]}>
                {weeklyData.map((entry, i) => (
                  <Cell
                    key={i}
                    fill={entry.isToday ? '#06b6d4' : entry.workouts > 0 ? '#1e3a5f' : '#27272a'}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Weekly goal ring */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6 flex flex-col items-center justify-center gap-4">
          <div>
            <h2 className="text-white font-semibold text-center">Weekly Goal</h2>
            <p className="text-zinc-500 text-xs text-center mt-0.5">{workoutsThisWeek} of {weeklyGoal} days</p>
          </div>
          <ProgressRing
            progress={weeklyPct}
            size={130}
            strokeWidth={10}
            color="#06b6d4"
            value={`${weeklyPct}%`}
            label="done"
            sublabel={weeklyPct >= 100 ? '🎉 Goal met!' : `${weeklyGoal - workoutsThisWeek} left`}
          />
          {weeklyPct >= 100 && (
            <div className="flex items-center gap-1.5 text-green-400 text-xs font-medium">
              <Trophy className="w-4 h-4" />
              Weekly goal achieved!
            </div>
          )}
        </div>
      </div>

      {/* ── Calorie Balance + Quote Row ──────────────────────────────────────── */}
      <div className="grid lg:grid-cols-2 gap-4">
        {/* Calorie balance */}
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-white font-semibold">Today's Calories</h2>
            <Target className="w-5 h-5 text-zinc-600" />
          </div>
          <div className="space-y-4">
            <div className="flex justify-between items-end">
              <div>
                <p className="text-zinc-500 text-xs uppercase tracking-wide">Consumed</p>
                <p className="text-2xl font-bold text-white">{totalCaloriesIn.toLocaleString()}</p>
              </div>
              <div className="text-right">
                <p className="text-zinc-500 text-xs uppercase tracking-wide">Burned</p>
                <p className="text-2xl font-bold text-orange-400">{caloriesBurned.toLocaleString()}</p>
              </div>
              <div className="text-right">
                <p className="text-zinc-500 text-xs uppercase tracking-wide">Net</p>
                <p className={`text-2xl font-bold ${totalCaloriesIn - caloriesBurned > calorieGoal ? 'text-red-400' : 'text-green-400'}`}>
                  {(totalCaloriesIn - caloriesBurned).toLocaleString()}
                </p>
              </div>
            </div>
            <div className="w-full bg-zinc-800 rounded-full h-2">
              <div
                className="h-2 rounded-full bg-gradient-to-r from-cyan-500 to-blue-600 transition-all duration-500"
                style={{ width: `${Math.min((totalCaloriesIn / calorieGoal) * 100, 100)}%` }}
              />
            </div>
            <p className="text-zinc-500 text-xs">{calorieGoal.toLocaleString()} kcal daily goal</p>
          </div>
        </div>

        {/* Quote */}
        <div className="bg-gradient-to-br from-zinc-900 to-zinc-900/80 border border-zinc-800 rounded-2xl p-6 flex flex-col justify-between">
          <Quote className="w-7 h-7 text-cyan-500/40" />
          <div>
            <p className="text-white font-medium text-lg leading-relaxed mt-4">
              "{quote.quote}"
            </p>
            <p className="text-zinc-500 text-sm mt-3">— {quote.author}</p>
          </div>
        </div>
      </div>

      {/* ── Quick Actions ────────────────────────────────────────────────────── */}
      <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
        <h2 className="text-white font-semibold mb-4">Quick Actions</h2>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {[
            { label: 'Log Workout', icon: Dumbbell,   page: 'workout',   gradient: 'from-blue-600 to-blue-700' },
            { label: 'Log Meal',    icon: Flame,       page: 'nutrition', gradient: 'from-orange-600 to-orange-700' },
            { label: 'Add Water',   icon: Droplets,    page: 'hydration', gradient: 'from-cyan-600 to-cyan-700' },
            { label: 'AI Coach',    icon: Zap,         page: 'coach',     gradient: 'from-purple-600 to-purple-700' },
          ].map(({ label, icon: Icon, page, gradient }) => (
            <button
              key={page}
              onClick={() => setCurrentPage(page)}
              className={`flex flex-col items-center gap-2.5 p-4 rounded-2xl bg-gradient-to-br ${gradient} hover:brightness-110 active:scale-95 transition-all duration-150 group`}
            >
              <Icon className="w-6 h-6 text-white" />
              <span className="text-white text-xs font-semibold">{label}</span>
            </button>
          ))}
        </div>
      </div>

      {/* ── Recent Activity ──────────────────────────────────────────────────── */}
      {recentActivity.length > 0 && (
        <div className="bg-zinc-900 border border-zinc-800 rounded-2xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-white font-semibold">Recent Activity</h2>
            <button
              onClick={() => setCurrentPage('workout')}
              className="text-cyan-400 text-xs hover:text-cyan-300 transition-colors flex items-center gap-1"
            >
              View all <ChevronRight className="w-3 h-3" />
            </button>
          </div>
          <div className="space-y-3">
            {recentActivity.map((item) => (
              <div key={item.key} className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-lg ${item.bg} flex items-center justify-center flex-shrink-0`}>
                  <item.icon className={`w-4 h-4 ${item.color}`} />
                </div>
                <p className="text-zinc-300 text-sm flex-1">{item.text}</p>
                <p className="text-zinc-600 text-xs">{item.time}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
