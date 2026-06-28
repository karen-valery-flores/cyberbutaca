<script setup>
import { RouterView } from 'vue-router'
</script>

<template>
  <v-app>
    <RouterView name="navbar" />
    <v-main>
      <!-- detalle y favoritos no se cachean para recargar datos al entrar -->
      <router-view v-slot="{ Component }">
        <transition name="fade" mode="out-in">
          <keep-alive exclude="FavoritoView,DetalleView">
            <component :is="Component" />
          </keep-alive>
        </transition>
      </router-view>
    </v-main>

    <!-- pie de pagina -->
    <footer class="pie">
      <span class="catalogo">cyberbutaca</span>
      <span class="catalogo">datos por the movie database</span>
    </footer>
  </v-app>
</template>

<style scoped>
/* transicion de opacidad al cambiar de pagina */
.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.25s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}

.pie {
  display: flex;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 8px;
  padding: 28px 6vw;
  border-top: 1px solid var(--line);
}
</style>
