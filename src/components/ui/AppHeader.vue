<template>
  <header class="app-header">
    <div class="header-container">
      <h1 class="app-title">MyApp</h1>
      <div class="user-info">
        <span class="username">{{ username }}</span>
      </div>
    </div>
  </header>
</template>

<script setup>
import { defineProps } from 'vue';

const props = defineProps({
  username: {
    type: String,
    default: 'Username'
  }
});
</script>

<style scoped>
.app-header {
  background: white;
  padding: 1rem 0;
  border-bottom: 1px solid #e0e0e0;
}

.header-container {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 2rem;
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.app-title {
  font-family: 'Montserrat', sans-serif;
  font-size: 2rem;
  font-weight: 600;
  color: #333;
  margin: 0;
}

.user-info {
  display: flex;
  align-items: center;
}

.username {
  font-family: 'Montserrat', sans-serif;
  font-size: 0.875rem;
  color: #666;
  font-weight: 500;
}
</style>