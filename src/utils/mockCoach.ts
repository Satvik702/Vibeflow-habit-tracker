export interface CoachResponse {
  text: string;
  alternative: string;
  category: string;
}

const INTROS = [
  "I hear you, champ. Let's break this down.",
  "Totally understandable. We are playing the long game here.",
  "No stress! A tiny step is infinitely better than zero steps.",
  "Your future self is watching you right now, rooting for you.",
  "Energy flows where attention goes. Let's adjust our lens.",
  "Action cures fear and inertia. Let's make it super simple."
];

export function generateCoachResponse(input: string): CoachResponse {
  const cleanInput = input.toLowerCase();

  // 1. Exercise / Workout
  if (cleanInput.includes("exercise") || cleanInput.includes("workout") || cleanInput.includes("gym") || cleanInput.includes("run") || cleanInput.includes("sport") || cleanInput.includes("cardio") || cleanInput.includes("walk")) {
    return {
      text: `${getRandomIntro()} You don't need to run a marathon or spend an hour lifting weights today. Just show up for yourself. We are building the identity of an active person, not just burning calories.`,
      alternative: "Put on your sneakers and walk outside for exactly 2 minutes (or do 5 squats right now). If you want to stop after that, you have full permission!",
      category: "Health"
    };
  }

  // 2. Read / Study
  if (cleanInput.includes("read") || cleanInput.includes("study") || cleanInput.includes("book") || cleanInput.includes("learn") || cleanInput.includes("class") || cleanInput.includes("exam") || cleanInput.includes("homework")) {
    return {
      text: `${getRandomIntro()} Overwhelmed by the chapter or book? Let's take the pressure off. Reading or studying isn't an all-or-nothing game. Start so small it's impossible to fail.`,
      alternative: "Open your book or document and read exactly one sentence. Just one. Let your curiosity take over from there, or close the book.",
      category: "Mind"
    };
  }

  // 3. Meditate / Sleep / Relax / Stress / Anxiety
  if (cleanInput.includes("meditate") || cleanInput.includes("relax") || cleanInput.includes("stress") || cleanInput.includes("anxious") || cleanInput.includes("sleep") || cleanInput.includes("tired") || cleanInput.includes("exhausted")) {
    return {
      text: `${getRandomIntro()} When you're running on empty, pushing harder isn't the answer—recharging is. Meditating or resting isn't lazy; it is strategic recovery.`,
      alternative: "Close your eyes right now, sit upright, and take 3 slow, deep diaphragmatic breaths (inhale for 4s, hold for 4s, exhale for 6s). Feel your pulse slow down.",
      category: "Mind"
    };
  }

  // 4. Hydrate / Water
  if (cleanInput.includes("water") || cleanInput.includes("hydrate") || cleanInput.includes("drink")) {
    return {
      text: `${getRandomIntro()} Hydration directly controls your brainpower and physical energy. If you're feeling sluggish, your cells are probably crying for water.`,
      alternative: "Walk to the kitchen, pour a single glass of water, and drink just three sips. You don't even have to finish it, just get started.",
      category: "Health"
    };
  }

  // 5. Code / Work / Write / Focus / Clean
  if (cleanInput.includes("code") || cleanInput.includes("work") || cleanInput.includes("write") || cleanInput.includes("focus") || cleanInput.includes("project") || cleanInput.includes("clean") || cleanInput.includes("email")) {
    return {
      text: `${getRandomIntro()} Procrastination is just a struggle to manage emotions, not time. The friction is always in the transition of starting. Let's make the start friction-free.`,
      alternative: "Open your code editor or project workspace, type a single line of code (or a single sentence), and save it. That is your win for this hour.",
      category: "Work"
    };
  }

  // 6. Generic Lazy / Procrastinating / Too hard
  if (cleanInput.includes("lazy") || cleanInput.includes("unmotivated") || cleanInput.includes("procrastinate") || cleanInput.includes("hard") || cleanInput.includes("cant") || cleanInput.includes("don't want") || cleanInput.includes("bored")) {
    return {
      text: `${getRandomIntro()} Motivation is a myth—action precedes motivation, not the other way around. Don't wait to 'feel like' doing it. Let's scale it down to a micro-win.`,
      alternative: "Set a timer on your phone for exactly 60 seconds. Do any tiny action towards one of your habits until the timer rings. Then stop.",
      category: "General"
    };
  }

  // Default fallback
  return {
    text: "I hear you. Every giant tree starts as a tiny seed, and every streak is built one day at a time. Do not let what you cannot do interfere with what you can do.",
    alternative: "Choose one habit on your list, and do the absolute smallest version of it right now. Take 30 seconds. That is progress.",
    category: "General"
  };
}

function getRandomIntro(): string {
  const idx = Math.floor(Math.random() * INTROS.length);
  return INTROS[idx];
}

export function speakResponse(text: string, onStart?: () => void, onEnd?: () => void) {
  if (typeof window === 'undefined' || !window.speechSynthesis) return;

  // Cancel any ongoing speech
  window.speechSynthesis.cancel();

  // Create utterance
  const fullText = text;
  const utterance = new SpeechSynthesisUtterance(fullText);
  
  utterance.rate = 1.05; // Slightly faster for an energetic response
  utterance.pitch = 1.05; // Slightly higher/friendly tone
  
  if (onStart) utterance.onstart = onStart;
  if (onEnd) utterance.onend = onEnd;
  utterance.onerror = () => {
    if (onEnd) onEnd();
  };

  // Find a high-quality English voice if possible
  const voices = window.speechSynthesis.getVoices();
  const englishVoice = voices.find(
    v => v.lang.startsWith('en') && 
    (v.name.includes('Google') || v.name.includes('Samantha') || v.name.includes('Daniel') || v.name.includes('Premium'))
  );
  
  if (englishVoice) {
    utterance.voice = englishVoice;
  }

  window.speechSynthesis.speak(utterance);
}
