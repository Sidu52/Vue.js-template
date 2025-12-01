<template>
  <component :is="layout">
    <div>
      <h2 class="text-2xl mb-4">Home</h2>
      <p>Welcome to the starter template.</p>
      <el-button @click="goUser">Go to dynamic user</el-button>
    </div>
  </component>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useGlobalStore } from '../store'
import MainLayout from '../layouts/MainLayout.vue'

const layout = MainLayout
const router = useRouter()
const store = useGlobalStore()

function goUser(){
  router.push({ name: 'UserDetails', params: { id: 123 } })
}
</script>
