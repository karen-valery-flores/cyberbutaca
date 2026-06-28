<script setup>
import { ref, computed } from 'vue'
import { useRoute } from 'vue-router'
import { detalle, IMG, IMG_GRANDE, SIN_POSTER } from '@/services/tmdb'
import { useFavoritos } from '@/composables/useFavoritos'

const route = useRoute()
const peli = ref(null)
const cargando = ref(true)
const error = ref('')

const { esFavorita, alternar } = useFavoritos()

// traigo la ficha de la peli segun el id de la url
detalle(route.params.id)
  .then((d) => (peli.value = d))
  .catch((e) => (error.value = e.message))
  .finally(() => (cargando.value = false))

const poster = computed(() => (peli.value?.poster_path ? IMG + peli.value.poster_path : SIN_POSTER))
const fondo = computed(() =>
  peli.value?.backdrop_path ? IMG_GRANDE + peli.value.backdrop_path : '',
)
const anio = computed(() => (peli.value?.release_date || '').slice(0, 4))

// minutos a formato 1h 49m
const duracion = computed(() => {
  const m = peli.value?.runtime
  if (!m) return null
  return `${Math.floor(m / 60)}h ${m % 60}m`
})

// clasificacion por edad: argentina, o estados unidos si no hay
const clasificacion = computed(() => {
  const paises = peli.value?.release_dates?.results || []
  const elegido =
    paises.find((p) => p.iso_3166_1 === 'AR') || paises.find((p) => p.iso_3166_1 === 'US')
  const cert = elegido?.release_dates?.find((r) => r.certification)?.certification
  return cert || null
})

// director (de los creditos)
const director = computed(
  () => peli.value?.credits?.crew?.find((c) => c.job === 'Director')?.name || null,
)

// primeros cinco del elenco
const elenco = computed(() =>
  (peli.value?.credits?.cast || [])
    .slice(0, 5)
    .map((c) => c.name)
    .join(', '),
)

// version reducida con lo justo que necesita la card de favoritos
const versionCorta = computed(() => ({
  id: peli.value.id,
  title: peli.value.title,
  poster_path: peli.value.poster_path,
  release_date: peli.value.release_date,
  vote_average: peli.value.vote_average,
}))
</script>

<template>
  <div class="detalle">
    <p v-if="cargando" class="aviso catalogo">cargando ficha…</p>
    <p v-else-if="error" class="aviso catalogo error">{{ error }}</p>

    <template v-else-if="peli">
      <!-- fondo de la peli arriba -->
      <div class="banda" :style="{ backgroundImage: `url(${fondo})` }"></div>

      <div class="cuerpo">
        <!-- poster -->
        <aside class="col-poster">
          <img :src="poster" :alt="peli.title" class="poster" />
        </aside>

        <!-- info de la peli -->
        <div class="col-info">
          <span class="eyebrow">ficha tecnica</span>
          <h1 class="titulo display">{{ peli.title }}</h1>
          <p v-if="peli.tagline" class="tagline">“{{ peli.tagline }}”</p>

          <!-- linea de datos -->
          <div class="datos-linea">
            <span class="rating">★ {{ peli.vote_average?.toFixed(1) }}</span>
            <span class="catalogo">{{ anio || 's/d' }}</span>
            <span v-if="duracion" class="catalogo">{{ duracion }}</span>
            <span v-if="clasificacion" class="cert">{{ clasificacion }}</span>
          </div>

          <!-- generos -->
          <div class="generos">
            <span v-for="g in peli.genres" :key="g.id" class="chip">{{ g.name }}</span>
          </div>

          <p class="sinopsis">{{ peli.overview || 'sin sinopsis disponible' }}</p>

          <dl class="creditos">
            <div v-if="director">
              <dt class="catalogo">direccion</dt>
              <dd>{{ director }}</dd>
            </div>
            <div v-if="elenco">
              <dt class="catalogo">elenco</dt>
              <dd>{{ elenco }}</dd>
            </div>
          </dl>

          <!-- agrega o quita de favoritos -->
          <div class="acciones">
            <button
              class="boton-fav"
              :class="{ activo: esFavorita(peli.id) }"
              @click="alternar(versionCorta)"
            >
              <v-icon :icon="esFavorita(peli.id) ? 'mdi-heart' : 'mdi-heart-outline'" size="18" />
              {{ esFavorita(peli.id) ? 'quitar de favoritos' : 'agregar a favoritos' }}
            </button>
            <v-btn to="/explorar" variant="text" class="volver" prepend-icon="mdi-arrow-left">
              volver
            </v-btn>
          </div>
        </div>
      </div>
    </template>
  </div>
