import { Check, X, Calendar } from 'lucide-react';
import type { Habit, HabitLog } from '../types';
import { motion } from 'framer-motion';

interface HabitsLogViewProps {
  habits: Habit[];
  logs: HabitLog;
  onToggleHabitForDate: (dateStr: string, habitId: string) => void;
}

export const HabitsLogView: React.FC<HabitsLogViewProps> = ({
  habits,
  logs,
  onToggleHabitForDate
}) => {
  // Generate the last 7 dates
  const getLast7Days = () => {
    const dates = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      
      // format YYYY-MM-DD
      const year = d.getFullYear();
      const month = String(d.getMonth() + 1).padStart(2, '0');
      const day = String(d.getDate()).padStart(2, '0');
      const dateStr = `${year}-${month}-${day}`;
      
      // Label formatting
      const weekday = d.toLocaleDateString('en-US', { weekday: 'short' });
      const dayLabel = d.toLocaleDateString('en-US', { day: 'numeric', month: 'short' });
      const isToday = i === 0;

      dates.push({ dateStr, weekday, dayLabel, isToday });
    }
    return dates;
  };

  const days = getLast7Days();

  const getCompletionStatsForDate = (dateStr: string) => {
    if (habits.length === 0) return { completed: 0, total: 0, percent: 0 };
    const dateLogs = logs[dateStr] || {};
    const completed = habits.filter(h => !!dateLogs[h.id]).length;
    return {
      completed,
      total: habits.length,
      percent: Math.round((completed / habits.length) * 105) > 100 
        ? 100 
        : Math.round((completed / habits.length) * 100)
    };
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      className="space-y-6"
    >
      <div>
        <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
          Habits Log History
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Review and log completions for the past week.
        </p>
      </div>

      {habits.length === 0 ? (
        <div className="rounded-2xl glass-panel p-10 text-center border-2 border-dashed border-slate-200 dark:border-slate-800">
          <Calendar className="h-10 w-10 text-slate-300 dark:text-slate-700 mx-auto mb-3" />
          <h3 className="text-md font-bold text-slate-700 dark:text-slate-350">No habits to show log history</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-sm mx-auto">
            Go back to the Dashboard and add some habits to view log history.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 xl:grid-cols-7 gap-4">
          {days.map(({ dateStr, weekday, dayLabel, isToday }) => {
            const stats = getCompletionStatsForDate(dateStr);
            const dateLogs = logs[dateStr] || {};

            return (
              <motion.div
                key={dateStr}
                whileHover={{ y: -2 }}
                className={`rounded-2xl glass-panel border p-4.5 flex flex-col justify-between h-[340px] shadow-sm relative ${
                  isToday 
                    ? 'border-indigo-500/30 ring-1 ring-indigo-500/10 bg-indigo-500/[0.01] dark:bg-indigo-500/[0.02]' 
                    : 'border-slate-200/50 dark:border-slate-800/60'
                }`}
              >
                {isToday && (
                  <span className="absolute top-3 right-3 text-[9px] font-extrabold bg-indigo-500 text-white px-2 py-0.5 rounded-full uppercase tracking-wider">
                    Today
                  </span>
                )}

                <div>
                  {/* Day Header */}
                  <div>
                    <h3 className="text-sm font-extrabold text-slate-900 dark:text-white uppercase tracking-wider">
                      {weekday}
                    </h3>
                    <p className="text-xs text-slate-400 dark:text-slate-500 font-medium mt-0.5">
                      {dayLabel}
                    </p>
                  </div>

                  {/* Completion Rate Pill */}
                  <div className="mt-3 flex items-center gap-1.5">
                    <div className="w-full bg-slate-100 dark:bg-slate-800 h-1.5 rounded-full overflow-hidden">
                      <div 
                        className="h-full bg-gradient-to-r from-emerald-500 to-indigo-500 transition-all duration-300"
                        style={{ width: `${stats.percent}%` }}
                      />
                    </div>
                    <span className="text-[10px] font-extrabold text-slate-500 dark:text-slate-400 w-8 text-right">
                      {stats.percent}%
                    </span>
                  </div>

                  {/* Habit checklist for this day */}
                  <div className="mt-5 space-y-2.5 overflow-y-auto max-h-[190px] pr-0.5">
                    {habits.map((habit) => {
                      const completed = !!dateLogs[habit.id];

                      return (
                        <button
                          key={habit.id}
                          onClick={() => onToggleHabitForDate(dateStr, habit.id)}
                          className={`w-full flex items-center justify-between p-2 rounded-xl text-left border text-xs font-semibold transition-all ${
                            completed
                              ? 'bg-emerald-500/5 border-emerald-500/15 text-emerald-700 dark:text-emerald-400'
                              : 'bg-slate-50/50 dark:bg-slate-950/20 border-slate-100 dark:border-slate-800/40 text-slate-500 dark:text-slate-400 hover:border-slate-200 dark:hover:border-slate-800'
                          }`}
                        >
                          <span className="truncate max-w-[80px]">{habit.name}</span>
                          <span className={`p-0.5 rounded-full ${completed ? 'bg-emerald-500 text-white' : 'bg-slate-200 dark:bg-slate-800 text-slate-400 dark:text-slate-500'}`}>
                            {completed ? <Check className="h-3 w-3 stroke-[3]" /> : <X className="h-3 w-3 stroke-[3]" />}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Footer summary */}
                <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/50 text-[10px] font-bold text-slate-400 dark:text-slate-500 flex items-center justify-between">
                  <span>COMPLETED</span>
                  <span>{stats.completed}/{stats.total}</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </motion.div>
  );
};
