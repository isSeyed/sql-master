// SQL Master — LocalStorage State, Streak & Progress Manager

const STORAGE_KEY = 'sql_master_progress_v1';

function getTodayKey() {
  const now = new Date();
  const y = now.getFullYear();
  const m = String(now.getMonth() + 1).padStart(2, '0');
  const d = String(now.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function getYesterdayKey() {
  const dt = new Date();
  dt.setDate(dt.getDate() - 1);
  const y = dt.getFullYear();
  const m = String(dt.getMonth() + 1).padStart(2, '0');
  const d = String(dt.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

function createDefaultState() {
  return {
    version: 1,
    completedExercises: {}, // { [exerciseId]: { completedAt, mode, attempts } }
    watchedLessons: {},     // { [lessonNumber]: true }
    xp: 0,
    streak: 0,
    lastPracticeDate: null,
    dailyCount: 0,
    dailyDate: getTodayKey(),
    dailyGoal: 5,
    preferredMode: 'blocks', // 'blocks' | 'typing'
    theme: 'dark',           // 'dark' | 'light'
    bestSpeedScore: 0,
    startDate: getTodayKey()
  };
}

class ProgressStore {
  constructor() {
    this.state = this.load();
    this.listeners = new Set();
  }

  load() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultState();
      const parsed = JSON.parse(raw);
      const merged = { ...createDefaultState(), ...parsed };
      // Normalize daily counter if day rolled over
      const today = getTodayKey();
      if (merged.dailyDate !== today) {
        merged.dailyDate = today;
        merged.dailyCount = 0;
      }
      // Check if streak expired (neither today nor yesterday practiced)
      if (
        merged.lastPracticeDate &&
        merged.lastPracticeDate !== today &&
        merged.lastPracticeDate !== getYesterdayKey()
      ) {
        merged.streak = 0;
      }
      return merged;
    } catch {
      return createDefaultState();
    }
  }

  save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
    } catch {
      // Ignore storage quota errors gracefully
    }
    for (const fn of this.listeners) {
      fn(this.state);
    }
  }

  subscribe(fn) {
    this.listeners.add(fn);
    return () => this.listeners.delete(fn);
  }

  get() {
    return this.state;
  }

  setTheme(theme) {
    this.state.theme = theme === 'light' ? 'light' : 'dark';
    this.save();
  }

  setPreferredMode(mode) {
    this.state.preferredMode = mode === 'typing' ? 'typing' : 'blocks';
    this.save();
  }

  setDailyGoal(goal) {
    const n = Math.max(1, Math.min(20, Number(goal) || 5));
    this.state.dailyGoal = n;
    this.save();
  }

  toggleLessonWatched(lessonId) {
    const key = String(lessonId);
    if (this.state.watchedLessons[key]) {
      delete this.state.watchedLessons[key];
    } else {
      this.state.watchedLessons[key] = true;
    }
    this.save();
  }

  isLessonWatched(lessonId) {
    return Boolean(this.state.watchedLessons[String(lessonId)]);
  }

  isExerciseCompleted(exerciseId) {
    return Boolean(this.state.completedExercises[exerciseId]);
  }

  markExerciseCompleted(exerciseId, mode = 'typing', xpReward = 20) {
    const today = getTodayKey();
    const alreadyDone = Boolean(this.state.completedExercises[exerciseId]);

    if (this.state.dailyDate !== today) {
      this.state.dailyDate = today;
      this.state.dailyCount = 0;
    }

    if (this.state.lastPracticeDate !== today) {
      if (this.state.lastPracticeDate === getYesterdayKey()) {
        this.state.streak += 1;
      } else {
        this.state.streak = 1;
      }
      this.state.lastPracticeDate = today;
    }

    this.state.completedExercises[exerciseId] = {
      completedAt: new Date().toISOString(),
      mode,
      count: (this.state.completedExercises[exerciseId]?.count || 0) + 1
    };

    if (!alreadyDone) {
      // Typing mode grants a small mastery bonus!
      const bonus = mode === 'typing' ? 5 : 0;
      this.state.xp += xpReward + bonus;
      this.state.dailyCount += 1;
    } else {
      // Small review XP
      this.state.xp += 5;
    }

    this.save();
    return { newlyCompleted: !alreadyDone, xpEarned: alreadyDone ? 5 : xpReward + (mode === 'typing' ? 5 : 0) };
  }

  recordSpeedDrill(score) {
    if (score > (this.state.bestSpeedScore || 0)) {
      this.state.bestSpeedScore = score;
    }
    this.state.xp += score * 10;
    this.save();
  }

  getRoadmapDay() {
    try {
      const start = new Date(`${this.state.startDate}T00:00:00`);
      const now = new Date(`${getTodayKey()}T00:00:00`);
      const diff = Math.floor((now - start) / 86400000) + 1;
      return Math.max(1, Math.min(30, diff));
    } catch {
      return 1;
    }
  }

  exportJSON() {
    return JSON.stringify(this.state, null, 2);
  }

  importJSON(rawText) {
    const parsed = JSON.parse(rawText);
    if (!parsed || typeof parsed !== 'object' || !parsed.completedExercises) {
      throw new Error('فایل پشتیبان معتبر نیست.');
    }
    this.state = { ...createDefaultState(), ...parsed };
    this.save();
  }

  resetAll() {
    this.state = createDefaultState();
    this.save();
  }
}

export const store = new ProgressStore();
