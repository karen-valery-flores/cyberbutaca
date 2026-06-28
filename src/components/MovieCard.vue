<script setup>
import { computed } from 'vue'
import { IMG, SIN_POSTER } from '@/services/tmdb'
import { useFavoritos } from '@/composables/useFavoritos'

// props: la peli y un indice opcional
const props = defineProps({
  pelicula: { type: Object, required: true },
  indice: { type: Number, default: 0 },
})

const { esFavorita, alternar } = useFavoritos()

// poster o imagen por defecto
const poster = computed(() =>
  props.pelicula.poster_path ? IMG + props.pelicula.poster_path : SIN_POSTER,
)

// año de estreno
const anio = computed(() => (props.pelicula.release_date || '----').slice(0, 4))

// nota con un decimal
const nota = computed(() =>
  props.pelicula.vote_average ? props.pelicula.vote_average.toFixed(1) : '--',
)
</script>

<template>
  <article class="ficha">
    <router-link :to="'/detalle/' + pelicula.id" class="poster-link">
      <div class="poster-marco">
        <img :src="poster" :alt="pelicula.title" class="poster" loading="lazy" />

        <!-- etiqueta hd -->
        <span class="tag-hd">HD</span>

        <!-- al pasar el mouse aparece el play -->
        <div class="capa">
          <span class="play">
            <v-icon icon="mdi-play" size="26" />
          </span>
        </div>
      </div>
    </router-link>

    <div class="datos">
      <router-link :to="'/detalle/' + pelicula.id" class="titulo-link">
        <h3 class="titulo display">{{ pelicula.title }}</h3>
      </router-link>

      <div class="fila">
        <div class="fila-izq">
          <span class="rating">★ {{ nota }}</span>
          <span class="catalogo">{{ anio }}</span>
        </div>
        <!-- agrega o quita de favoritos -->
        <button
          class="corazon"
          :class="{ activo: esFavorita(pelicula.id) }"
          :aria-label="esFavorita(pelicula.id) ? 'quitar de favoritos' : 'agregar a favoritos'"
          @click="alternar(pelicula)"
        >
          <v-icon :icon="esFavorita(pelicula.id) ? 'mdi-heart' : 'mdi-heart-outline'" size="17" />
        </button>
      </div>
    </div>
  </article>
</template>

<style scoped>
.ficha {
  display: flex;
  flex-direction: column;
}

.poster-link {
  display: block;
}
.poster-marco {
  position: relative;
  overflow: hidden;
  background: var(--bg-3);
  /* proporcion de afiche */
  aspect-ratio: 2 / 3;
  /* recorte diagonal: el sello de la app */
  clip-path: var(--shard);
  transition: box-shadow 0.25s ease, transform 0.25s ease;
}
/* al pasar el mouse: se eleva y prende la sombra */
.poster-marco:hover {
  transform: translateY(-4px);
  box-shadow: var(--glow);
}
.poster {
  width: 100%;
  height: 100%;
  object-fit: cover;
  display: block;
  transition: transform 0.5s ease;
}
.poster-marco:hover .poster {
  transform: scale(1.06);
}

.tag-hd {
  position: absolute;
  top: 10px;
  left: 10px;
  z-index: 2;
}

/* capa oscura con el play que aparece en hover */
.capa {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  background: linear-gradient(0deg, rgba(12, 12, 14, 0.55), transparent 55%);
  opacity: 0;
  transition: opacity 0.25s ease;
}
.poster-marco:hover .capa {
  opacity: 1;
}
.play {
  display: grid;
  place-items: center;
  width: 52px;
  height: 52px;
  border-radius: 50%;
  background: var(--neon);
  color: var(--neon-ink);
  box-shadow: var(--glow-neon);
  transform: scale(0.8);
  transition: transform 0.25s ease;
}
.poster-marco:hover .play {
  transform: scale(1);
}

.datos {
  padding-top: 12px;
}
.titulo-link {
  text-decoration: none;
  color: var(--ink);
}
.titulo {
  font-size: 1.05rem;
  line-height: 1.15;
  margin: 0 0 8px;
  /* corta el titulo en dos lineas */
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
  transition: color 0.2s ease;
}
.titulo-link:hover .titulo {
  color: var(--neon);
}

.fila {
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.fila-izq {
  display: flex;
  align-items: center;
  gap: 10px;
}

.corazon {
  display: grid;
  place-items: center;
  width: 30px;
  height: 30px;
  border: 1px solid var(--line);
  background: transparent;
  color: var(--muted);
  cursor: pointer;
  transition: all 0.2s ease;
}
.corazon:hover {
  border-color: var(--accent);
  color: var(--accent);
}
.corazon.activo {
  background: var(--accent);
  border-color: var(--accent);
  color: #fff;
}
</style>
