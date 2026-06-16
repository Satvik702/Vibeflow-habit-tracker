import React from 'react';
import { LayoutDashboard, CalendarRange, BarChart3, Settings, Zap } from 'lucide-react';
import { motion } from 'framer-motion';

export type ViewType = 'dashboard' | 'logs' | 'analytics' | 'settings';

interface SidebarProps {
  currentView: ViewType;
  onViewChange: (view: ViewType) => void;
}

interface NavItem {
  id: ViewType;
  label: string;
  icon: React.ComponentType<any>;
}

const navItems: NavItem[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'logs', label: 'Habits Log', icon: CalendarRange },
  { id: 'analytics', label: 'Analytics', icon: BarChart3 },
  { id: 'settings', label: 'Settings', icon: Settings },
];

export const Sidebar: React.FC<SidebarProps> = ({ currentView, onViewChange }) => {
  return (
    <>
      {/* Desktop Sidebar */}
      <aside className="hidden md:flex flex-col w-64 bg-slate-900 border-r border-slate-800 p-6 h-screen sticky top-0 text-slate-300">
        {/* Brand Header */}
        <div className="flex items-center gap-3 mb-10 px-2">
          <div className="h-10 w-10 rounded-xl bg-gradient-to-tr from-emerald-400 to-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-500/20">
            <Zap className="h-5 w-5 text-white animate-pulse" />
          </div>
          <div>
            <h1 className="text-xl font-bold tracking-wide text-white bg-clip-text text-transparent bg-gradient-to-r from-white via-slate-100 to-slate-300">
              VibeFlow
            </h1>
            <span className="text-xs text-slate-500 font-semibold tracking-wider uppercase">Habit Tracker</span>
          </div>
        </div>

        {/* Navigation Items */}
        <nav className="flex-1 space-y-1.5 relative">
          {navItems.map((item) => {
            const isActive = currentView === item.id;
            const Icon = item.icon;

            return (
              <button
                key={item.id}
                onClick={() => onViewChange(item.id)}
                className={`relative w-full flex items-center gap-3.5 px-4 py-3.5 rounded-xl text-sm font-medium transition-colors duration-250 group ${
                  isActive
                    ? 'text-white font-semibold'
                    : 'text-slate-400 hover:text-slate-200'
                }`}
              >
                {/* Active Indicator Slide Pill */}
                {isActive && (
                  <motion.div
                    layoutId="activeNavIndicator"
                    className="absolute inset-0 bg-gradient-to-r from-emerald-500/10 to-indigo-500/10 border-l-[3px] border-emerald-500 rounded-xl bg-slate-800/40"
                    transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                  />
                )}
                
                <Icon
                  className={`h-5 w-5 transition-transform duration-200 group-hover:scale-110 ${
                    isActive ? 'text-emerald-400' : 'text-slate-400 group-hover:text-slate-300'
                  }`}
                />
                <span className="relative z-10">{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Footer info inside sidebar */}
        <div className="pt-6 border-t border-slate-800 text-xs text-slate-500 flex flex-col gap-1.5 px-2">
          <p>Powered by Gemini AI</p>
          <p className="font-mono opacity-70">v1.0.0</p>
        </div>
      </aside>

      {/* Mobile Bottom Navigation Bar */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 h-16 glass-panel border-t border-slate-200/50 dark:border-slate-850/50 flex items-center justify-around px-4 z-40 bg-white/95 dark:bg-slate-950/95 shadow-[0_-4px_24px_rgba(0,0,0,0.06)]">
        {navItems.map((item) => {
          const isActive = currentView === item.id;
          const Icon = item.icon;

          return (
            <button
              key={item.id}
              onClick={() => onViewChange(item.id)}
              className={`relative flex flex-col items-center justify-center w-16 h-12 rounded-xl transition-colors ${
                isActive ? 'text-emerald-500 dark:text-emerald-400' : 'text-slate-500 dark:text-slate-400'
              }`}
            >
              {isActive && (
                <motion.div
                  layoutId="activeMobileNavIndicator"
                  className="absolute -top-2 w-8 h-1 bg-gradient-to-r from-emerald-500 to-indigo-500 rounded-full"
                  transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                />
              )}
              <Icon className="h-5 w-5 mb-0.5" />
              <span className="text-[10px] font-medium tracking-wide">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
};
