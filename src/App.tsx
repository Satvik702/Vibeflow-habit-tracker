import { useState, useEffect } from 'react';
import { type ViewType, Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { MetricsGrid } from './components/MetricsGrid';
import { DailyChecklist } from './components/DailyChecklist';
import { QuickCreator } from './components/QuickCreator';
import { Reflection } from './components/Reflection';
import { VibeCoach } from './components/VibeCoach';
import { HabitsLogView } from './components/HabitsLogView';
import { AnalyticsView } from './components/AnalyticsView';
import { SettingsView } from './components/SettingsView';
import type { Habit, HabitLog, ReflectionLog, UserSettings } from './types';
import { AnimatePresence, motion } from 'framer-motion';

// Helper to get formatted string for Date e.g. YYYY-MM-DD
const getDateStr = (d: Date) => {
  const year = d.getFullYear();
  const month = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};

const defaultHabits: Habit[] = [
  { id: 'h1', name: '💧 Hydrate (8 glasses)', category: 'Health', createdAt: new Date().toISOString() },
  { id: 'h2', name: '📚 Read 10 mins', category: 'Mind', createdAt: new Date().toISOString() },
  { id: 'h3', name: '🧘 Meditate', category: 'Mind', createdAt: new Date().toISOString() },
  { id: 'h4', name: '🏋️ Exercise / Workout', category: 'Health', createdAt: new Date().toISOString() },
  { id: 'h5', name: '💻 Code / Work Focus', category: 'Work', createdAt: new Date().toISOString() }
];

const getPastDateStr = (daysAgo: number) => {
  const d = new Date();
  d.setDate(d.getDate() - daysAgo);
  return getDateStr(d);
};

const defaultLogs: HabitLog = {
  [getPastDateStr(3)]: { h1: true, h3: true },
  [getPastDateStr(2)]: { h1: true, h2: true },
  [getPastDateStr(1)]: { h1: true, h4: true }
};

const defaultReflections: ReflectionLog = {
  [getPastDateStr(1)]: "Did well yesterday with my workouts and drinking water. Kept the meditation session short. Looking forward to coding today."
};

const defaultSettings: UserSettings = {
  userName: 'Champion',
  theme: 'dark',
  enableVoice: true,
  reminderTime: '08:00'
};

function App() {
  const [currentView, setCurrentView] = useState<ViewType>('dashboard');
  
  // State variables with lazy initialization from localStorage
  const [habits, setHabits] = useState<Habit[]>(() => {
    const saved = localStorage.getItem('vflow_habits');
    return saved ? JSON.parse(saved) : defaultHabits;
  });

  const [logs, setLogs] = useState<HabitLog>(() => {
    const saved = localStorage.getItem('vflow_logs');
    return saved ? JSON.parse(saved) : defaultLogs;
  });

  const [reflections, setReflections] = useState<ReflectionLog>(() => {
    const saved = localStorage.getItem('vflow_reflections');
    return saved ? JSON.parse(saved) : defaultReflections;
  });

  const [settings, setSettings] = useState<UserSettings>(() => {
    const saved = localStorage.getItem('vflow_settings');
    return saved ? JSON.parse(saved) : defaultSettings;
  });

  // Sync to local storage
  useEffect(() => {
    localStorage.setItem('vflow_habits', JSON.stringify(habits));
  }, [habits]);

  useEffect(() => {
    localStorage.setItem('vflow_logs', JSON.stringify(logs));
  }, [logs]);

  useEffect(() => {
    localStorage.setItem('vflow_reflections', JSON.stringify(reflections));
  }, [reflections]);

  useEffect(() => {
    localStorage.setItem('vflow_settings', JSON.stringify(settings));
  }, [settings]);

  // Manage Theme (Add/remove dark class)
  useEffect(() => {
    const root = window.document.documentElement;
    if (settings.theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [settings.theme]);

  // Calculations for Today's Metrics
  const todayStr = getDateStr(new Date());
  const todayLogs = logs[todayStr] || {};
  
  const completedCount = habits.filter(h => !!todayLogs[h.id]).length;
  const pendingCount = habits.length - completedCount;
  
  const completionRate = habits.length === 0 
    ? 0 
    : Math.round((completedCount / habits.length) * 100);

  // Streak Calculation
  const calculateStreak = () => {
    if (habits.length === 0) return 0;
    
    let streakCount = 0;
    const checkDate = new Date();
    
    // Check if today has at least one completion
    const tStr = getDateStr(checkDate);
    const tLogs = logs[tStr] || {};
    const hasCompletedToday = habits.some(h => !!tLogs[h.id]);
    
    // If today is incomplete, check yesterday. If yesterday is also incomplete, streak is broken (0).
    if (!hasCompletedToday) {
      checkDate.setDate(checkDate.getDate() - 1);
      const yStr = getDateStr(checkDate);
      const yLogs = logs[yStr] || {};
      const hasCompletedYesterday = habits.some(h => !!yLogs[h.id]);
      if (!hasCompletedYesterday) {
        return 0;
      }
    }
    
    // Track backwards
    while (true) {
      const dStr = getDateStr(checkDate);
      const dLogs = logs[dStr] || {};
      const hasCompleted = habits.some(h => !!dLogs[h.id]);
      
      if (hasCompleted) {
        streakCount++;
        checkDate.setDate(checkDate.getDate() - 1);
      } else {
        break;
      }
    }
    
    return streakCount;
  };

  const streak = calculateStreak();

  // Handlers
  const handleToggleHabit = (habitId: string) => {
    setLogs((prev) => {
      const todayLogs = prev[todayStr] || {};
      return {
        ...prev,
        [todayStr]: {
          ...todayLogs,
          [habitId]: !todayLogs[habitId]
        }
      };
    });
  };

  const handleToggleHabitForDate = (dateStr: string, habitId: string) => {
    setLogs((prev) => {
      const dateLogs = prev[dateStr] || {};
      return {
        ...prev,
        [dateStr]: {
          ...dateLogs,
          [habitId]: !dateLogs[habitId]
        }
      };
    });
  };

  const handleAddHabit = (name: string, category: string) => {
    const newHabit: Habit = {
      id: `h-${Date.now()}`,
      name,
      category,
      createdAt: new Date().toISOString()
    };
    setHabits((prev) => [...prev, newHabit]);
  };

  const handleDeleteHabit = (habitId: string) => {
    if (window.confirm('Are you sure you want to delete this habit? All past log history for it will be archived.')) {
      setHabits((prev) => prev.filter(h => h.id !== habitId));
    }
  };

  const handleSaveReflection = (noteText: string) => {
    setReflections((prev) => ({
      ...prev,
      [todayStr]: noteText
    }));
  };

  const handleClearData = () => {
    localStorage.removeItem('vflow_habits');
    localStorage.removeItem('vflow_logs');
    localStorage.removeItem('vflow_reflections');
    localStorage.removeItem('vflow_settings');
    
    setHabits([]);
    setLogs({});
    setReflections({});
    setSettings(defaultSettings);
    setCurrentView('dashboard');
  };

  const handleResetStarters = () => {
    setHabits((prev) => {
      // Find missing default habits and prepend/append
      const existingNames = new Set(prev.map(h => h.name.toLowerCase()));
      const startersToAdd = defaultHabits.filter(dh => !existingNames.has(dh.name.toLowerCase()));
      return [...prev, ...startersToAdd];
    });
  };

  return (
    <div className="flex min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-800 dark:text-slate-200 transition-colors duration-300">
      {/* Sidebar Navigation */}
      <Sidebar currentView={currentView} onViewChange={setCurrentView} />

      {/* Main Panel Content Area */}
      <div className="flex-1 flex flex-col min-w-0 pb-20 md:pb-0">
        <Header
          userName={settings.userName}
          theme={settings.theme}
          onThemeToggle={() =>
            setSettings((prev) => ({
              ...prev,
              theme: prev.theme === 'dark' ? 'light' : 'dark'
            }))
          }
        />

        <main className="flex-1 p-6 md:p-8 max-w-7xl w-full mx-auto overflow-y-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentView}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.2 }}
            >
              {currentView === 'dashboard' && (
                <div className="space-y-6">
                  {/* Glancing Metrics Grid */}
                  <MetricsGrid
                    completionRate={completionRate}
                    streak={streak}
                    pendingCount={pendingCount}
                  />

                  {/* Widgets Layout Split */}
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <div className="space-y-6">
                      <DailyChecklist
                        habits={habits}
                        logs={todayLogs}
                        onToggleHabit={handleToggleHabit}
                        onDeleteHabit={handleDeleteHabit}
                      />
                      <QuickCreator onAddHabit={handleAddHabit} />
                    </div>
                    
                    <div className="space-y-6">
                      <Reflection
                        note={reflections[todayStr] || ''}
                        onSaveNote={handleSaveReflection}
                      />
                      <VibeCoach
                        enableVoice={settings.enableVoice}
                        onVoiceToggle={() =>
                          setSettings((prev) => ({
                            ...prev,
                            enableVoice: !prev.enableVoice
                          }))
                        }
                      />
                    </div>
                  </div>
                </div>
              )}

              {currentView === 'logs' && (
                <HabitsLogView
                  habits={habits}
                  logs={logs}
                  onToggleHabitForDate={handleToggleHabitForDate}
                />
              )}

              {currentView === 'analytics' && (
                <AnalyticsView habits={habits} logs={logs} />
              )}

              {currentView === 'settings' && (
                <SettingsView
                  settings={settings}
                  onUpdateSettings={setSettings}
                  onClearData={handleClearData}
                  onResetStarters={handleResetStarters}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>
    </div>
  );
}

export default App;
