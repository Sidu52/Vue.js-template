<template>
  <div class="min-h-screen bg-white">
    <header class="p-4 border-b">
      <div class="container mx-auto flex justify-between items-center">
        <h1 class="text-lg font-bold">Vue Starter</h1>
        <nav>
          <router-link to="/" class="mr-4">Home</router-link>
          <router-link to="/about">About</router-link>
        </nav>
      </div>
    </header>
    <main class="container mx-auto p-4">
      <slot />
    </main>
    <footer class="p-4 border-t text-center">© Company</footer>
  </div>
</template>

<script setup>
// MainLayout wrapper
</script>
