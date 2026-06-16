import React, { useState } from 'react';
import { Plus, Heart, Brain, Briefcase } from 'lucide-react';

interface QuickCreatorProps {
  onAddHabit: (name: string, category: string) => void;
}

const CATEGORIES = [
  { id: 'Health', label: 'Health', icon: Heart, color: 'text-emerald-500', activeBg: 'bg-emerald-500/10 dark:bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border-emerald-500/20' },
  { id: 'Mind', label: 'Mind', icon: Brain, color: 'text-indigo-500', activeBg: 'bg-indigo-500/10 dark:bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 border-indigo-500/20' },
  { id: 'Work', label: 'Work', icon: Briefcase, color: 'text-violet-500', activeBg: 'bg-violet-500/10 dark:bg-violet-500/20 text-violet-600 dark:text-violet-400 border-violet-500/20' }
];

export const QuickCreator: React.FC<QuickCreatorProps> = ({ onAddHabit }) => {
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Health');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Habit name cannot be empty');
      return;
    }
    if (name.length > 40) {
      setError('Name must be under 40 characters');
      return;
    }
    
    onAddHabit(name.trim(), category);
    setName('');
    setError('');
  };

  return (
    <div className="rounded-2xl glass-panel p-6 shadow-sm h-full flex flex-col justify-between">
      <div>
        <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-1">Quick Habit Creator</h3>
        <p className="text-xs text-slate-500 dark:text-slate-400 mb-4">Establish a new daily routine instantly</p>
        
        <form onSubmit={handleSubmit} className="space-y-4">
          {/* Habit Name Input */}
          <div>
            <label htmlFor="habit-name" className="sr-only">Habit Name</label>
            <input
              id="habit-name"
              type="text"
              placeholder="e.g., Drink 8 glasses of water"
              value={name}
              onChange={(e) => {
                setName(e.target.value);
                if (error) setError('');
              }}
              className={`w-full px-4 py-3 rounded-xl border bg-slate-50/50 dark:bg-slate-950/50 text-sm font-medium text-slate-800 dark:text-slate-200 placeholder-slate-400 dark:placeholder-slate-550 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all ${
                error
                  ? 'border-red-300 dark:border-red-950 focus:border-red-500 focus:ring-red-500/10'
                  : 'border-slate-200 dark:border-slate-800 focus:border-indigo-500 dark:focus:border-indigo-500'
              }`}
            />
            {error && (
              <p className="text-xs font-semibold text-red-500 dark:text-red-400 mt-1.5 pl-1">
                {error}
              </p>
            )}
          </div>

          {/* Category Selectors */}
          <div>
            <span className="block text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">
              Category
            </span>
            <div className="grid grid-cols-3 gap-2.5">
              {CATEGORIES.map((cat) => {
                const isSelected = category === cat.id;
                const CatIcon = cat.icon;

                return (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setCategory(cat.id)}
                    className={`relative flex flex-col sm:flex-row items-center justify-center gap-1.5 py-2.5 px-3 rounded-xl border text-xs font-semibold tracking-wide transition-all ${
                      isSelected
                        ? cat.activeBg + ' shadow-sm'
                        : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-850 hover:border-slate-300 dark:hover:border-slate-700'
                    }`}
                  >
                    <CatIcon className={`h-4 w-4 ${isSelected ? '' : cat.color}`} />
                    <span>{cat.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </form>
      </div>

      <div className="mt-5">
        <button
          onClick={handleSubmit}
          className="w-full flex items-center justify-center gap-2 py-3 px-4 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-emerald-500 to-indigo-500 hover:from-emerald-600 hover:to-indigo-600 shadow-md hover:shadow-lg active:scale-[0.98] transition-all"
        >
          <Plus className="h-4 w-4 stroke-[3]" />
          <span>Add Habit</span>
        </button>
      </div>
    </div>
  );
};
