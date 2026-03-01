import { useState } from 'react';
import {
  LayoutDashboard, Dumbbell, ClipboardList, Apple, TrendingUp,
  Droplets, Moon, Settings, Zap, Menu, X, ChevronRight,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';

const NAV_ITEMS = [
  { id: 'dashboard',  icon: LayoutDashboard, label: 'Dashboard',     desc: 'Daily overview'       },
  { id: 'workout',    icon: Dumbbell,         label: 'Log Workout',   desc: 'Track sessions'       },
  { id: 'plan',       icon: ClipboardList,    label: 'Workout Plan',  desc: 'Weekly workout plans' },
  { id: 'nutrition',  icon: Apple,            label: 'Nutrition',     desc: 'Track meals & macros' },
  { id: 'progress',   icon: TrendingUp,       label: 'Progress',      desc: 'Body metrics'         },
  { id: 'hydration',  icon: Droplets,         label: 'Hydration',     desc: 'Water intake'         },
  { id: 'recovery',   icon: Moon,             label: 'Recovery',      desc: 'Sleep & soreness'     },
  { id: 'settings',   icon: Settings,         label: 'Settings',      desc: 'Profile & goals'      },
];

export default function Navigation({ currentPage, setCurrentPage }) {
  const { state } = useApp();
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleNav = (id) => {
    setCurrentPage(id);
    setMobileOpen(false);
  };

  return (
    <>
      {/* ── Desktop Sidebar ─────────────────────────────────────────── */}
      <aside className="hidden lg:flex flex-col fixed left-0 top-0 h-screen w-64 bg-zinc-950 border-r border-zinc-800/60 z-40">
        {/* Brand */}
        <div className="px-6 py-6 border-b border-zinc-800/60">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center shadow-lg">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-white font-bold text-lg leading-none">FitAI</h1>
              <p className="text-zinc-500 text-xs mt-0.5">Your AI fitness coach</p>
            </div>
          </div>
        </div>

        {/* Nav items */}
        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-0.5">
          {NAV_ITEMS.map(({ id, icon: Icon, label, desc }) => {
            const isActive = currentPage === id;
            return (
              <button
                key={id}
                onClick={() => handleNav(id)}
                className={`
                  w-full flex items-center gap-3 px-3 py-3 rounded-xl text-left transition-all duration-150 group
                  ${isActive
                    ? 'bg-gradient-to-r from-cyan-500/20 to-blue-600/10 border border-cyan-500/20 text-cyan-400'
                    : 'text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/60'
                  }
                `}
              >
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center flex-shrink-0 transition-colors ${
                  isActive ? 'bg-cyan-500/20' : 'bg-zinc-800 group-hover:bg-zinc-700'
                }`}>
                  <Icon className={`w-4 h-4 ${isActive ? 'text-cyan-400' : 'text-zinc-400 group-hover:text-zinc-200'}`} />
                </div>
                <div className="min-w-0">
                  <p className={`text-sm font-medium leading-none ${isActive ? 'text-cyan-400' : ''}`}>{label}</p>
                  <p className="text-xs text-zinc-600 mt-0.5 truncate">{desc}</p>
                </div>
                {isActive && <ChevronRight className="w-4 h-4 ml-auto text-cyan-400/60 flex-shrink-0" />}
              </button>
            );
          })}
        </nav>

        {/* Footer */}
        <div className="px-5 py-4 border-t border-zinc-800/60">
          {state.settings.userName && (
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white text-sm font-bold flex-shrink-0">
                {state.settings.userName.charAt(0).toUpperCase()}
              </div>
              <div className="min-w-0">
                <p className="text-sm font-medium text-zinc-200 truncate">{state.settings.userName}</p>
                <p className="text-xs text-zinc-500 capitalize truncate">{state.profile.goal.replace('_', ' ')}</p>
              </div>
            </div>
          )}
        </div>
      </aside>

      {/* ── Mobile Header ────────────────────────────────────────────── */}
      <header className="lg:hidden fixed top-0 left-0 right-0 z-40 bg-zinc-950/95 backdrop-blur border-b border-zinc-800/60">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <span className="text-white font-bold text-base">FitAI</span>
          </div>
          <button
            onClick={() => setMobileOpen(true)}
            className="w-9 h-9 flex items-center justify-center rounded-xl bg-zinc-800 text-zinc-400 hover:text-zinc-200 hover:bg-zinc-700 transition-colors"
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* ── Mobile Drawer ────────────────────────────────────────────── */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-sm"
            onClick={() => setMobileOpen(false)}
          />
          {/* Drawer */}
          <div className="relative w-72 max-w-[85vw] h-full bg-zinc-950 border-r border-zinc-800 flex flex-col animate-slideInLeft">
            {/* Header */}
            <div className="flex items-center justify-between px-5 py-5 border-b border-zinc-800">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center">
                  <Zap className="w-4 h-4 text-white" />
                </div>
                <span className="text-white font-bold">FitAI</span>
              </div>
              <button
                onClick={() => setMobileOpen(false)}
                className="w-8 h-8 flex items-center justify-center rounded-lg bg-zinc-800 text-zinc-400"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Nav items */}
            <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-0.5">
              {NAV_ITEMS.map(({ id, icon: Icon, label }) => {
                const isActive = currentPage === id;
                return (
                  <button
                    key={id}
                    onClick={() => handleNav(id)}
                    className={`w-full flex items-center gap-3 px-3 py-3.5 rounded-xl text-left transition-all ${
                      isActive
                        ? 'bg-gradient-to-r from-cyan-500/20 to-blue-600/10 border border-cyan-500/20'
                        : 'hover:bg-zinc-800'
                    }`}
                  >
                    <Icon className={`w-5 h-5 ${isActive ? 'text-cyan-400' : 'text-zinc-400'}`} />
                    <span className={`text-sm font-medium ${isActive ? 'text-cyan-400' : 'text-zinc-300'}`}>
                      {label}
                    </span>
                  </button>
                );
              })}
            </nav>
          </div>
        </div>
      )}
    </>
  );
}
