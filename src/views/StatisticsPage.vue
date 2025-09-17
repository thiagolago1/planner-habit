<template>
  <div id="app-statistics-page">
    <div class="app-statistics-header">
      <h1>Estatísticas</h1>
      <p class="app-statistics-subtitle">Acompanhe seu progresso e evolução dos hábitos</p>
    </div>

    <div class="app-statistics-content">
      <div class="stats-cards">
        <div class="stat-card">
          <div class="stat-icon">📊</div>
          <div class="stat-info">
            <h3>Total de Hábitos</h3>
            <span class="stat-value">{{ store.total }}</span>
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-icon">✅</div>
          <div class="stat-info">
            <h3>Completados Hoje</h3>
            <span class="stat-value">{{ store.completedCount() }}</span>
          </div>
        </div>

        <div class="stat-card">
          <div class="stat-icon">🎯</div>
          <div class="stat-info">
            <h3>Progresso Hoje</h3>
            <span class="stat-value">{{ store.progressForDate() }}%</span>
          </div>
        </div>
      </div>

      <div class="chart-container">
        <h2>Progresso dos Últimos 7 Dias</h2>
        <HabitStats />
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import HabitStats from '../components/HabitStats.vue';
import { useHabitsStore } from '../stores/habits';

defineOptions({
  name: 'StatisticsPage',
});

const store = useHabitsStore();
</script>

<style scoped>
#app-statistics-page {
  min-height: 100vh;
  padding: 20px;
}

.app-statistics-header {
  text-align: center;
  margin-bottom: 40px;
}

.app-statistics-header h1 {
  color: #fff;
  font-size: 2.5rem;
  margin: 0 0 10px 0;
  font-weight: 700;
}

.app-statistics-subtitle {
  color: #aaa;
  font-size: 1.1rem;
  margin: 0;
}

.app-statistics-content {
  max-width: 1200px;
  margin: 0 auto;
}

.stats-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
  gap: 20px;
  margin-bottom: 40px;
}

.stat-card {
  background-color: #333454;
  border-radius: 12px;
  padding: 24px;
  display: flex;
  align-items: center;
  gap: 16px;
  transition: all 0.3s ease;
  border: 2px solid transparent;
}

.stat-card:hover {
  background-color: #333;
  border-color: #6c8ef5;
  transform: translateY(-4px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3);
}

.stat-icon {
  font-size: 2.5rem;
  width: 60px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  background: linear-gradient(135deg, #6c8ef5, #4a90e2);
  border-radius: 12px;
  box-shadow: 0 4px 15px rgba(108, 142, 245, 0.3);
}

.stat-info h3 {
  color: #fff;
  font-size: 1rem;
  font-weight: 500;
  margin: 0 0 8px 0;
  opacity: 0.9;
}

.stat-value {
  color: #6c8ef5;
  font-size: 2rem;
  font-weight: bold;
  display: block;
}

.chart-container {
  background-color: #333454;
  border-radius: 12px;
  padding: 30px;
  border: 2px solid transparent;
  transition: all 0.3s ease;
}

.chart-container:hover {
  border-color: #6c8ef5;
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3);
}

.chart-container h2 {
  color: #fff;
  font-size: 1.5rem;
  font-weight: 600;
  margin: 0 0 20px 0;
  text-align: center;
}

@media (max-width: 768px) {
  .app-statistics-header h1 {
    font-size: 2rem;
  }

  .stats-cards {
    grid-template-columns: 1fr;
    gap: 16px;
  }

  .stat-card {
    padding: 20px;
  }

  .stat-icon {
    font-size: 2rem;
    width: 50px;
    height: 50px;
  }

  .stat-value {
    font-size: 1.5rem;
  }

  .chart-container {
    padding: 20px;
  }

  .chart-container h2 {
    font-size: 1.3rem;
  }
}
</style>
