export interface Habit {
  id: string;
  name: string;
  category: 'Health' | 'Mind' | 'Work' | string;
  createdAt: string; // ISO String
}

export interface HabitLog {
  [date: string]: { // format: YYYY-MM-DD
    [habitId: string]: boolean;
  };
}

export interface ReflectionLog {
  [date: string]: string; // format: YYYY-MM-DD -> note content
}

export interface UserSettings {
  userName: string;
  theme: 'light' | 'dark';
  enableVoice: boolean;
  reminderTime: string;
}
