import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
// vuetify
import 'vuetify/styles' // estilos base de vuetify
import '@mdi/font/css/materialdesignicons.css'
import { createVuetify } from 'vuetify'
import * as components from 'vuetify/components'
import * as directives from 'vuetify/directives'
// mis estilos despues de vuetify para poder sobreescribir
import './styles/main.css'

// tema oscuro con violeta y lima
const cyberbutaca = {
  dark: true,
  colors: {
    background: '#0c0c0e',
    surface: '#131316',
    primary: '#7e3bed',
    secondary: '#c6ff34',
    'on-background': '#f4f4f6',
    'on-surface': '#f4f4f6',
    error: '#7e3bed',
  },
}

const app = createApp(App)

const vuetify = createVuetify({
  components,
  directives,
  theme: {
    defaultTheme: 'cyberbutaca',
    themes: { cyberbutaca },
  },
  // saca el estilo material por defecto de algunos componentes
  defaults: {
    VBtn: { rounded: 0, flat: true },
    VCard: { rounded: 0, flat: true },
    VTextField: { variant: 'plain', color: 'primary' },
    VSelect: { variant: 'plain', color: 'primary' },
  },
})

app.use(router)
app.use(vuetify)

app.mount('#app')
