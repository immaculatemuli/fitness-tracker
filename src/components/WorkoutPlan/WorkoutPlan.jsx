import { useState } from 'react';
import { ClipboardList, ChevronDown, ChevronUp } from 'lucide-react';
import { useApp } from '../../context/AppContext';

const GOALS = [
  { id: 'lose_weight',       label: 'Lose Weight',       emoji: '🔥' },
  { id: 'build_muscle',      label: 'Build Muscle',      emoji: '💪' },
  { id: 'improve_endurance', label: 'Improve Endurance', emoji: '🏃' },
  { id: 'general_fitness',   label: 'General Fitness',   emoji: '⚡' },
  { id: 'sport_performance', label: 'Sport Performance', emoji: '🏆' },
];

const LEVELS = [
  { id: 'beginner',     label: 'Beginner',     desc: 'Just starting out'     },
  { id: 'intermediate', label: 'Intermediate', desc: '6+ months experience'  },
  { id: 'advanced',     label: 'Advanced',     desc: '2+ years experience'   },
];

const EQUIPMENT = [
  { id: 'none',          label: 'No Equipment',   emoji: '🏠' },
  { id: 'minimal',       label: 'Minimal',        emoji: '🎽' },
  { id: 'home_gym',      label: 'Home Gym',       emoji: '🏋️' },
  { id: 'full_gym',      label: 'Full Gym',       emoji: '💪' },
];

const DAYS_OPTIONS = [2, 3, 4, 5, 6];

function PlanDisplay({ plan }) {
  const [expandedDay, setExpandedDay] = useState(null);

  // Parse the plan into day sections
  const sections = plan.split(/(?=DAY \d+:)/gi).filter(Boolean);

  if (sections.length <= 1) {
    // Fallback: just render as formatted text
    return (
      <div className="bg-zinc-800/50 rounded-xl p-5">
        <pre className="text-zinc-300 text-sm leading-relaxed whitespace-pre-wrap font-sans">{plan}</pre>
      </div>
    );
  }

  return (
    <div className="space-y-3">
      {sections.map((section, i) => {
        const lines = section.trim().split('\n');
        const header = lines[0];
        const body = lines.slice(1).join('\n').trim();
        const isExpanded = expandedDay === i;
        const isRestDay = header.toLowerCase().includes('rest');

        return (
          <div
            key={i}
            className={`border rounded-2xl overflow-hidden transition-all duration-200 ${
              isRestDay ? 'border-zinc-700/50 bg-zinc-900/50' : 'border-zinc-800 bg-zinc-900'
            }`}
          >
            <button
              className="w-full flex items-center justify-between p-4 text-left hover:bg-zinc-800/30 transition-colors"
              onClick={() => setExpandedDay(isExpanded ? null : i)}
            >
              <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold ${
                  isRestDay ? 'bg-zinc-800 text-zinc-500' : 'bg-cyan-500/20 text-cyan-400'
                }`}>
                  {i + 1}
                </div>
                <p className={`font-semibold text-sm ${isRestDay ? 'text-zinc-500' : 'text-white'}`}>
                  {header.replace(/^DAY \d+:\s*/i, '')}
                </p>
              </div>
              {!isRestDay && (
                isExpanded ? <ChevronUp className="w-4 h-4 text-zinc-500" /> : <ChevronDown className="w-4 h-4 text-zinc-500" />
              )}
            </button>
            {isExpanded && body && (
              <div className="px-4 pb-4 border-t border-zinc-800">
                <pre className="text-zinc-300 text-sm leading-relaxed whitespace-pre-wrap font-sans mt-3">{body}</pre>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

export default function WorkoutPlan({ setCurrentPage }) {
  const { state } = useApp();
  const { workoutPlan } = state;

  return (
    <div className="space-y-6 animate-fadeInUp">
      {/* Header */}
      <div>
        <h1 className="text-3xl font-bold text-white flex items-center gap-3">
          <ClipboardList className="w-8 h-8 text-cyan-400" />
          Workout Plan
        </h1>
        <p className="text-zinc-500 mt-1">Your saved workout plan.</p>
      </div>

      {/* Saved Plan */}
      {workoutPlan && (
        <div className="space-y-4 animate-fadeInUp">
          <PlanDisplay plan={workoutPlan.plan} />
        </div>
      )}

      {/* Empty state */}
      {!workoutPlan && (
        <div className="text-center py-16">
          <ClipboardList className="w-14 h-14 text-zinc-700 mx-auto mb-4" />
          <p className="text-zinc-400 font-medium">No plan generated yet</p>
          <p className="text-zinc-600 text-sm mt-1">Fill in your details above to get started.</p>
        </div>
      )}
    </div>
  );
}
