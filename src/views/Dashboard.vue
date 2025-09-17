<template>
  <div id="app-dashboard">
    <div class="app-dashboard-title">
      <h1>Planner de Hábitos</h1>
    </div>

    <div class="app-dashboard-card">
      <div v-for="card in cardDashboard" :key="card.id" class="app-dashboard-card-content">
        <RouterLink :to="card.route">
          <h2>{{ card.title }}</h2>
          <p>{{ card.description }}</p>
        </RouterLink>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import type { CardDashboard } from '@/types';

defineOptions({
  name: 'AppDashboard',
});

const cardDashboard: CardDashboard[] = [
  {
    id: 1,
    title: 'Lista de Hábitos',
    description: 'A sua listagem de hábitos',
    route: '/habits',
  },
  {
    id: 2,
    title: 'Estatísticas',
    description: 'As suas estatísticas',
    route: '/statistics',
  },
];
</script>

<style scoped>
.app-dashboard-title {
  display: flex;
  justify-content: center;
  align-items: center;
  color: #fff;
  margin-top: 20px;
}

.app-dashboard-card {
  display: flex;
  justify-content: center;
  flex-direction: row;
  align-items: center;
  color: #fff;
  margin-top: 20px;
  gap: 50px;
}

.app-dashboard-card-content {
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  gap: 10px;
  background-color: #333454;
  width: 200px;
  height: 200px;
  border-radius: 10px;
  padding: 10px;
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    background-color: #333;
  }

  a {
    text-decoration: none;
    color: inherit;

    &:hover {
      text-decoration: none;
      color: inherit;
    }

    &:visited {
      color: inherit;
    }
  }
}
</style>
