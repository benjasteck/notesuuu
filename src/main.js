import { createApp } from 'vue'
import { createPinia } from 'pinia'
import { useUserStore } from './stores/user'
import { getAuth, onAuthStateChanged } from 'firebase/auth'
import App from './App.vue'
import router from './router'
import './assets/root.css'
const app = createApp(App)

app.use(createPinia())
app.use(router)
const auth = getAuth()
const userStore = useUserStore()

onAuthStateChanged(auth, (firebaseUser) => {
  if (firebaseUser) {
    userStore.setUser(firebaseUser)
  } else {
    userStore.setUser(null)
  }
})
app.mount('#app')
