import React, { useState } from 'react';
import { User, ShieldAlert, Sparkles, Volume2, Moon, Sun, RotateCcw } from 'lucide-react';
import type { UserSettings } from '../types';
import { motion } from 'framer-motion';

interface SettingsViewProps {
  settings: UserSettings;
  onUpdateSettings: (settings: UserSettings) => void;
  onClearData: () => void;
  onResetStarters: () => void;
}

export const SettingsView: React.FC<SettingsViewProps> = ({
  settings,
  onUpdateSettings,
  onClearData,
  onResetStarters
}) => {
  const [userName, setUserName] = useState(settings.userName);
  const [saveStatus, setSaveStatus] = useState('');

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateSettings({ ...settings, userName: userName.trim() });
    setSaveStatus('Profile updated successfully!');
    setTimeout(() => setSaveStatus(''), 3000);
  };

  const handleToggleVoice = () => {
    onUpdateSettings({ ...settings, enableVoice: !settings.enableVoice });
  };

  const handleToggleTheme = () => {
    onUpdateSettings({ ...settings, theme: settings.theme === 'dark' ? 'light' : 'dark' });
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      className="space-y-6 max-w-2xl"
    >
      <div>
        <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white tracking-tight">
          Settings
        </h2>
        <p className="text-sm text-slate-500 dark:text-slate-400 mt-1">
          Customize your experience and manage tracker data.
        </p>
      </div>

      <div className="space-y-6">
        {/* Profile Card */}
        <div className="rounded-2xl glass-panel p-6 border border-slate-200/50 dark:border-slate-800/60 shadow-sm">
          <h3 className="text-md font-bold text-slate-900 dark:text-white mb-4 flex items-center gap-2">
            <User className="h-4.5 w-4.5 text-indigo-500" />
            Profile Preferences
          </h3>

          <form onSubmit={handleSaveProfile} className="space-y-4">
            <div>
              <label htmlFor="user-name-settings" className="block text-xs font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider mb-2">
                Your Name
              </label>
              <div className="flex gap-3 max-w-md">
                <input
                  id="user-name-settings"
                  type="text"
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  placeholder="Enter your name..."
                  className="flex-1 px-4 py-2.5 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/50 text-sm font-medium text-slate-800 dark:text-slate-250 placeholder-slate-400 dark:placeholder-slate-650 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 dark:focus:border-indigo-500 transition-all"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 rounded-xl text-xs font-bold text-white bg-indigo-600 hover:bg-indigo-700 shadow-sm active:scale-[0.98] transition-all"
                >
                  Save
                </button>
              </div>
              {saveStatus && (
                <p className="text-xs font-bold text-emerald-500 dark:text-emerald-400 mt-2">
                  {saveStatus}
                </p>
              )}
            </div>
          </form>
        </div>

        {/* Display Settings */}
        <div className="rounded-2xl glass-panel p-6 border border-slate-200/50 dark:border-slate-800/60 shadow-sm space-y-4">
          <h3 className="text-md font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <Sparkles className="h-4.5 w-4.5 text-amber-500" />
            Display & Audio Preferences
          </h3>

          <div className="divide-y divide-slate-100 dark:divide-slate-800/50">
            {/* Theme Toggle */}
            <div className="flex items-center justify-between py-3">
              <div>
                <span className="text-sm font-bold text-slate-800 dark:text-slate-200 block">Color Theme</span>
                <span className="text-xs text-slate-400 dark:text-slate-500">Toggle between Light and Dark modes</span>
              </div>
              <button
                onClick={handleToggleTheme}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold tracking-wide transition-all ${
                  settings.theme === 'dark'
                    ? 'bg-slate-900 border-slate-800 text-amber-400'
                    : 'bg-slate-50 border-slate-200 text-indigo-600'
                }`}
              >
                {settings.theme === 'dark' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
                <span className="capitalize">{settings.theme} Mode</span>
              </button>
            </div>

            {/* Voice Toggle */}
            <div className="flex items-center justify-between py-3">
              <div>
                <span className="text-sm font-bold text-slate-800 dark:text-slate-200 block">AI Coach Voice Feedback</span>
                <span className="text-xs text-slate-400 dark:text-slate-500">Speak motivational responses aloud automatically</span>
              </div>
              <button
                onClick={handleToggleVoice}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-semibold tracking-wide transition-all ${
                  settings.enableVoice
                    ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-600 dark:text-emerald-400'
                    : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-400 dark:text-slate-500'
                }`}
              >
                <Volume2 className="h-4 w-4" />
                <span>{settings.enableVoice ? 'Enabled' : 'Disabled'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Data Maintenance */}
        <div className="rounded-2xl glass-panel p-6 border border-slate-200/50 dark:border-slate-800/60 shadow-sm space-y-4">
          <h3 className="text-md font-bold text-slate-900 dark:text-white flex items-center gap-2">
            <ShieldAlert className="h-4.5 w-4.5 text-red-500" />
            System Maintenance
          </h3>

          <div className="flex flex-col sm:flex-row gap-3">
            {/* Reset Starter Habits */}
            <button
              onClick={() => {
                if (window.confirm('This will load the 5 default starter habits. Custom habits will remain. Continue?')) {
                  onResetStarters();
                }
              }}
              className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold border border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-350 hover:bg-slate-50 dark:hover:bg-slate-850 hover:text-slate-900 dark:hover:text-white active:scale-[0.98] transition-all"
            >
              <RotateCcw className="h-4 w-4" />
              Reset Starter Habits
            </button>

            {/* Clear All Data */}
            <button
              onClick={() => {
                if (window.confirm('WARNING: This will delete all habits, log history, and reflection logs permanently. This action cannot be undone. Are you sure?')) {
                  onClearData();
                }
              }}
              className="flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl text-xs font-bold text-white bg-red-600 hover:bg-red-700 shadow-sm active:scale-[0.98] transition-all"
            >
              <ShieldAlert className="h-4 w-4" />
              Erase All Data
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
};
