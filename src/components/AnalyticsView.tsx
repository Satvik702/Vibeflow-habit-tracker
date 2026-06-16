import { BarChart3, TrendingUp, Heart, Brain, Briefcase, Calendar } from 'lucide-react';
import type { Habit, HabitLog } from '../types';
import { motion } from 'framer-motion';

interface AnalyticsViewProps {
  habits: Habit[];
  logs: HabitLog;
}

export const AnalyticsView: React.FC<AnalyticsViewProps> = ({ habits, logs }) => {
  // 1. Calculate general stats
  const dateKeys = Object.keys(logs);
  const totalDaysLogged = Math.max(dateKeys.length, 1);

  // Completion stats by habit
  const habitStats = habits.map((habit) => {
    let completedCount = 0;
    dateKeys.forEach((date) => {
      if (logs[date]?.[habit.id]) completedCount++;
    });
    const percent = Math.round((completedCount / totalDaysLogged) * 100);
    return { ...habit, completedCount, percent };
  }).sort((a, b) => b.percent - a.percent);

  // 2. Category Completion Rates
  const categoryStats = {
    Health: { completed: 0, total: 0 },
    Mind: { completed: 0, total: 0 },
    Work: { completed: 0, total: 0 },
  };

  habits.forEach((habit) => {
    const cat = (habit.category === 'Health' || habit.category === 'Mind' || habit.category === 'Work')
      ? habit.category
      : 'Work';
    
    dateKeys.forEach((date) => {
      categoryStats[cat].total++;
      if (logs[date]?.[habit.id]) {
        categoryStats[cat].completed++;
      }
    });
  });

  const getCategoryPercent = (cat: 'Health' | 'Mind' | 'Work') => {
    const { completed, total } = categoryStats[cat];
    if (total === 0) return 0;
    return Math.round((completed / total) * 100);
  };

  const healthPercent = getCategoryPercent('Health');
  const mindPercent = getCategoryPercent('Mind');
  const workPercent = getCategoryPercent('Work');

  // 3. Weekly Consistency Data (last 7 days)
  const getWeeklyConsistency = () => {
    const data = [];
    for (let i = 6; i >= 0; i--) {
      const d = new Date();
      d.setDate(d.getDate() - i);
      
      const year = d.getFullYear();
      const month = String(d.getMonth() + 1).padStart(2, '0');
      const day = String(d.getDate()).padStart(2, '0');
      const dateStr = `${year}-${month}-${day}`;
      
      const dayLabel = d.toLocaleDateString('en-US', { weekday: 'short' });
      const dateLogs = logs[dateStr] || {};
      const completed = habits.filter((h) => !!dateLogs[h.id]).length;
      const percent = habits.length === 0 ? 0 : Math.round((completed / habits.length) * 100);
      
      data.push({ dayLabel, percent, completed, total: habits.length });
    }
    return data;
  };

  const weeklyData = getWeeklyConsistency();

  // Find overall completion rate
  let totalPossible = 0;
  let totalCompleted = 0;
  habits.forEach((habit) => {
    dateKeys.forEach((date) => {
      totalPossible++;
      if (logs[date]?.[habit.id]) totalCompleted++;
    });
  });
  const overallRate = totalPossible === 0 ? 0 : Math.round((totalCompleted / totalPossible) * 100);

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      className="space-y-6"
    >
      <div>
        <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
          Analytics Dashboard
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Deep dive into your routine consistency and behavior patterns.
        </p>
      </div>

      {habits.length === 0 ? (
        <div className="rounded-2xl glass-panel p-10 text-center border-2 border-dashed border-slate-200 dark:border-slate-800">
          <BarChart3 className="h-10 w-10 text-slate-300 dark:text-slate-700 mx-auto mb-3" />
          <h3 className="text-md font-bold text-slate-700 dark:text-slate-350">No data to analyze</h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 max-w-sm mx-auto">
            Log completions on your Dashboard to generate analytics visualizations.
          </p>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Top Row Overview Card */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="rounded-2xl glass-panel p-5 border border-slate-200/50 dark:border-slate-800/60 shadow-sm flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">Overall Success Rate</span>
                <span className="text-2xl font-black text-slate-900 dark:text-white mt-1 block">{overallRate}%</span>
              </div>
              <div className="h-10 w-10 rounded-xl bg-emerald-500/10 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                <TrendingUp className="h-5 w-5" />
              </div>
            </div>

            <div className="rounded-2xl glass-panel p-5 border border-slate-200/50 dark:border-slate-800/60 shadow-sm flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">Health Consistency</span>
                <span className="text-2xl font-black text-slate-900 dark:text-white mt-1 block">{healthPercent}%</span>
              </div>
              <div className="h-10 w-10 rounded-xl bg-emerald-500/10 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center">
                <Heart className="h-5 w-5" />
              </div>
            </div>

            <div className="rounded-2xl glass-panel p-5 border border-slate-200/50 dark:border-slate-800/60 shadow-sm flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">Mind Consistency</span>
                <span className="text-2xl font-black text-slate-900 dark:text-white mt-1 block">{mindPercent}%</span>
              </div>
              <div className="h-10 w-10 rounded-xl bg-indigo-500/10 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 flex items-center justify-center">
                <Brain className="h-5 w-5" />
              </div>
            </div>

            <div className="rounded-2xl glass-panel p-5 border border-slate-200/50 dark:border-slate-800/60 shadow-sm flex items-center justify-between">
              <div>
                <span className="text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider block">Work Consistency</span>
                <span className="text-2xl font-black text-slate-900 dark:text-white mt-1 block">{workPercent}%</span>
              </div>
              <div className="h-10 w-10 rounded-xl bg-violet-500/10 dark:bg-violet-500/20 text-violet-600 dark:text-violet-400 flex items-center justify-center">
                <Briefcase className="h-5 w-5" />
              </div>
            </div>
          </div>

          {/* Graphs Row */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* 7-Day Consistency Chart */}
            <div className="rounded-2xl glass-panel p-6 border border-slate-200/50 dark:border-slate-800/60 shadow-sm">
              <h3 className="text-md font-bold text-slate-900 dark:text-white mb-1 flex items-center gap-2">
                <Calendar className="h-4.5 w-4.5 text-indigo-500" />
                7-Day Consistency
              </h3>
              <p className="text-xs text-slate-400 dark:text-slate-500 mb-6">Daily completion percentages</p>

              <div className="flex items-end justify-between h-48 pt-4 px-2">
                {weeklyData.map((data, idx) => (
                  <div key={idx} className="flex flex-col items-center gap-2.5 w-10 group cursor-pointer">
                    {/* Tooltip */}
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity bg-slate-950 text-white dark:bg-white dark:text-slate-950 text-[10px] font-extrabold px-2 py-1 rounded-md absolute -translate-y-12 shadow-sm pointer-events-none">
                      {data.completed}/{data.total} done
                    </div>
                    {/* Bar */}
                    <div className="w-8 bg-slate-100 dark:bg-slate-950 rounded-t-lg h-full flex items-end overflow-hidden">
                      <motion.div
                        initial={{ height: 0 }}
                        animate={{ height: `${data.percent}%` }}
                        transition={{ duration: 0.5, delay: idx * 0.05 }}
                        className="w-full bg-gradient-to-t from-emerald-500 to-indigo-500 group-hover:from-emerald-400 group-hover:to-indigo-400 transition-all rounded-t-lg"
                      />
                    </div>
                    {/* Label */}
                    <span className="text-[10px] font-extrabold text-slate-400 dark:text-slate-500 uppercase tracking-wide">
                      {data.dayLabel}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Category Performance */}
            <div className="rounded-2xl glass-panel p-6 border border-slate-200/50 dark:border-slate-800/60 shadow-sm flex flex-col justify-between">
              <div>
                <h3 className="text-md font-bold text-slate-900 dark:text-white mb-1 flex items-center gap-2">
                  <TrendingUp className="h-4.5 w-4.5 text-emerald-500" />
                  Category Breakdown
                </h3>
                <p className="text-xs text-slate-400 dark:text-slate-500 mb-6">Completion rates categorized by domain</p>
                
                <div className="space-y-4">
                  {/* Health Bar */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-bold text-slate-700 dark:text-slate-300">
                      <span className="flex items-center gap-1.5"><Heart className="h-3.5 w-3.5 text-emerald-500" /> Health</span>
                      <span>{healthPercent}%</span>
                    </div>
                    <div className="w-full bg-slate-100 dark:bg-slate-950 h-2.5 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${healthPercent}%` }}
                        className="h-full bg-emerald-500"
                        transition={{ duration: 0.5 }}
                      />
                    </div>
                  </div>

                  {/* Mind Bar */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-bold text-slate-700 dark:text-slate-300">
                      <span className="flex items-center gap-1.5"><Brain className="h-3.5 w-3.5 text-indigo-500" /> Mind</span>
                      <span>{mindPercent}%</span>
                    </div>
                    <div className="w-full bg-slate-100 dark:bg-slate-950 h-2.5 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${mindPercent}%` }}
                        className="h-full bg-indigo-500"
                        transition={{ duration: 0.5 }}
                      />
                    </div>
                  </div>

                  {/* Work Bar */}
                  <div className="space-y-1.5">
                    <div className="flex items-center justify-between text-xs font-bold text-slate-700 dark:text-slate-300">
                      <span className="flex items-center gap-1.5"><Briefcase className="h-3.5 w-3.5 text-violet-500" /> Work</span>
                      <span>{workPercent}%</span>
                    </div>
                    <div className="w-full bg-slate-100 dark:bg-slate-950 h-2.5 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${workPercent}%` }}
                        className="h-full bg-violet-500"
                        transition={{ duration: 0.5 }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Leaderboard Row */}
          <div className="rounded-2xl glass-panel p-6 border border-slate-200/50 dark:border-slate-800/60 shadow-sm">
            <h3 className="text-md font-bold text-slate-900 dark:text-white mb-1">Habit Consistency Leaderboard</h3>
            <p className="text-xs text-slate-400 dark:text-slate-500 mb-4">Ranked by completion frequency</p>

            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs font-medium text-slate-550 dark:text-slate-400">
                <thead>
                  <tr className="border-b border-slate-100 dark:border-slate-800 text-[10px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                    <th className="pb-3 pl-2">Habit Name</th>
                    <th className="pb-3">Category</th>
                    <th className="pb-3">Total Logs</th>
                    <th className="pb-3 pr-2 text-right">Consistency</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 dark:divide-slate-800/40">
                  {habitStats.map((stat) => (
                    <tr key={stat.id} className="hover:bg-slate-50/50 dark:hover:bg-slate-900/30 transition-colors">
                      <td className="py-3.5 pl-2 font-bold text-slate-800 dark:text-slate-200">{stat.name}</td>
                      <td className="py-3.5">
                        <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-md border text-[10px] font-bold ${
                          stat.category === 'Health' 
                            ? 'bg-emerald-500/5 border-emerald-500/10 text-emerald-600 dark:text-emerald-400'
                            : stat.category === 'Mind'
                            ? 'bg-indigo-500/5 border-indigo-500/10 text-indigo-600 dark:text-indigo-400'
                            : 'bg-violet-500/5 border-violet-500/10 text-violet-600 dark:text-violet-400'
                        }`}>
                          {stat.category}
                        </span>
                      </td>
                      <td className="py-3.5 font-mono text-[11px] font-bold">{stat.completedCount} / {totalDaysLogged} days</td>
                      <td className="py-3.5 pr-2 text-right">
                        <div className="flex items-center justify-end gap-2.5">
                          <div className="w-20 bg-slate-100 dark:bg-slate-950 h-1.5 rounded-full overflow-hidden">
                            <div className="h-full bg-gradient-to-r from-emerald-500 to-indigo-500" style={{ width: `${stat.percent}%` }} />
                          </div>
                          <span className="font-mono text-slate-800 dark:text-slate-200 font-bold">{stat.percent}%</span>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}
    </motion.div>
  );
};