</template>

<style scoped>
.aviso {
  padding: 80px 6vw;
}
.error {
  color: var(--accent);
}

.banda {
  height: 42vh;
  min-height: 260px;
  background-size: cover;
  background-position: center 28%;
  position: relative;
}
.banda::after {
  content: '';
  position: absolute;
  inset: 0;
  background: linear-gradient(0deg, var(--bg), rgba(12, 12, 14, 0.4) 60%, rgba(12, 12, 14, 0.55));
}

.cuerpo {
  position: relative;
  display: grid;
  grid-template-columns: 280px 1fr;
  gap: 48px;
  max-width: 1100px;
  margin: 0 auto;
  padding: 0 6vw 80px;
}
/* el poster monta sobre el fondo */
.col-poster {
  margin-top: -140px;
}
.poster {
  width: 100%;
  display: block;
  clip-path: var(--shard);
  border: 1px solid var(--line);
}

.titulo {
  font-size: clamp(2.2rem, 6vw, 4rem);
  text-transform: uppercase;
  margin: 8px 0 10px;
}
.tagline {
  font-style: italic;
  font-size: 1.1rem;
  color: var(--ink-soft);
  margin: 0 0 16px;
}
.datos-linea {
  display: flex;
  align-items: center;
  flex-wrap: wrap;
  gap: 12px;
  margin-bottom: 20px;
}
.cert {
  font-weight: 700;
  font-size: 0.72rem;
  color: var(--ink);
  border: 1px solid var(--muted);
  padding: 2px 8px;
}

.generos {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 26px;
}
.chip {
  font-weight: 600;
  font-size: 0.72rem;
  letter-spacing: 0.02em;
  color: var(--ink-soft);
  background: var(--bg-2);
  border: 1px solid var(--line);
  padding: 6px 12px;
}

.sinopsis {
  max-width: 60ch;
  line-height: 1.7;
  color: var(--ink-soft);
  margin-bottom: 28px;
}

.creditos {
  display: flex;
  flex-wrap: wrap;
  gap: 32px;
  margin-bottom: 32px;
}
.creditos dt {
  margin-bottom: 4px;
}
.creditos dd {
  margin: 0;
  max-width: 32ch;
  color: var(--ink);
}

.acciones {
  display: flex;
  align-items: center;
  gap: 16px;
  flex-wrap: wrap;
}
.boton-fav {
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  font-size: 0.8rem;
  color: #fff;
  background: var(--accent);
  border: 1px solid var(--accent);
  padding: 13px 22px;
  cursor: pointer;
  clip-path: var(--shard);
  transition: background 0.2s ease;
}
.boton-fav:hover {
  background: var(--accent-2);
}
.boton-fav.activo {
  background: transparent;
  color: var(--neon);
  border-color: var(--neon);
}
.volver {
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  font-size: 0.8rem;
  color: var(--ink-soft) !important;
}

/* en mobile el poster deja de montar y todo va en una sola columna */
@media (max-width: 760px) {
  .cuerpo {
    grid-template-columns: 1fr;
    gap: 24px;
  }
  .col-poster {
    margin-top: -90px;
    max-width: 200px;
  }
}
</style>
