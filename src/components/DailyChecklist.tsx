import React, { useState } from 'react';
import { Check, Trash2, Heart, Brain, Briefcase, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Habit } from '../types';
import { Celebration } from './Celebration';

interface DailyChecklistProps {
  habits: Habit[];
  logs: { [habitId: string]: boolean };
  onToggleHabit: (habitId: string) => void;
  onDeleteHabit: (habitId: string) => void;
}

export const DailyChecklist: React.FC<DailyChecklistProps> = ({
  habits,
  logs,
  onToggleHabit,
  onDeleteHabit
}) => {
  return (
    <div className="rounded-2xl glass-panel p-6 shadow-sm flex flex-col h-full">
      <div className="flex items-center justify-between mb-5">
        <div>
          <h3 className="text-lg font-bold text-slate-900 dark:text-white flex items-center gap-2">
            Daily Habits
            <span className="text-xs font-normal text-slate-500 dark:text-slate-400 bg-slate-100 dark:bg-slate-800 px-2 py-0.5 rounded-full">
              {habits.length} total
            </span>
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">Track and check off your routines</p>
        </div>
      </div>

      {habits.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center py-10 text-center border-2 border-dashed border-slate-200 dark:border-slate-800 rounded-xl px-4">
          <Sparkles className="h-8 w-8 text-slate-300 dark:text-slate-700 mb-2.5" />
          <p className="text-sm font-semibold text-slate-600 dark:text-slate-400">No habits added yet</p>
          <p className="text-xs text-slate-400 mt-1 max-w-[200px]">Use the Quick Creator to start tracking your day!</p>
        </div>
      ) : (
        <div className="flex-1 space-y-3 overflow-y-auto max-h-[360px] pr-1">
          <AnimatePresence initial={false}>
            {habits.map((habit) => (
              <ChecklistItem
                key={habit.id}
                habit={habit}
                isCompleted={!!logs[habit.id]}
                onToggle={() => onToggleHabit(habit.id)}
                onDelete={() => onDeleteHabit(habit.id)}
              />
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
};

interface ChecklistItemProps {
  habit: Habit;
  isCompleted: boolean;
  onToggle: () => void;
  onDelete: () => void;
}

const ChecklistItem: React.FC<ChecklistItemProps> = ({ habit, isCompleted, onToggle, onDelete }) => {
  const [triggerCount, setTriggerCount] = useState(0);

  const handleToggle = () => {
    if (!isCompleted) {
      setTriggerCount((prev) => prev + 1);
    }
    onToggle();
  };

  // Get category config
  const getCategoryConfig = (cat: string) => {
    const norm = cat.toLowerCase();
    if (norm === 'health') {
      return {
        icon: Heart,
        bg: 'bg-emerald-500/10 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border-emerald-500/20',
        dot: 'bg-emerald-500'
      };
    }
    if (norm === 'mind') {
      return {
        icon: Brain,
        bg: 'bg-indigo-500/10 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 border-indigo-500/20',
        dot: 'bg-indigo-500'
      };
    }
    return {
      icon: Briefcase,
      bg: 'bg-violet-500/10 dark:bg-violet-500/20 text-violet-600 dark:text-violet-400 border-violet-500/20',
      dot: 'bg-violet-500'
    };
  };

  const config = getCategoryConfig(habit.category);
  const CategoryIcon = config.icon;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, x: -10 }}
      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
      className={`relative group flex items-center justify-between p-3.5 rounded-xl border transition-all duration-200 ${
        isCompleted
          ? 'bg-slate-50/70 dark:bg-slate-900/40 border-slate-100 dark:border-slate-800/60 opacity-75'
          : 'bg-white dark:bg-slate-900/90 border-slate-200/60 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 shadow-sm hover:shadow-md'
      }`}
    >
      {/* Confetti Explosion Container */}
      <Celebration trigger={triggerCount} x={26} y={26} />

      <div className="flex items-center gap-3.5 z-10">
        {/* Custom Circular Checkbox */}
        <button
          onClick={handleToggle}
          style={{
            borderColor: isCompleted ? 'transparent' : 'currentColor',
            backgroundImage: isCompleted ? 'linear-gradient(to top right, #10b981, #6366f1)' : 'none',
          }}
          className={`relative flex-shrink-0 h-6 w-6 rounded-full border-2 flex items-center justify-center transition-all duration-200 focus:outline-none ${
            isCompleted
              ? 'border-transparent text-white scale-110'
              : 'border-slate-300 dark:border-slate-700 text-slate-350 dark:text-slate-600 hover:border-emerald-500/60 dark:hover:border-emerald-400/60 hover:scale-105'
          }`}
        >
          {isCompleted && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 500, damping: 18 }}
            >
              <Check className="h-3.5 w-3.5 stroke-[3]" />
            </motion.div>
          )}
        </button>

        {/* Habit Details */}
        <div>
          <span
            onClick={handleToggle}
            className={`text-sm font-semibold tracking-wide cursor-pointer transition-all ${
              isCompleted
                ? 'line-through text-slate-400 dark:text-slate-500 font-medium'
                : 'text-slate-800 dark:text-slate-200'
            }`}
          >
            {habit.name}
          </span>
          
          <div className="flex items-center gap-1.5 mt-1">
            <span
              className={`flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-md border ${config.bg}`}
            >
              <CategoryIcon className="h-3 w-3" />
              {habit.category}
            </span>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <button
        onClick={onDelete}
        className="opacity-0 group-hover:opacity-100 focus:opacity-100 p-1.5 rounded-lg text-slate-400 hover:text-red-500 dark:text-slate-600 dark:hover:text-red-400 hover:bg-slate-50 dark:hover:bg-slate-800 transition-all duration-150"
        title="Delete Habit"
      >
        <Trash2 className="h-4.5 w-4.5" />
      </button>
    </motion.div>
  );
};
