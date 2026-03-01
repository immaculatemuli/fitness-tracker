import { createContext, useContext, useReducer, useEffect } from 'react';

// ─── Initial State ─────────────────────────────────────────────────────────────

const initialState = {
  settings: {
    userName: '',
    dailyWaterGoal: 8,
    dailyCalorieGoal: 2000,
    dailyStepGoal: 10000,
  },
  profile: {
    goal: 'build_muscle',
    fitnessLevel: 'intermediate',
    equipment: 'full_gym',
    daysPerWeek: 4,
    weight: '',
    height: '',
    age: '',
  },
  // Each workout: { id, date, type, duration, intensity, notes, caloriesBurned, aiFeedback, createdAt }
  workouts: [],
  // Each nutrition entry: { id, date, description, calories, protein, carbs, fat, fiber, aiFeedback, createdAt }
  nutrition: [],
  // Each metric: { id, date, weight, waist, chest, hips, bodyFat, notes, aiFeedback }
  metrics: [],
  // Each hydration day: { date, glasses }
  hydration: [],
  // Each sleep log: { id, date, hours, soreness, notes, aiFeedback, createdAt }
  sleep: [],
  // Steps per day: { date, steps }
  steps: [],
  // Generated workout plan
  workoutPlan: null,
};

// ─── Reducer ──────────────────────────────────────────────────────────────────

function reducer(state, action) {
  switch (action.type) {
    case 'LOAD':
      return { ...initialState, ...action.payload };

    case 'SET_SETTINGS':
      return { ...state, settings: { ...state.settings, ...action.payload } };

    case 'SET_PROFILE':
      return { ...state, profile: { ...state.profile, ...action.payload } };

    case 'ADD_WORKOUT':
      return { ...state, workouts: [action.payload, ...state.workouts] };

    case 'UPDATE_WORKOUT':
      return {
        ...state,
        workouts: state.workouts.map((w) =>
          w.id === action.payload.id ? action.payload : w
        ),
      };

    case 'DELETE_WORKOUT':
      return {
        ...state,
        workouts: state.workouts.filter((w) => w.id !== action.payload),
      };

    case 'ADD_NUTRITION':
      return { ...state, nutrition: [action.payload, ...state.nutrition] };

    case 'UPDATE_NUTRITION':
      return {
        ...state,
        nutrition: state.nutrition.map((n) =>
          n.id === action.payload.id ? action.payload : n
        ),
      };

    case 'DELETE_NUTRITION':
      return {
        ...state,
        nutrition: state.nutrition.filter((n) => n.id !== action.payload),
      };

    case 'ADD_METRIC':
      return { ...state, metrics: [action.payload, ...state.metrics] };

    case 'UPDATE_METRIC':
      return {
        ...state,
        metrics: state.metrics.map((m) =>
          m.id === action.payload.id ? action.payload : m
        ),
      };

    case 'SET_HYDRATION': {
      const exists = state.hydration.find((h) => h.date === action.payload.date);
      if (exists) {
        return {
          ...state,
          hydration: state.hydration.map((h) =>
            h.date === action.payload.date ? action.payload : h
          ),
        };
      }
      return { ...state, hydration: [action.payload, ...state.hydration] };
    }

    case 'ADD_SLEEP':
      return { ...state, sleep: [action.payload, ...state.sleep] };

    case 'UPDATE_SLEEP':
      return {
        ...state,
        sleep: state.sleep.map((s) =>
          s.id === action.payload.id ? action.payload : s
        ),
      };

    case 'SET_STEPS': {
      const exists = state.steps.find((s) => s.date === action.payload.date);
      if (exists) {
        return {
          ...state,
          steps: state.steps.map((s) =>
            s.date === action.payload.date ? action.payload : s
          ),
        };
      }
      return { ...state, steps: [action.payload, ...state.steps] };
    }

    case 'SET_WORKOUT_PLAN':
      return { ...state, workoutPlan: action.payload };

    case 'CLEAR_ALL':
      return { ...initialState };

    default:
      return state;
  }
}

// ─── Context ──────────────────────────────────────────────────────────────────

const AppContext = createContext(null);

const STORAGE_KEY = 'fitai_state_v2';

export function AppProvider({ children }) {
  const [state, dispatch] = useReducer(reducer, initialState);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        dispatch({ type: 'LOAD', payload: parsed });
      }
    } catch (e) {
      console.warn('Failed to load saved state:', e);
    }
  }, []);

  // Persist to localStorage on every state change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn('Failed to save state:', e);
    }
  }, [state]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used within AppProvider');
  return ctx;
}
