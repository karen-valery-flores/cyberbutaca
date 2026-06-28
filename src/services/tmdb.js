// funciones para pedir datos a the movie database

// token leido del archivo .env
const TOKEN = import.meta.env.VITE_TMDB_TOKEN
const BASE = 'https://api.themoviedb.org/3'

// urls base de imagenes: w500 poster, w1280 fondo
export const IMG = 'https://image.tmdb.org/t/p/w500'
export const IMG_GRANDE = 'https://image.tmdb.org/t/p/w1280'

// imagen por defecto si la peli no tiene poster
export const SIN_POSTER = 'https://placehold.co/500x750/e9e7dd/7c776a?text=sin+poster'

// hace el fetch agregando el token
function pedir(ruta) {
  if (!TOKEN) {
    return Promise.reject(new Error('falta el token de tmdb, revisa el archivo .env'))
  }
  return fetch(BASE + ruta, {
    headers: {
      accept: 'application/json',
      Authorization: 'Bearer ' + TOKEN,
    },
  }).then((res) => {
    if (!res.ok) throw new Error('tmdb respondio ' + res.status)
    return res.json()
  })
}

// peliculas populares
export function populares(pagina = 1) {
  return pedir(`/movie/popular?language=es-ES&page=${pagina}`).then((d) => d.results)
}

// busca peliculas por titulo
export function buscar(texto, pagina = 1) {
  const q = encodeURIComponent(texto)
  return pedir(`/search/movie?query=${q}&language=es-ES&include_adult=false&page=${pagina}`).then(
    (d) => d.results,
  )
}

// peliculas de un genero
export function porGenero(idGenero, pagina = 1) {
  return pedir(
    `/discover/movie?with_genres=${idGenero}&language=es-ES&sort_by=popularity.desc&page=${pagina}`,
  ).then((d) => d.results)
}

// lista de generos disponibles
export function generos() {
  return pedir('/genre/movie/list?language=es-ES').then((d) => d.genres)
}

// detalle de una peli con creditos y clasificacion por edad
export function detalle(id) {
  return pedir(`/movie/${id}?language=es-ES&append_to_response=credits,release_dates`)
}
