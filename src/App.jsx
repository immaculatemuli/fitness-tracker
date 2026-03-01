import { useState } from 'react';
import { AppProvider } from './context/AppContext';
import Navigation from './components/Navigation/Navigation';
import Dashboard from './components/Dashboard/Dashboard';
import WorkoutLogger from './components/WorkoutLogger/WorkoutLogger';
import WorkoutPlan from './components/WorkoutPlan/WorkoutPlan';
import Nutrition from './components/Nutrition/Nutrition';
import Progress from './components/Progress/Progress';
import Hydration from './components/Hydration/Hydration';
import Recovery from './components/Recovery/Recovery';
import Settings from './components/Settings/Settings';

function MainApp() {
  const [currentPage, setCurrentPage] = useState('dashboard');

  const renderPage = () => {
    const props = { setCurrentPage };
    switch (currentPage) {
      case 'dashboard':  return <Dashboard {...props} />;
      case 'workout':    return <WorkoutLogger {...props} />;
      case 'plan':       return <WorkoutPlan {...props} />;
      case 'nutrition':  return <Nutrition {...props} />;
      case 'progress':   return <Progress {...props} />;
      case 'hydration':  return <Hydration {...props} />;
      case 'recovery':   return <Recovery {...props} />;
      case 'settings':   return <Settings {...props} />;
      default:           return <Dashboard {...props} />;
    }
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-white">
      <Navigation currentPage={currentPage} setCurrentPage={setCurrentPage} />

      {/* Main content area: offset for desktop sidebar, top bar on mobile */}
      <main className="lg:ml-64 pt-14 lg:pt-0 min-h-screen">
        <div className="max-w-5xl mx-auto px-4 lg:px-8 py-6 lg:py-8">
          {renderPage()}
        </div>
      </main>
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <MainApp />
    </AppProvider>
  );
}
