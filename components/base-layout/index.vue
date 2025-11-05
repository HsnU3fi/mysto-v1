<template>
  <v-app class="app-container mt-10 pt-10">
    <div v-for="n in 20" :key="n" class="bgi"></div>
    <Header />

    <v-main class="main-content">
      <LoadingDots :loading="isLoading" />
      <slot></slot>
    </v-main>

    <Menu />
  </v-app>
</template>

<script setup>
import { ref, onMounted, nextTick } from 'vue';

const isLoading = ref(true);

onMounted(async () => {
  await nextTick();
  isLoading.value = false;
});
</script>

<style scoped>
:root {
  --background-color: #282828;
  --max-content-width: 1200px;
  --padding-desktop: 16px;
  --padding-mobile: 8px;
}

.app-container {
  display: flex;
  flex-direction: column;
  min-height: 100vh;
  width: 100%;
  overflow: hidden;
  box-sizing: border-box;
  background-color: var(--background-color);
}

.main-content {
  flex-grow: 1;
  display: flex;
  flex-direction: column;
  padding: var(--padding-desktop);
  width: 100%;
  max-width: var(--max-content-width);
  margin: 0 auto;
}

@media screen and (max-width: 768px) {
  .main-content {
    padding: var(--padding-mobile);
  }
}
</style>
