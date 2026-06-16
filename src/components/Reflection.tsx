import React, { useEffect, useState, useRef } from 'react';
import { BookOpen, Check } from 'lucide-react';

interface ReflectionProps {
  note: string;
  onSaveNote: (note: string) => void;
}

export const Reflection: React.FC<ReflectionProps> = ({ note, onSaveNote }) => {
  const [text, setText] = useState(note);
  const [saveStatus, setSaveStatus] = useState<'saved' | 'saving' | 'unsaved'>('saved');
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Synchronize when the date changes and note prop updates
  useEffect(() => {
    setText(note);
    setSaveStatus('saved');
  }, [note]);

  const handleChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const val = e.target.value;
    setText(val);
    setSaveStatus('unsaved');

    // Debounced Auto-save (1 second delay)
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    
    setSaveStatus('saving');
    timeoutRef.current = setTimeout(() => {
      onSaveNote(val);
      setSaveStatus('saved');
    }, 1000);
  };

  // Clean up timer on unmount
  useEffect(() => {
    return () => {
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, []);

  return (
    <div className="rounded-2xl glass-panel p-6 shadow-sm h-full flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-indigo-500/10 dark:bg-indigo-500/20 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
              <BookOpen className="h-4.5 w-4.5" />
            </div>
            <div>
              <h3 className="text-md font-bold text-slate-900 dark:text-white">Daily Reflection</h3>
              <p className="text-[11px] text-slate-400 dark:text-slate-500">Log thoughts, obstacles, and wins</p>
            </div>
          </div>

          {/* Saving Status Indicator */}
          <div className="text-[10px] font-semibold uppercase tracking-wider flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 transition-colors">
            {saveStatus === 'saved' && (
              <>
                <Check className="h-3 w-3 text-emerald-500 stroke-[3]" />
                <span>Saved</span>
              </>
            )}
            {saveStatus === 'saving' && (
              <>
                <div className="h-2 w-2 rounded-full bg-indigo-500 animate-ping" />
                <span>Saving...</span>
              </>
            )}
            {saveStatus === 'unsaved' && (
              <>
                <div className="h-2 w-2 rounded-full bg-amber-500" />
                <span>Unsaved</span>
              </>
            )}
          </div>
        </div>

        {/* Text Area */}
        <textarea
          value={text}
          onChange={handleChange}
          placeholder="How did today go? What went well? What obstacles did you encounter?"
          rows={7}
          className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/50 text-sm leading-relaxed text-slate-700 dark:text-slate-350 placeholder-slate-400 dark:placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 dark:focus:border-indigo-550 transition-all resize-none"
        />
      </div>

      {/* Word and Character Count Info */}
      <div className="mt-3 flex items-center justify-between text-[10px] font-bold text-slate-400 dark:text-slate-500 tracking-wider">
        <span>
          {text.trim() === '' ? 0 : text.trim().split(/\s+/).length} WORDS
        </span>
        <span>
          {text.length} CHARS
        </span>
      </div>
    </div>
  );
};
