<template>
  <component :is="layout">
    <div>
      <h2 class="text-2xl mb-4">About</h2>
      <p>This is an example about page.</p>
    </div>
  </component>
</template>

<script setup>
import MainLayout from '../layouts/MainLayout.vue'
const layout = MainLayout
</script>
