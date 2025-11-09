<template>
  <!--
    Layout Component
    Demonstrates: Template syntax, component composition, router-view
  -->
  <div class="layout">
    <Navbar />
    <main class="main-content">
      <!-- router-view renders the matched route component -->
      <router-view />
    </main>
    <Footer />
  </div>
</template>

<script setup>
import Navbar from './Navbar.vue'
import Footer from './Footer.vue'
</script>

<style scoped>
.layout {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
}

.main-content {
  flex: 1;
}
</style>
