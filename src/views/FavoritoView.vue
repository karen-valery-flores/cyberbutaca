<script setup>
import MovieCard from '@/components/MovieCard.vue'
import { useFavoritos } from '@/composables/useFavoritos'

// lista de favoritos, se actualiza sola al quitar uno
const { favoritos } = useFavoritos()
</script>

<template>
  <div class="favoritos">
    <header class="cabe">
      <span class="fantasma">03</span>
      <span class="eyebrow">tu coleccion</span>
      <h1 class="cabe-titulo display">Mis favoritos</h1>
      <p class="catalogo">{{ favoritos.length }} pelicula(s) guardada(s)</p>
    </header>

    <hr class="regla" />

    <!-- si no hay favoritos, invito a explorar -->
    <div v-if="!favoritos.length" class="vacio">
      <v-icon icon="mdi-heart-outline" size="56" class="vacio-icono" />
      <p class="vacio-texto">todavia no guardaste ninguna pelicula</p>
      <v-btn to="/explorar" class="boton-rojo" prepend-icon="mdi-movie-search-outline">
        explorar el catalogo
      </v-btn>
    </div>

    <v-container v-else fluid class="pa-0 mt-6">
      <v-row>
        <v-col v-for="(p, i) in favoritos" :key="p.id" cols="6" sm="4" md="3" lg="2">
          <MovieCard :pelicula="p" :indice="i" />
        </v-col>
      </v-row>
    </v-container>
  </div>
</template>

<style scoped>
.favoritos {
  padding: 48px 6vw 80px;
}
.cabe {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 4px;
  margin-bottom: 28px;
}
.cabe-titulo {
  position: relative;
  z-index: 1;
  font-size: clamp(2.2rem, 6vw, 3.6rem);
  text-transform: uppercase;
  margin: 0;
}

.vacio {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 18px;
  padding: 90px 0;
  text-align: center;
}
.vacio-icono {
  color: var(--accent);
}
.vacio-texto {
  font-family: var(--display);
  font-weight: 700;
  font-size: 1.4rem;
  color: var(--ink-soft);
  margin: 0;
}

.boton-rojo {
  background: var(--accent) !important;
  color: #fff !important;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  font-size: 0.8rem;
  height: 46px !important;
  padding: 0 24px !important;
  clip-path: var(--shard);
}
.boton-rojo:hover {
  background: var(--accent-2) !important;
}
</style>
