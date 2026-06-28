// favoritos guardados en el navegador, compartidos entre vistas
import { ref } from 'vue'

const CLAVE = 'peliculas-favoritas'

// lista reactiva compartida
const favoritos = ref(leer())

// lee la lista guardada, o vacia si no hay
function leer() {
  try {
    return JSON.parse(localStorage.getItem(CLAVE)) || []
  } catch {
    return []
  }
}

// guarda la lista actual
function guardar() {
  localStorage.setItem(CLAVE, JSON.stringify(favoritos.value))
}

export function useFavoritos() {
  // true si la peli ya esta en la lista
  const esFavorita = (id) => favoritos.value.some((p) => p.id === id)

  // agrega la peli, o la quita si ya estaba
  const alternar = (peli) => {
    if (esFavorita(peli.id)) {
      favoritos.value = favoritos.value.filter((p) => p.id !== peli.id)
    } else {
      favoritos.value = [...favoritos.value, peli]
    }
    guardar()
  }

  return { favoritos, esFavorita, alternar }
}
