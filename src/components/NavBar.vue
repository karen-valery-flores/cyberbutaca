<script setup>
import { ref } from 'vue'

// abre o cierra el menu lateral en mobile
const mostrar = ref(false)

// links del menu
const navItems = [
  { titulo: 'Inicio', to: '/', icono: 'mdi-home-variant-outline' },
  { titulo: 'Explorar', to: '/explorar', icono: 'mdi-movie-search-outline' },
  { titulo: 'Favoritos', to: '/favoritos', icono: 'mdi-heart-outline' },
]
</script>

<template>
  <v-app-bar flat height="72" class="cabecera">
    <!-- boton de menu, solo en pantallas chicas -->
    <v-app-bar-nav-icon
      class="d-flex d-md-none"
      @click.stop="mostrar = !mostrar"
    ></v-app-bar-nav-icon>

    <!-- logo: punto + nombre -->
    <router-link to="/" class="marca">
      <span class="punto"></span>
      <span class="marca-nombre display">CYBER<span class="rosa">BUTACA</span></span>
    </router-link>

    <v-spacer></v-spacer>

    <!-- links en fila, solo en escritorio -->
    <nav class="links d-none d-md-flex">
      <router-link v-for="item in navItems" :key="item.to" :to="item.to" class="link">
        {{ item.titulo }}
      </router-link>
    </nav>

    <v-spacer class="d-none d-md-block" style="max-width: 8px"></v-spacer>
  </v-app-bar>

  <!-- menu lateral para mobile -->
  <v-navigation-drawer v-model="mostrar" temporary class="cajon">
    <v-list nav>
      <v-list-item
        v-for="item in navItems"
        :key="item.to"
        :to="item.to"
        :prepend-icon="item.icono"
        :title="item.titulo"
        @click="mostrar = false"
      ></v-list-item>
    </v-list>
  </v-navigation-drawer>
</template>

<style scoped>
.cabecera {
  background-color: rgba(12, 12, 14, 0.86) !important;
  color: var(--ink) !important;
  border-bottom: 1px solid var(--line);
  /* barra fija con leve desenfoque detras */
  backdrop-filter: blur(10px);
  padding-inline: 4vw;
}

.marca {
  display: flex;
  align-items: center;
  gap: 8px;
  text-decoration: none;
}
/* punto que parpadea al lado del logo */
.punto {
  width: 9px;
  height: 9px;
  border-radius: 50%;
  background: var(--neon);
  box-shadow: var(--glow-neon);
  animation: latido 1.6s ease-in-out infinite;
}
@keyframes latido {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.35; }
}
.marca-nombre {
  font-size: 1.5rem;
  letter-spacing: 0.01em;
  color: var(--ink);
}
.marca-nombre .rosa {
  color: var(--accent);
}

.links {
  align-items: center;
  gap: 30px;
}
.link {
  font-weight: 600;
  font-size: 0.82rem;
  letter-spacing: 0.04em;
  color: var(--ink-soft);
  text-decoration: none;
  padding-bottom: 4px;
  border-bottom: 2px solid transparent;
  transition: color 0.2s ease, border-color 0.2s ease;
}
.link:hover {
  color: var(--ink);
}
/* pagina actual marcada */
.link.router-link-exact-active {
  color: var(--neon);
  border-bottom-color: var(--neon);
}

.cajon {
  background-color: var(--bg-2) !important;
}
</style>
