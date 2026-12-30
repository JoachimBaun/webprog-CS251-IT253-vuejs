import { createApp } from 'vue'
import App from './App.vue'

import Introduction from './components/Introduction.vue'

const app = createApp(App)
app.component('Introduction', Introduction)

app.mount('#app')