import React, { useState, useEffect, useRef } from 'react';
import { Send, Volume2, VolumeX, Sparkles, User, Zap } from 'lucide-react';
import { motion } from 'framer-motion';
import { generateCoachResponse, speakResponse } from '../utils/mockCoach';

interface Message {
  id: string;
  sender: 'user' | 'coach';
  text: string;
  alternative?: string;
  timestamp: Date;
}

interface VibeCoachProps {
  enableVoice: boolean;
  onVoiceToggle: () => void;
}

export const VibeCoach: React.FC<VibeCoachProps> = ({ enableVoice, onVoiceToggle }) => {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'welcome',
      sender: 'coach',
      text: "Hey! I'm your AI Vibe Coach. ⚡️ Feeling lazy? Busy? Sluggish? Tell me what's holding you back from your habits today, and I'll scale it down to a micro-win.",
      timestamp: new Date()
    }
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  // Scroll to bottom on new message
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!input.trim()) return;

    const userText = input.trim();
    const userMsg: Message = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: userText,
      timestamp: new Date()
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // Simulate AI response delay
    setTimeout(() => {
      const coachData = generateCoachResponse(userText);
      const coachMsg: Message = {
        id: `coach-${Date.now()}`,
        sender: 'coach',
        text: coachData.text,
        alternative: coachData.alternative,
        timestamp: new Date()
      };

      setMessages((prev) => [...prev, coachMsg]);
      setIsTyping(false);

      // Trigger speech synthesis if voice is enabled
      if (enableVoice) {
        handleSpeak(coachData.text + " Here is your alternative: " + coachData.alternative);
      }
    }, 1000);
  };

  const handleSpeak = (text: string) => {
    setIsSpeaking(true);
    speakResponse(
      text,
      () => setIsSpeaking(true),
      () => setIsSpeaking(false)
    );
  };

  const stopSpeaking = () => {
    if (typeof window !== 'undefined' && window.speechSynthesis) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
  };

  return (
    <div className="rounded-2xl glass-panel p-6 shadow-sm flex flex-col h-[480px] justify-between">
      {/* Header */}
      <div className="flex items-center justify-between pb-3 border-b border-slate-200/50 dark:border-slate-800/50 mb-4">
        <div className="flex items-center gap-2">
          <div className="h-8 w-8 rounded-lg bg-emerald-500/10 dark:bg-emerald-500/20 flex items-center justify-center text-emerald-600 dark:text-emerald-400">
            <Sparkles className="h-4.5 w-4.5 animate-pulse" />
          </div>
          <div>
            <h3 className="text-md font-bold text-slate-900 dark:text-white flex items-center gap-1.5">
              AI Vibe Coach
            </h3>
            <span className="text-[10px] text-emerald-500 dark:text-emerald-400 font-bold uppercase tracking-wider">
              Gemini Powered
            </span>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Voice Wave Visualizer when speaking */}
          {isSpeaking && (
            <div className="flex items-center gap-0.5 h-4 px-2">
              <span className="w-0.5 h-3 bg-emerald-500 rounded-full animate-[bounce_0.8s_infinite]" />
              <span className="w-0.5 h-4 bg-emerald-500 rounded-full animate-[bounce_0.6s_infinite_0.1s]" />
              <span className="w-0.5 h-2 bg-emerald-500 rounded-full animate-[bounce_0.9s_infinite_0.2s]" />
              <span className="w-0.5 h-4 bg-emerald-500 rounded-full animate-[bounce_0.7s_infinite_0.3s]" />
              <span className="w-0.5 h-3 bg-emerald-500 rounded-full animate-[bounce_0.5s_infinite_0.4s]" />
            </div>
          )}

          {/* Voice Toggle Button */}
          <button
            onClick={() => {
              if (isSpeaking) stopSpeaking();
              onVoiceToggle();
            }}
            className={`p-2 rounded-xl border transition-all ${
              enableVoice
                ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-500'
                : 'bg-slate-50 dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-400 dark:text-slate-500'
            }`}
            title={enableVoice ? 'Mute Coach Voice' : 'Unmute Coach Voice'}
          >
            {enableVoice ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Message Feed */}
      <div className="flex-1 overflow-y-auto space-y-4 mb-4 pr-1 scroll-smooth">
        {messages.map((msg) => {
          const isCoach = msg.sender === 'coach';

          return (
            <div
              key={msg.id}
              className={`flex items-start gap-3 ${isCoach ? 'justify-start' : 'justify-end'}`}
            >
              {isCoach && (
                <div className="h-8 w-8 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-emerald-400 flex-shrink-0">
                  <Zap className="h-4 w-4" />
                </div>
              )}

              <div className="flex flex-col max-w-[80%] gap-1">
                {/* Text Bubble */}
                <div
                  className={`px-4 py-3 rounded-2xl text-sm leading-relaxed ${
                    isCoach
                      ? 'bg-slate-100 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/40 text-slate-800 dark:text-slate-200 rounded-tl-sm'
                      : 'bg-gradient-to-tr from-emerald-500 to-indigo-500 text-white rounded-tr-sm shadow-sm'
                  }`}
                >
                  <p>{msg.text}</p>
                </div>

                {/* Micro-Habit Highlight Box */}
                {isCoach && msg.alternative && (
                  <motion.div
                    initial={{ opacity: 0, y: 5 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-1.5 p-3 rounded-xl border border-emerald-500/20 dark:border-emerald-500/10 bg-emerald-500/5 dark:bg-emerald-550/5 text-emerald-700 dark:text-emerald-400 flex flex-col gap-1 shadow-sm"
                  >
                    <span className="text-[10px] font-extrabold uppercase tracking-wider flex items-center gap-1">
                      <Sparkles className="h-3 w-3" /> Actionable Micro-Habit
                    </span>
                    <p className="text-xs font-semibold leading-relaxed">
                      {msg.alternative}
                    </p>
                  </motion.div>
                )}

                {/* Speak button for coach bubble */}
                {isCoach && (
                  <button
                    onClick={() => handleSpeak(msg.text + (msg.alternative ? " Here is your alternative: " + msg.alternative : ""))}
                    className="self-start text-[10px] font-bold text-slate-400 hover:text-slate-600 dark:hover:text-slate-300 mt-1 pl-1 flex items-center gap-1 transition-all"
                  >
                    <Volume2 className="h-3 w-3" /> Speak this response
                  </button>
                )}
              </div>

              {!isCoach && (
                <div className="h-8 w-8 rounded-full bg-indigo-500/10 dark:bg-indigo-500/20 flex items-center justify-center text-indigo-600 dark:text-indigo-400 flex-shrink-0">
                  <User className="h-4 w-4" />
                </div>
              )}
            </div>
          );
        })}

        {/* Typing indicator */}
        {isTyping && (
          <div className="flex items-start gap-3 justify-start">
            <div className="h-8 w-8 rounded-full bg-slate-900 border border-slate-800 flex items-center justify-center text-emerald-400">
              <Zap className="h-4 w-4" />
            </div>
            <div className="px-4 py-3 rounded-2xl bg-slate-100 dark:bg-slate-900 border border-slate-200/50 dark:border-slate-800/40 text-slate-500 dark:text-slate-400 text-sm rounded-tl-sm flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 bg-slate-400 dark:bg-slate-650 rounded-full animate-bounce" style={{ animationDelay: '0s' }} />
              <span className="w-1.5 h-1.5 bg-slate-400 dark:bg-slate-650 rounded-full animate-bounce" style={{ animationDelay: '0.15s' }} />
              <span className="w-1.5 h-1.5 bg-slate-400 dark:bg-slate-650 rounded-full animate-bounce" style={{ animationDelay: '0.3s' }} />
            </div>
          </div>
        )}

        <div ref={messagesEndRef} />
      </div>

      {/* Input Form */}
      <form onSubmit={handleSend} className="relative flex items-center gap-2">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="I am feeling too lazy to exercise today..."
          className="w-full pl-4 pr-12 py-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-950/50 text-sm text-slate-800 dark:text-slate-250 placeholder-slate-400 dark:placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 dark:focus:border-indigo-500 transition-all"
        />
        <button
          type="submit"
          className="absolute right-1.5 p-2 rounded-lg bg-gradient-to-tr from-emerald-500 to-indigo-500 text-white hover:from-emerald-600 hover:to-indigo-600 shadow-sm transition-all focus:outline-none focus:ring-2 focus:ring-indigo-500/25"
        >
          <Send className="h-4 w-4" />
        </button>
      </form>
    </div>
  );
};
