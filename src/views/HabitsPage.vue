<template>
  <div id="app-habits-page">
    <div class="app-habits-header">
      <h1>Meus Hábitos</h1>
      <div class="progress-card">
        <div class="progress-info">
          <span class="progress-label">Progresso hoje</span>
          <span class="progress-value">{{ store.progressForDate() }}%</span>
        </div>
        <div class="progress-bar">
          <div class="progress-fill" :style="{ width: store.progressForDate() + '%' }"></div>
        </div>
      </div>
    </div>

    <div class="app-habits-content">
      <HabitList />
    </div>
  </div>
</template>

<script setup lang="ts">
import HabitList from '../components/HabitList.vue';
import { useHabitsStore } from '../stores/habits';

defineOptions({
  name: 'HabitsPage',
});

const store = useHabitsStore();
</script>

<style scoped>
#app-habits-page {
  min-height: 100vh;
  padding: 20px;
}

.app-habits-header {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 20px;
  margin-bottom: 30px;
}

.app-habits-header h1 {
  color: #fff;
  font-size: 2.5rem;
  margin: 0;
  text-align: center;
}

.progress-card {
  background-color: #333454;
  border-radius: 10px;
  padding: 20px;
  width: 100%;
  max-width: 400px;
  transition: all 0.3s ease;
}

.progress-card:hover {
  background-color: #333;
}

.progress-info {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 15px;
}

.progress-label {
  color: #fff;
  font-size: 1.1rem;
  font-weight: 500;
}

.progress-value {
  color: #6c8ef5;
  font-size: 1.5rem;
  font-weight: bold;
}

.progress-bar {
  width: 100%;
  height: 8px;
  background-color: #555;
  border-radius: 4px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: linear-gradient(90deg, #6c8ef5, #4a90e2);
  border-radius: 4px;
  transition: width 0.3s ease;
}

.app-habits-content {
  max-width: 800px;
  margin: 0 auto;
}

@media (max-width: 768px) {
  .app-habits-header h1 {
    font-size: 2rem;
  }

  .progress-card {
    padding: 15px;
  }

  .progress-info {
    flex-direction: column;
    gap: 10px;
    text-align: center;
  }
}
</style>
