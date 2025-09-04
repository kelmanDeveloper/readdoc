<script setup>
import AppHeader from './components/ui/AppHeader.vue'
import Dashboard from './pages/Dashboard.vue'
</script>

<template>
  <div id="app">
    <AppHeader username="Username" />
    <Dashboard />
  </div>
</template>

<style>
#app {
  min-height: 100vh;
  background: #f5f5f5;
}
</style>
