# CyberButaca — buscador de peliculas

Trabajo practico: aplicacion web hecha con **Vue 3 + Vite + Vuetify** que permite
buscar y explorar peliculas usando la API de **The Movie Database (TMDB)**.

## Que hace

- Lista de **peliculas populares** en la portada
- **Buscador** por titulo
- **Filtro por genero**
- **Detalle** de cada pelicula: titulo, sinopsis, año, duracion, rating, clasificacion por edad, direccion y elenco
- **Favoritos** guardados en `localStorage` (se mantienen aunque cierres el navegador)
- Diseño **mobile first**

## Estructura

```
src/
  components/   NavBar.vue, MovieCard.vue
  views/        HomeView, ExplorarView, DetalleView, FavoritoView, ContactView
  services/     tmdb.js          (todas las llamadas a la api)
  composables/  useFavoritos.js  (logica de favoritos con localStorage)
  router/       index.js         (rutas con vistas nombradas y lazy load)
  styles/       main.css         (identidad visual: papel, tinta y rojo de sala)
```

## Configuracion

1. Conseguir un token en TMDB: https://www.themoviedb.org/settings/api
   (necesitas el **API Read Access Token**, el largo que empieza con `eyJ...`)
2. Copiar `.env.example` como `.env` y pegar tu token:

   ```
   VITE_TMDB_TOKEN=tu_token_real_aca
   ```

   > El `.env` esta ignorado por git a proposito: el token no se sube al repo.

## Como correrlo

```sh
npm install
npm run dev
```

Despues abrir la url que muestra la consola (por defecto http://localhost:5173).

## Build de produccion

```sh
npm run build
npm run preview
```
