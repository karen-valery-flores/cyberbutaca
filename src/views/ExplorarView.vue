<script setup>
import { ref, watch, onMounted, onActivated } from 'vue'
import { useRoute } from 'vue-router'
import MovieCard from '@/components/MovieCard.vue'
import { populares, buscar, porGenero, generos } from '@/services/tmdb'

const route = useRoute()

const texto = ref('')
const generoSel = ref(null)
const listaGeneros = ref([])
const resultados = ref([])
const cargando = ref(false)
let reloj = null

// elige que pedir segun el texto y el genero
function buscarAhora() {
  cargando.value = true
  let promesa

  if (texto.value.trim()) {
    // con texto: busca por titulo y filtra por genero si hay
    promesa = buscar(texto.value.trim()).then((lista) =>
      generoSel.value ? lista.filter((p) => p.genre_ids?.includes(generoSel.value)) : lista,
    )
  } else if (generoSel.value) {
    // solo genero: pide por genero
    promesa = porGenero(generoSel.value)
  } else {
    // sin nada: muestra populares
    promesa = populares()
  }

  promesa
    .then((lista) => (resultados.value = lista))
    .catch(() => (resultados.value = []))
    .finally(() => (cargando.value = false))
}

// espera un momento antes de buscar mientras escribe
watch(texto, () => {
  clearTimeout(reloj)
  reloj = setTimeout(buscarAhora, 400)
})

// al tocar un genero busca al toque
watch(generoSel, buscarAhora)

// activa el genero, o lo apaga si ya estaba
function elegirGenero(id) {
  generoSel.value = generoSel.value === id ? null : id
}

onMounted(() => {
  // traigo los generos una sola vez
  generos().then((g) => (listaGeneros.value = g))
})

onActivated(() => {
  // levanta el texto que viene en la url al volver a la pagina
  const q = route.query.q
  if (q && q !== texto.value) {
    texto.value = q
  } else if (!resultados.value.length) {
    buscarAhora()
  }
})
</script>

<template>
  <div class="explorar">
    <header class="cabe">
      <span class="fantasma">02</span>
      <span class="eyebrow">archivo completo</span>
      <h1 class="cabe-titulo display">Elegi una pelicula</h1>
    </header>

    <!-- buscador por titulo -->
    <div class="buscador">
      <v-icon icon="mdi-magnify" class="lupa" />
      <input v-model="texto" class="buscador-input" type="text" placeholder="escribi un titulo…" />
    </div>

    <!-- filtro por genero -->
    <div class="generos">
      <button
        v-for="g in listaGeneros"
        :key="g.id"
        class="chip"
        :class="{ activo: generoSel === g.id }"
        @click="elegirGenero(g.id)"
      >
        {{ g.name }}
      </button>
    </div>

    <hr class="regla" />

    <p v-if="cargando" class="aviso catalogo">buscando…</p>
    <p v-else-if="!resultados.length" class="aviso catalogo">
      no hay peliculas para esa busqueda, proba con otro titulo o genero
    </p>

    <v-container v-else fluid class="pa-0 mt-6">
      <v-row>
        <v-col v-for="(p, i) in resultados" :key="p.id" cols="6" sm="4" md="3" lg="2">
          <MovieCard :pelicula="p" :indice="i" />
        </v-col>
      </v-row>
    </v-container>
  </div>
</template>

<style scoped>
.explorar {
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

.buscador {
  display: flex;
  align-items: center;
  gap: 14px;
  padding: 4px 18px;
  background: var(--bg-2);
  border: 1px solid var(--line);
  clip-path: var(--shard);
  margin-bottom: 22px;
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
  font-size: clamp(1rem, 2.5vw, 1.2rem);
  color: var(--ink);
  padding: 14px 0;
}
.buscador-input::placeholder {
  color: var(--muted);
}

.generos {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
  margin-bottom: 28px;
}
.chip {
  font-family: var(--sans);
  font-weight: 600;
  font-size: 0.74rem;
  letter-spacing: 0.02em;
  color: var(--ink-soft);
  background: var(--bg-2);
  border: 1px solid var(--line);
  padding: 7px 13px;
  cursor: pointer;
  transition: all 0.18s ease;
}
.chip:hover {
  border-color: var(--accent);
  color: var(--ink);
}
.chip.activo {
  background: var(--accent);
  border-color: var(--accent);
  color: #fff;
}

.aviso {
  padding: 60px 0;
}
</style>
