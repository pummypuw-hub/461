const { createApp } = Vue
const { createPinia } = Pinia

import App from './App.vue'
import './styles/main.css'

const app = createApp(App)

app.use(createPinia())
app.use(ElementPlus)

for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}

app.mount('#app')
