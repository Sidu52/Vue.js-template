<template>
  <component :is="layout">
    <div>
      <h2 class="text-2xl">User Details - ID: {{ id }}</h2>
      <p>Example dynamic route using param and props.</p>
    </div>
  </component>
</template>

<script setup>
import { useRoute } from 'vue-router'
import MainLayout from '../layouts/MainLayout.vue'
const layout = MainLayout
const route = useRoute()
const id = route.params.id
</script>
