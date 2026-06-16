import { Flame, Percent, ListTodo, Award, CheckCircle2, ShieldCheck } from 'lucide-react';
import { motion, type Variants } from 'framer-motion';

interface MetricsGridProps {
  completionRate: number; // 0 to 100
  streak: number;
  pendingCount: number;
}

export const MetricsGrid: React.FC<MetricsGridProps> = ({ completionRate, streak, pendingCount }) => {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 20 },
    show: { 
      opacity: 1, 
      y: 0, 
      transition: { 
        type: 'spring', 
        stiffness: 300, 
        damping: 24 
      } 
    }
  };

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="show"
      className="grid grid-cols-1 md:grid-cols-3 gap-5 mb-8"
    >
      {/* Completion Rate Card */}
      <motion.div
        variants={itemVariants}
        whileHover={{ y: -4, transition: { duration: 0.2 } }}
        className="relative overflow-hidden rounded-2xl glass-panel p-6 shadow-sm hover:shadow-md transition-shadow group"
      >
        <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500/10 rounded-full blur-2xl -mr-8 -mt-8 group-hover:bg-emerald-500/15 transition-colors" />
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-slate-500 dark:text-slate-400 tracking-wide">Completion Rate</span>
          <div className="h-10 w-10 rounded-xl bg-emerald-500/10 dark:bg-emerald-500/20 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
            <Percent className="h-5 w-5" />
          </div>
        </div>
        <div className="mt-4 flex items-baseline gap-2">
          <span className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {completionRate}%
          </span>
        </div>
        <div className="mt-2.5 flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
          <CheckCircle2 className="h-4 w-4 text-emerald-500" />
          <span>{completionRate === 100 ? 'Perfect day!' : 'Keep going to hit 100%'}</span>
        </div>
      </motion.div>

      {/* Streak Card */}
      <motion.div
        variants={itemVariants}
        whileHover={{ y: -4, transition: { duration: 0.2 } }}
        className="relative overflow-hidden rounded-2xl glass-panel p-6 shadow-sm hover:shadow-md transition-shadow group"
      >
        <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/10 rounded-full blur-2xl -mr-8 -mt-8 group-hover:bg-orange-500/15 transition-colors" />
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-slate-500 dark:text-slate-400 tracking-wide">Current Streak</span>
          <div className="h-10 w-10 rounded-xl bg-orange-500/10 dark:bg-orange-500/20 flex items-center justify-center text-orange-600 dark:text-orange-400">
            <Flame className={`h-5 w-5 ${streak > 0 ? 'animate-bounce' : ''}`} />
          </div>
        </div>
        <div className="mt-4 flex items-baseline gap-2">
          <span className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {streak} {streak === 1 ? 'day' : 'days'}
          </span>
        </div>
        <div className="mt-2.5 flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
          <Award className="h-4 w-4 text-orange-500" />
          <span>{streak > 0 ? 'Consistency is key!' : 'Start a streak today!'}</span>
        </div>
      </motion.div>

      {/* Pending Tasks Card */}
      <motion.div
        variants={itemVariants}
        whileHover={{ y: -4, transition: { duration: 0.2 } }}
        className="relative overflow-hidden rounded-2xl glass-panel p-6 shadow-sm hover:shadow-md transition-shadow group"
      >
        <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl -mr-8 -mt-8 group-hover:bg-indigo-500/15 transition-colors" />
        <div className="flex items-center justify-between">
          <span className="text-sm font-semibold text-slate-500 dark:text-slate-400 tracking-wide">Pending Tasks</span>
          <div className="h-10 w-10 rounded-xl bg-indigo-500/10 dark:bg-indigo-500/20 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
            <ListTodo className="h-5 w-5" />
          </div>
        </div>
        <div className="mt-4 flex items-baseline gap-2">
          <span className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            {pendingCount}
          </span>
        </div>
        <div className="mt-2.5 flex items-center gap-1.5 text-xs font-medium text-slate-500 dark:text-slate-400">
          <ShieldCheck className="h-4 w-4 text-indigo-500" />
          <span>{pendingCount === 0 ? 'All caught up!' : `${pendingCount} remaining for today`}</span>
        </div>
      </motion.div>
    </motion.div>
  );
};
