<template>
  <div>
    <div class="controls">
      <input v-model="q" placeholder="Buscar hábito..." />
      <button @click="openNew">Novo hábito</button>
    </div>

    <div class="list">
      <HabitCard
        v-for="h in filtered"
        :key="h.id"
        :habit="h"
        @toggle="onToggle"
        @edit="onEdit"
        @delete="onDelete"
      />
      <p v-if="filtered.length === 0">Nenhum hábito encontrado.</p>
    </div>

    <div v-if="showForm" class="modal">
      <HabitForm :model="editing" @save="onSave" @cancel="closeForm" />
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue';
import { useHabitsStore } from '../stores/habits';
import type { Habit } from '../stores/habits';
import HabitCard from './HabitCard.vue';
import HabitForm from './HabitForm.vue';

defineOptions({
  name: 'HabitList',
});

const store = useHabitsStore();
const q = ref('');
const showForm = ref(false);
const editing = ref<Habit | undefined>(undefined);

const filtered = computed(() => {
  const term = q.value.trim().toLowerCase();
  if (!term) return store.habits;
  return store.habits.filter(
    (h) =>
      h.title.toLowerCase().includes(term) || (h.description || '').toLowerCase().includes(term),
  );
});

function openNew() {
  editing.value = null;
  showForm.value = true;
}
function closeForm() {
  showForm.value = false;
}

function onToggle(id: string) {
  store.toggleCompletion(id);
}
function onEdit(id: string) {
  editing.value = store.habits.find((h) => h.id === id);
  showForm.value = true;
}
function onDelete(id: string) {
  if (confirm('Excluir hábito?')) store.removeHabit(id);
}

function onSave(payload: any) {
  if (payload.id) {
    const { id, ...updates } = payload;
    store.updateHabit(id, updates);
  } else {
    store.addHabit(payload);
  }
  closeForm();
}
</script>

<style scoped>
.controls {
  display: flex;
  gap: 12px;
  margin-bottom: 20px;
  align-items: center;
}

.controls input {
  flex: 1;
  padding: 12px 16px;
  border: 2px solid #555;
  border-radius: 8px;
  background-color: #333454;
  color: #fff;
  font-size: 1rem;
  transition: all 0.3s ease;
}

.controls input:focus {
  outline: none;
  border-color: #6c8ef5;
  background-color: #333;
}

.controls input::placeholder {
  color: #aaa;
}

.controls button {
  padding: 12px 24px;
  background: linear-gradient(135deg, #6c8ef5, #4a90e2);
  color: #fff;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
  white-space: nowrap;
}

.controls button:hover {
  background: linear-gradient(135deg, #5a7ee5, #3a80d2);
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(108, 142, 245, 0.3);
}

.list {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

.list p {
  text-align: center;
  color: #aaa;
  font-size: 1.1rem;
  margin: 40px 0;
  padding: 20px;
  background-color: #333454;
  border-radius: 10px;
  border: 2px dashed #555;
}

.modal {
  position: fixed;
  inset: 0;
  display: flex;
  align-items: center;
  justify-content: center;
  background: rgba(0, 0, 0, 0.7);
  backdrop-filter: blur(4px);
  z-index: 1000;
}

@media (max-width: 768px) {
  .controls {
    flex-direction: column;
    gap: 10px;
  }

  .controls input {
    width: 100%;
  }

  .controls button {
    width: 100%;
  }
}
</style>
