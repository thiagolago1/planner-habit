<template>
  <nav class="app-navigation">
    <div class="nav-container">
      <RouterLink to="/" class="nav-brand">
        <span class="brand-icon">🎯</span>
        <span class="brand-text">Habit Planner</span>
      </RouterLink>

      <div class="nav-links">
        <RouterLink to="/" class="nav-link" :class="{ active: $route.path === '/' }">
          <span class="nav-icon">🏠</span>
          <span class="nav-text">Dashboard</span>
        </RouterLink>

        <RouterLink to="/habits" class="nav-link" :class="{ active: $route.path === '/habits' }">
          <span class="nav-icon">📝</span>
          <span class="nav-text">Hábitos</span>
        </RouterLink>

        <RouterLink
          to="/statistics"
          class="nav-link"
          :class="{ active: $route.path === '/statistics' }"
        >
          <span class="nav-icon">📊</span>
          <span class="nav-text">Estatísticas</span>
        </RouterLink>
      </div>
    </div>
  </nav>
</template>

<script setup lang="ts">
defineOptions({
  name: 'AppNavigation',
});
</script>

<style scoped>
.app-navigation {
  background: linear-gradient(135deg, #333454, #2a2a3e);
  border-bottom: 2px solid #6c8ef5;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.3);
  position: sticky;
  top: 0;
  z-index: 100;
}

.nav-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  display: flex;
  align-items: center;
  justify-content: space-between;
  height: 70px;
}

.nav-brand {
  display: flex;
  align-items: center;
  gap: 12px;
  text-decoration: none;
  color: #fff;
  font-size: 1.5rem;
  font-weight: 700;
  transition: all 0.3s ease;
}

.nav-brand:hover {
  color: #6c8ef5;
  transform: scale(1.05);
}

.brand-icon {
  font-size: 2rem;
  filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.3));
}

.brand-text {
  background: linear-gradient(135deg, #6c8ef5, #4a90e2);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

.nav-links {
  display: flex;
  gap: 8px;
  align-items: center;
}

.nav-link {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 12px 20px;
  text-decoration: none;
  color: #aaa;
  border-radius: 8px;
  transition: all 0.3s ease;
  position: relative;
  overflow: hidden;
}

.nav-link::before {
  content: '';
  position: absolute;
  top: 0;
  left: -100%;
  width: 100%;
  height: 100%;
  background: linear-gradient(90deg, transparent, rgba(108, 142, 245, 0.1), transparent);
  transition: left 0.5s ease;
}

.nav-link:hover::before {
  left: 100%;
}

.nav-link:hover {
  color: #fff;
  background-color: rgba(108, 142, 245, 0.1);
  transform: translateY(-2px);
}

.nav-link.active {
  color: #6c8ef5;
  background: linear-gradient(135deg, rgba(108, 142, 245, 0.2), rgba(74, 144, 226, 0.2));
  border: 1px solid rgba(108, 142, 245, 0.3);
  box-shadow: 0 4px 15px rgba(108, 142, 245, 0.2);
}

.nav-icon {
  font-size: 1.2rem;
  filter: drop-shadow(0 1px 2px rgba(0, 0, 0, 0.3));
}

.nav-text {
  font-weight: 500;
  font-size: 0.95rem;
}

@media (max-width: 768px) {
  .nav-container {
    padding: 0 15px;
    height: 60px;
  }

  .nav-brand {
    font-size: 1.3rem;
  }

  .brand-text {
    display: none;
  }

  .nav-links {
    gap: 4px;
  }

  .nav-link {
    padding: 10px 16px;
  }

  .nav-text {
    display: none;
  }

  .nav-icon {
    font-size: 1.4rem;
  }
}

@media (max-width: 480px) {
  .nav-container {
    padding: 0 10px;
  }

  .nav-link {
    padding: 8px 12px;
  }
}
</style>
