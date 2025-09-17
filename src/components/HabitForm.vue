<template>
  <div class="habit-form-container">
    <form @submit.prevent="onSubmit" class="habit-form">
      <h3>{{ model ? 'Editar Hábito' : 'Novo Hábito' }}</h3>

      <div class="form-group">
        <label for="title">Título *</label>
        <input id="title" v-model="title" placeholder="Digite o título do hábito" required />
      </div>

      <div class="form-group">
        <label for="description">Descrição</label>
        <input id="description" v-model="description" placeholder="Descrição opcional do hábito" />
      </div>

      <div class="form-group">
        <label for="color">Cor</label>
        <div class="color-input-wrapper">
          <input id="color" type="color" v-model="color" class="color-input" />
          <span class="color-preview" :style="{ backgroundColor: color }"></span>
        </div>
      </div>

      <div class="form-actions">
        <button type="button" @click="$emit('cancel')" class="btn-cancel">Cancelar</button>
        <button type="submit" class="btn-save">{{ model ? 'Atualizar' : 'Criar' }} Hábito</button>
      </div>
    </form>
  </div>
</template>

<script setup lang="ts">
import { ref, watch } from 'vue';
import type { Habit } from '../stores/habits';

defineOptions({
  name: 'HabitForm',
});

const props = defineProps<{ model?: Habit | null }>();
const emit = defineEmits<{
  (e: 'save', payload: Habit | { title: string; description?: string; color?: string }): void;
  (e: 'cancel'): void;
}>();

const title = ref(props.model?.title ?? '');
const description = ref(props.model?.description ?? '');
const color = ref(props.model?.color ?? '#6C8EF5');

watch(
  () => props.model,
  (m) => {
    title.value = m?.title ?? '';
    description.value = m?.description ?? '';
    color.value = m?.color ?? '#6C8EF5';
  },
);

function onSubmit() {
  emit('save', {
    id: props.model?.id,
    title: title.value.trim(),
    description: description.value.trim(),
    color: color.value,
  });
}
</script>

<style scoped>
.habit-form-container {
  background-color: #333454;
  border-radius: 12px;
  padding: 30px;
  max-width: 500px;
  width: 100%;
  border: 2px solid transparent;
  transition: all 0.3s ease;
}

.habit-form-container:hover {
  border-color: #6c8ef5;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3);
}

.habit-form h3 {
  color: #fff;
  font-size: 1.5rem;
  font-weight: 600;
  margin: 0 0 24px 0;
  text-align: center;
}

.form-group {
  margin-bottom: 20px;
}

.form-group label {
  display: block;
  color: #fff;
  font-size: 0.9rem;
  font-weight: 500;
  margin-bottom: 8px;
}

.form-group input[type='text'] {
  width: 100%;
  padding: 12px 16px;
  border: 2px solid #555;
  border-radius: 8px;
  background-color: #333;
  color: #fff;
  font-size: 1rem;
  transition: all 0.3s ease;
  box-sizing: border-box;
}

.form-group input[type='text']:focus {
  outline: none;
  border-color: #6c8ef5;
  background-color: #444;
  box-shadow: 0 0 0 3px rgba(108, 142, 245, 0.1);
}

.form-group input[type='text']::placeholder {
  color: #aaa;
}

.color-input-wrapper {
  display: flex;
  align-items: center;
  gap: 12px;
}

.color-input {
  width: 50px;
  height: 50px;
  border: none;
  border-radius: 8px;
  cursor: pointer;
  background: none;
  padding: 0;
}

.color-input::-webkit-color-swatch-wrapper {
  padding: 0;
  border-radius: 8px;
  border: 2px solid #555;
}

.color-input::-webkit-color-swatch {
  border: none;
  border-radius: 6px;
}

.color-preview {
  width: 30px;
  height: 30px;
  border-radius: 50%;
  border: 2px solid #555;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.3);
}

.form-actions {
  display: flex;
  gap: 12px;
  margin-top: 30px;
}

.btn-cancel,
.btn-save {
  flex: 1;
  padding: 12px 24px;
  border: none;
  border-radius: 8px;
  font-size: 1rem;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.3s ease;
}

.btn-cancel {
  background-color: #555;
  color: #fff;
}

.btn-cancel:hover {
  background-color: #666;
  transform: translateY(-2px);
}

.btn-save {
  background: linear-gradient(135deg, #6c8ef5, #4a90e2);
  color: #fff;
}

.btn-save:hover {
  background: linear-gradient(135deg, #5a7ee5, #3a80d2);
  transform: translateY(-2px);
  box-shadow: 0 4px 12px rgba(108, 142, 245, 0.3);
}

@media (max-width: 768px) {
  .habit-form-container {
    padding: 20px;
    margin: 10px;
  }

  .habit-form h3 {
    font-size: 1.3rem;
  }

  .form-actions {
    flex-direction: column;
  }

  .btn-cancel,
  .btn-save {
    width: 100%;
  }
}
</style>
