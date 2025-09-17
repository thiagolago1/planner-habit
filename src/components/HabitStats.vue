<template>
  <div class="chart-wrapper">
    <canvas ref="canvas"></canvas>
  </div>
</template>

<script setup lang="ts">
import { onMounted, ref, watch } from 'vue';
import Chart from 'chart.js/auto';
import { daysBefore } from '../utils/date';
import { useHabitsStore } from '../stores/habits';

defineOptions({
  name: 'HabitStats',
});

const store = useHabitsStore();
const canvas = ref<HTMLCanvasElement | null>(null);
let chart: Chart | null = null;

function buildData() {
  const labels = daysBefore(7);
  const total = store.total || 0;
  const data = labels.map((day) => {
    if (total === 0) return 0;
    const completed = store.habits.filter((h) => h.completions.includes(day)).length;
    return Math.round((completed / total) * 100);
  });
  return { labels, data };
}

onMounted(() => {
  const ctx = canvas.value!.getContext('2d')!;
  const { labels, data } = buildData();
  chart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels,
      datasets: [
        {
          label: 'Progresso (%)',
          data,
          backgroundColor: 'rgba(108, 142, 245, 0.8)',
          borderColor: '#6c8ef5',
          borderWidth: 2,
          borderRadius: 6,
          borderSkipped: false,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          labels: {
            color: '#fff',
            font: {
              size: 14,
              weight: '500',
            },
          },
        },
      },
      scales: {
        x: {
          ticks: {
            color: '#aaa',
            font: {
              size: 12,
            },
          },
          grid: {
            color: 'rgba(255, 255, 255, 0.1)',
          },
        },
        y: {
          beginAtZero: true,
          max: 100,
          ticks: {
            color: '#aaa',
            font: {
              size: 12,
            },
            callback: function (value) {
              return value + '%';
            },
          },
          grid: {
            color: 'rgba(255, 255, 255, 0.1)',
          },
        },
      },
      animation: {
        duration: 1000,
        easing: 'easeInOutQuart',
      },
    },
  });
});

watch(
  () => store.habits.map((h) => h.completions.length),
  () => {
    if (!chart) return;
    const { labels, data } = buildData();
    chart.data.labels = labels;
    chart.data.datasets![0].data = data;
    chart.update();
  },
);
</script>

<style scoped>
.chart-wrapper {
  position: relative;
  height: 400px;
  width: 100%;
  background: linear-gradient(135deg, rgba(108, 142, 245, 0.1), rgba(74, 144, 226, 0.1));
  border-radius: 8px;
  padding: 20px;
  border: 1px solid rgba(108, 142, 245, 0.2);
}

.chart-wrapper canvas {
  max-height: 100%;
  max-width: 100%;
}

@media (max-width: 768px) {
  .chart-wrapper {
    height: 300px;
    padding: 15px;
  }
}
</style>
