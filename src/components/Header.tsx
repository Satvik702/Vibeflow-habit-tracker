import React, { useEffect, useState } from 'react';
import { Sun, Moon, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface HeaderProps {
  userName: string;
  theme: 'light' | 'dark';
  onThemeToggle: () => void;
}

export const Header: React.FC<HeaderProps> = ({ userName, theme, onThemeToggle }) => {
  const [greeting, setGreeting] = useState('Hello');
  const [formattedDate, setFormattedDate] = useState('');

  useEffect(() => {
    // 1. Dynamic Greeting based on current hours
    const hours = new Date().getHours();
    if (hours < 12) {
      setGreeting('Good morning');
    } else if (hours < 17) {
      setGreeting('Good afternoon');
    } else {
      setGreeting('Good evening');
    }

    // 2. Formatted Date e.g. "Monday, June 15, 2026"
    const options: Intl.DateTimeFormatOptions = {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    };
    setFormattedDate(new Date().toLocaleDateString('en-US', options));
  }, []);

  return (
    <header className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 py-5 px-6 border-b border-slate-200/50 dark:border-slate-800/50 bg-white/40 dark:bg-slate-950/40 backdrop-blur-md sticky top-0 z-30">
      <div>
        <div className="flex items-center gap-2">
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white flex items-center gap-2.5">
            {greeting}, <span className="bg-clip-text text-transparent bg-gradient-to-r from-emerald-500 to-indigo-500">{userName || 'Champion'}</span>
            <motion.span
              animate={{ rotate: [0, 15, -15, 15, 0] }}
              transition={{ repeat: Infinity, repeatDelay: 5, duration: 1 }}
              className="inline-block"
            >
              👋
            </motion.span>
          </h2>
        </div>
        <p className="text-sm text-slate-500 dark:text-slate-400 font-medium mt-1 flex items-center gap-1.5">
          <Sparkles className="h-4 w-4 text-amber-500 dark:text-amber-400" />
          {formattedDate || 'Today'}
        </p>
      </div>

      <div className="flex items-center gap-3">
        {/* Theme Toggler Button */}
        <button
          onClick={onThemeToggle}
          className="relative h-10 w-10 rounded-xl flex items-center justify-center border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-350 hover:bg-slate-50 dark:hover:bg-slate-850 hover:text-slate-900 dark:hover:text-white transition-all shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/20 overflow-hidden"
          aria-label="Toggle theme"
        >
          <AnimatePresence mode="wait" initial={false}>
            {theme === 'dark' ? (
              <motion.div
                key="sun"
                initial={{ y: 20, opacity: 0, rotate: -40 }}
                animate={{ y: 0, opacity: 1, rotate: 0 }}
                exit={{ y: -20, opacity: 0, rotate: 40 }}
                transition={{ duration: 0.2 }}
              >
                <Sun className="h-5 w-5 text-amber-400" />
              </motion.div>
            ) : (
              <motion.div
                key="moon"
                initial={{ y: 20, opacity: 0, rotate: 40 }}
                animate={{ y: 0, opacity: 1, rotate: 0 }}
                exit={{ y: -20, opacity: 0, rotate: -40 }}
                transition={{ duration: 0.2 }}
              >
                <Moon className="h-5 w-5 text-indigo-600" />
              </motion.div>
            )}
          </AnimatePresence>
        </button>
      </div>
    </header>
  );
};
