<template>
  <article class="habit-card">
    <div class="left">
      <div class="color" :style="{ background: habit.color }"></div>
      <div>
        <h3>{{ habit.title }}</h3>
        <p v-if="habit.description">{{ habit.description }}</p>
      </div>
    </div>

    <div class="actions">
      <button @click="onToggle" :aria-pressed="completedToday">
        {{ completedToday ? '✔' : '○' }}
      </button>
      <button @click="$emit('edit', habit.id)">✎</button>
      <button @click="$emit('delete', habit.id)">🗑</button>
    </div>
  </article>
</template>

<script setup lang="ts">
import { computed } from 'vue';
import type { Habit } from '../stores/habits';
import { toISODate } from '../utils/date';

defineOptions({
  name: 'HabitCard',
});

const props = defineProps<{ habit: Habit }>();
const emit = defineEmits<{
  (e: 'toggle', id: string, date: string): void;
  (e: 'edit', id: string): void;
  (e: 'delete', id: string): void;
}>();

const today = toISODate();
const completedToday = computed(() => props.habit.completions.includes(today));

function onToggle() {
  emit('toggle', props.habit.id, today);
}
</script>

<style scoped>
.habit-card {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 20px;
  border-radius: 12px;
  background-color: #333454;
  border: 2px solid transparent;
  transition: all 0.3s ease;
  cursor: pointer;
}

.habit-card:hover {
  background-color: #333;
  border-color: #6c8ef5;
  transform: translateY(-2px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3);
}

.left {
  display: flex;
  gap: 16px;
  align-items: center;
  flex: 1;
}

.color {
  width: 20px;
  height: 20px;
  border-radius: 50%;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
}

.left h3 {
  color: #fff;
  font-size: 1.2rem;
  font-weight: 600;
  margin: 0 0 4px 0;
}

.left p {
  color: #aaa;
  font-size: 0.9rem;
  margin: 0;
  line-height: 1.4;
}

.actions {
  display: flex;
  gap: 8px;
  align-items: center;
}

.actions button {
  width: 40px;
  height: 40px;
  border: none;
  border-radius: 8px;
  background-color: #555;
  color: #fff;
  font-size: 1.2rem;
  cursor: pointer;
  transition: all 0.3s ease;
  display: flex;
  align-items: center;
  justify-content: center;
}

.actions button:hover {
  background-color: #6c8ef5;
  transform: scale(1.1);
}

.actions button:first-child {
  background-color: #4caf50;
}

.actions button:first-child:hover {
  background-color: #45a049;
}

.actions button:last-child {
  background-color: #f44336;
}

.actions button:last-child:hover {
  background-color: #da190b;
}

@media (max-width: 768px) {
  .habit-card {
    padding: 16px;
  }

  .left {
    gap: 12px;
  }

  .left h3 {
    font-size: 1.1rem;
  }

  .actions button {
    width: 36px;
    height: 36px;
    font-size: 1rem;
  }
}
</style>
