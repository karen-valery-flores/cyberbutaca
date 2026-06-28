<script setup>
import { ref, computed, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import MovieCard from '@/components/MovieCard.vue'
import { populares, IMG_GRANDE } from '@/services/tmdb'

const router = useRouter()

const pelis = ref([])
const cargando = ref(true)
const error = ref('')
const texto = ref('')

onMounted(() => {
  // traigo las populares al cargar
  populares()
    .then((lista) => (pelis.value = lista))
    .catch((e) => (error.value = e.message))
    .finally(() => (cargando.value = false))
})

// la primera con buen fondo va destacada
const destacada = computed(() => pelis.value.find((p) => p.backdrop_path) || pelis.value[0])

// el resto va a la grilla
const resto = computed(() => pelis.value.filter((p) => p.id !== destacada.value?.id))

const fondo = computed(() =>
  destacada.value?.backdrop_path ? IMG_GRANDE + destacada.value.backdrop_path : '',
)
const anioDestacada = computed(() => (destacada.value?.release_date || '').slice(0, 4))

// manda lo escrito a la pagina de explorar
const irABuscar = () => {
  if (texto.value.trim()) router.push({ path: '/explorar', query: { q: texto.value.trim() } })
}
</script>

<template>
  <div class="home">
    <!-- estado de carga -->
    <p v-if="cargando" class="aviso catalogo">cargando cartelera…</p>
    <p v-else-if="error" class="aviso catalogo error">{{ error }}</p>

    <template v-else>
      <!-- peli destacada a pantalla completa -->
      <section v-if="destacada" class="tapa">
        <div class="tapa-fondo" :style="{ backgroundImage: `url(${fondo})` }"></div>
        <div class="tapa-texto">
          <span class="eyebrow">en cartel · seleccion de hoy</span>
          <h1 class="tapa-titulo display">{{ destacada.title }}</h1>
          <div class="tapa-meta">
            <span class="rating">★ {{ destacada.vote_average?.toFixed(1) }}</span>
            <span class="catalogo">{{ anioDestacada }}</span>
          </div>
          <p class="tapa-resumen">{{ destacada.overview }}</p>
          <v-btn :to="'/detalle/' + destacada.id" class="boton-rojo" prepend-icon="mdi-play">
            ver ahora
          </v-btn>
        </div>
      </section>

      <!-- buscador que lleva a la pagina de explorar -->
      <section class="buscador">
        <v-icon icon="mdi-magnify" class="lupa" />
        <input
          v-model="texto"
          class="buscador-input"
          type="text"
          placeholder="buscar una pelicula por titulo…"
          @keyup.enter="irABuscar"
        />
        <button class="buscador-btn" @click="irABuscar">buscar</button>
      </section>

      <!-- grilla de populares -->
      <section class="seccion">
        <span class="fantasma">01</span>
        <div class="seccion-cabe">
          <span class="eyebrow">lo mas visto</span>
          <h2 class="seccion-titulo display">Populares esta semana</h2>
        </div>
        <hr class="regla" />
        <v-container fluid class="pa-0 mt-6">
          <v-row>
            <v-col v-for="(p, i) in resto" :key="p.id" cols="6" sm="4" md="3" lg="2">
              <MovieCard :pelicula="p" :indice="i" />
            </v-col>
          </v-row>
        </v-container>
      </section>
    </template>
  </div>
</template>

<style scoped>
.home {
  padding: 0 0 60px;
}
.aviso {
  padding: 80px 6vw;
}
.error {
  color: var(--accent);
}

/* portada con fondo a pantalla completa */
.tapa {
  position: relative;
  min-height: 78vh;
  display: flex;
  align-items: flex-end;
  overflow: hidden;
}
.tapa-fondo {
  position: absolute;
  inset: 0;
  background-size: cover;
  background-position: center 18%;
}
.tapa-fondo::after {
  content: '';
  position: absolute;
  inset: 0;
  /* oscurece abajo e izquierda para que se lea el texto */
  background:
    linear-gradient(0deg, var(--bg) 3%, rgba(12, 12, 14, 0.2) 55%, transparent),
    linear-gradient(90deg, rgba(12, 12, 14, 0.85), transparent 65%);
}
.tapa-texto {
  position: relative;
  max-width: 720px;
  padding: 0 6vw 56px;
}
.tapa-titulo {
  font-size: clamp(2.8rem, 8vw, 6rem);
  text-transform: uppercase;
  margin: 10px 0 14px;
}
.tapa-meta {
  display: flex;
  align-items: center;
  gap: 12px;
  margin-bottom: 18px;
}
.tapa-resumen {
  max-width: 52ch;
  margin: 0 0 26px;
  color: var(--ink-soft);
  line-height: 1.55;
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
}

/* boton principal con recorte diagonal */
.boton-rojo {
  background: var(--accent) !important;
  color: #fff !important;
  font-weight: 600;
  letter-spacing: 0.03em;
  text-transform: uppercase;
  font-size: 0.82rem;
  height: 46px !important;
  padding: 0 26px !important;
  clip-path: var(--shard);
  transition: background 0.2s ease;
}
.boton-rojo:hover {
  background: var(--accent-2) !important;
}

/* barra de busqueda */
.buscador {
  display: flex;
  align-items: center;
  gap: 14px;
  margin: 44px 6vw;
  padding: 4px 18px;
  background: var(--bg-2);
  border: 1px solid var(--line);
  clip-path: var(--shard);
}
.lupa {
  color: var(--muted);
}
.buscador-input {
  flex: 1;
  background: transparent;
  border: none;
  outline: none;
  font-family: var(--sans);
  font-size: clamp(1rem, 2.5vw, 1.25rem);
  color: var(--ink);
  padding: 14px 0;
}
.buscador-input::placeholder {
  color: var(--muted);
}
.buscador-btn {
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  font-size: 0.78rem;
  color: var(--neon);
  background: transparent;
  border: none;
  cursor: pointer;
  padding: 8px 4px;
}

.seccion {
  position: relative;
  padding: 0 6vw;
}
.seccion-cabe {
  position: relative;
  z-index: 1;
  display: flex;
  flex-direction: column;
  gap: 4px;
}
.seccion-titulo {
  font-size: clamp(1.8rem, 4vw, 2.8rem);
  text-transform: uppercase;
  margin: 0 0 16px;
}
</style>
