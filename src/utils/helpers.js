// ─── Date Utilities ──────────────────────────────────────────────────────────

export const today = () => new Date().toISOString().split('T')[0];

export const formatDate = (dateStr) => {
  if (!dateStr) return '';
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
};

export const formatDateShort = (dateStr) => {
  if (!dateStr) return '';
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
};

export const getDayName = (dateStr) => {
  if (!dateStr) return '';
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('en-US', { weekday: 'short' });
};

export const getFullDayName = (dateStr) => {
  const d = new Date(dateStr + 'T00:00:00');
  return d.toLocaleDateString('en-US', { weekday: 'long' });
};

export const getLast7Days = () => {
  const days = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    days.push(d.toISOString().split('T')[0]);
  }
  return days;
};

export const getLast30Days = () => {
  const days = [];
  for (let i = 29; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    days.push(d.toISOString().split('T')[0]);
  }
  return days;
};

export const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
};

export const formatTime = (isoString) => {
  return new Date(isoString).toLocaleTimeString('en-US', {
    hour: '2-digit',
    minute: '2-digit',
  });
};

// ─── ID Generator ─────────────────────────────────────────────────────────────

export const genId = () => `${Date.now()}_${Math.random().toString(36).substring(2, 9)}`;

// ─── Fitness Calculations ─────────────────────────────────────────────────────

const INTENSITY_RATES = { easy: 4, moderate: 7, hard: 10, max: 14 };
const TYPE_MULTIPLIERS = { cardio: 1.2, strength: 0.9, flexibility: 0.5, sports: 1.1 };

export const estimateCalories = (duration, intensity, type) => {
  const baseRate = INTENSITY_RATES[intensity] ?? 7;
  const typeMult = TYPE_MULTIPLIERS[type] ?? 1;
  return Math.round(duration * baseRate * typeMult);
};

export const getWorkoutStreak = (workouts) => {
  if (!workouts.length) return 0;
  const uniqueDates = [...new Set(workouts.map((w) => w.date))].sort().reverse();
  let streak = 0;
  const todayStr = today();
  const d = new Date();
  for (const dateStr of uniqueDates) {
    const expected = d.toISOString().split('T')[0];
    if (dateStr === expected || (streak === 0 && dateStr === todayStr)) {
      streak++;
      d.setDate(d.getDate() - 1);
    } else {
      break;
    }
  }
  return streak;
};

export const getWorkoutsThisWeek = (workouts) => {
  const days = getLast7Days();
  return workouts.filter((w) => days.includes(w.date)).length;
};

export const getTodayCaloriesBurned = (workouts) => {
  const t = today();
  return workouts
    .filter((w) => w.date === t)
    .reduce((sum, w) => sum + (w.caloriesBurned || 0), 0);
};

export const getTodayHydration = (hydration) => {
  return hydration.find((h) => h.date === today()) || { date: today(), glasses: 0 };
};

// ─── Number Formatting ────────────────────────────────────────────────────────

export const formatNumber = (n) => {
  if (n >= 1000) return `${(n / 1000).toFixed(1)}k`;
  return String(n);
};

export const clamp = (value, min, max) => Math.min(Math.max(value, min), max);

// ─── Motivational Quotes ──────────────────────────────────────────────────────

const QUOTES = [
  { quote: 'The only bad workout is the one that didn\'t happen.', author: 'Unknown' },
  { quote: 'Push yourself because no one else is going to do it for you.', author: 'Unknown' },
  { quote: 'Success isn\'t always about greatness. It\'s about consistency.', author: 'Dwayne Johnson' },
  { quote: 'Your body can stand almost anything. It\'s your mind that you have to convince.', author: 'Unknown' },
  { quote: 'Take care of your body. It\'s the only place you have to live.', author: 'Jim Rohn' },
  { quote: 'Exercise is king. Nutrition is queen. Together you\'ve got a kingdom.', author: 'Jack LaLanne' },
  { quote: 'The pain you feel today will be the strength you feel tomorrow.', author: 'Unknown' },
  { quote: 'Fitness is not about being better than someone else. It\'s about being better than you used to be.', author: 'Unknown' },
  { quote: 'Your health is an investment, not an expense.', author: 'Unknown' },
  { quote: 'Champions are made from something deep inside — desire, vision, will.', author: 'Muhammad Ali' },
  { quote: 'Don\'t count the days. Make the days count.', author: 'Muhammad Ali' },
  { quote: 'It never gets easier. You just get stronger.', author: 'Unknown' },
  { quote: 'Sweat is just fat crying.', author: 'Unknown' },
  { quote: 'You don\'t have to be extreme. Just be consistent.', author: 'Unknown' },
  { quote: 'A one-hour workout is 4% of your day. No excuses.', author: 'Unknown' },
];

export const getTodaysQuote = () => {
  const dayOfYear = Math.floor(
    (new Date() - new Date(new Date().getFullYear(), 0, 0)) / 86400000
  );
  return QUOTES[dayOfYear % QUOTES.length];
};

// ─── Workout Type Colors ──────────────────────────────────────────────────────

export const WORKOUT_TYPE_COLORS = {
  cardio: { bg: 'bg-orange-500/10', text: 'text-orange-400', border: 'border-orange-500/30' },
  strength: { bg: 'bg-blue-500/10', text: 'text-blue-400', border: 'border-blue-500/30' },
  flexibility: { bg: 'bg-purple-500/10', text: 'text-purple-400', border: 'border-purple-500/30' },
  sports: { bg: 'bg-green-500/10', text: 'text-green-400', border: 'border-green-500/30' },
};

export const INTENSITY_COLORS = {
  easy: 'text-green-400',
  moderate: 'text-yellow-400',
  hard: 'text-orange-400',
  max: 'text-red-400',
};

// ─── Local Storage ────────────────────────────────────────────────────────────

export const saveToStorage = (key, value) => {
  try {
    localStorage.setItem(key, JSON.stringify(value));
  } catch (e) {
    console.warn('localStorage save failed:', e);
  }
};

export const loadFromStorage = (key, fallback = null) => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : fallback;
  } catch (e) {
    console.warn('localStorage load failed:', e);
    return fallback;
  }
};
