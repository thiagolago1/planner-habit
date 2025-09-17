import { ref, computed } from 'vue';
import { defineStore } from 'pinia';
import { toISODate } from '../utils/date';

export type Habit = {
  id: string;
  title: string;
  description?: string;
  color?: string;
  createdAt: string;
  completions: string[];
};

const STORAGE_KEY = 'habit-tracker:habits:v1';

function genId() {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

function loadFromStorage(): Habit[] {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return [];
  try {
    return JSON.parse(raw) as Habit[];
  } catch {
    return [];
  }
}

export const useHabitsStore = defineStore('habits', () => {
  const habits = ref<Habit[]>(loadFromStorage());

  const total = computed(() => habits.value.length);

  function persist() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(habits.value));
  }

  function addHabit(payload: { title: string; description?: string; color?: string }) {
    const h: Habit = {
      id: genId(),
      title: payload.title,
      description: payload.description,
      color: payload.color || '#6C8EF5',
      createdAt: new Date().toISOString(),
      completions: [],
    };
    habits.value.push(h);
    persist();
    return h;
  }

  function updateHabit(id: string, updates: Partial<Habit>) {
    const h = habits.value.find((x) => x.id === id);
    if (!h) return;
    Object.assign(h, updates);
    persist();
  }

  function removeHabit(id: string) {
    habits.value = habits.value.filter((h) => h.id !== id);
    persist();
  }

  function toggleCompletion(id: string, date = toISODate()) {
    const h = habits.value.find((x) => x.id === id);
    if (!h) return;
    const idx = h.completions.indexOf(date);
    if (idx === -1) h.completions.push(date);
    else h.completions.splice(idx, 1);
    persist();
  }

  function isCompletedOn(h: Habit, date: string) {
    return h.completions.includes(date);
  }

  function completedCount(date = toISODate()) {
    return habits.value.filter((h) => h.completions.includes(date)).length;
  }

  function progressForDate(date = toISODate()) {
    if (total.value === 0) return 0;
    return Math.round((completedCount(date) / total.value) * 100);
  }

  return {
    habits,
    total,
    addHabit,
    updateHabit,
    removeHabit,
    toggleCompletion,
    isCompletedOn,
    completedCount,
    progressForDate,
    persist,
  };
});
