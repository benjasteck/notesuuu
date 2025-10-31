<template>
  <div class="whole-page">
    <div class="sidebar" v-if="!hideNav">
      <!--gem nav hvis de ikk er logget ind-->
      <nav>
        <div class="logo"><p>N</p></div>
        <div class="nav-part">
          <router-link to="/home"><img src="./assets/hjemIcon.svg" alt="" /></router-link>
        </div>

        <div class="nav-part">
          <router-link to="/notes"><img src="./assets/notes.svg" alt="" /></router-link>
        </div>

        <div class="nav-part">
          <router-link to="/ny-note"><img src="./assets/skrivNote.svg" alt="" /></router-link>
        </div>

        <div class="nav-part">
          <router-link to="/profil"><img src="./assets/profil.svg" alt="" /></router-link>
        </div>
        <div class="bottom-buttons">
          <button class="theme-button" @click="toggleTheme">
            <img src="./assets/themeIcon.svg" alt="" />
          </button>
          <button @click="handleSignOut" v-if="isLoggedIn" class="logout-button">
            <img src="./assets/logout.svg" alt="" />
          </button>
        </div>
      </nav>
    </div>
    <div class="main-content"><router-view /></div>
  </div>
</template>

<script setup>
import { onMounted, ref, computed } from 'vue'
import { auth } from '@/firebase'
import { onAuthStateChanged, signOut } from 'firebase/auth'
import { useRouter, useRoute } from 'vue-router'
import './assets/root.css'
const isLoggedIn = ref(false)
const router = useRouter()
const route = useRoute()
const isPinkTheme = ref(true)

onMounted(() => {
  onAuthStateChanged(auth, (user) => {
    if (user) {
      isLoggedIn.value = true
    } else {
      isLoggedIn.value = false
    }
  })
})

const handleSignOut = () => {
  signOut(auth).then(() => {
    router.push('/login')
  })
}

const hideNav = computed(() => {
  return route.path === '/login' || route.path === '/register'
})

const toggleTheme = () => {
  const root = document.documentElement.style

  if (isPinkTheme.value) {
    // Switch to blue theme
    root.setProperty(
      '--background-color-pink',
      'radial-gradient(circle, rgba(253, 252, 251, 1) 0%, rgba(206, 223, 226, 1) 100%)',
    )
    root.setProperty(
      '--background-color-blue',
      'radial-gradient(circle, rgba(253, 252, 251, 1) 0%, rgba(226, 209, 206, 1) 100%)',
    )
    root.setProperty('--main-accent-color-blue', '#e2d1ce')
    root.setProperty('--main-accent-color-pink', '#cedfe2')
    console.log('pink')
  } else {
    // Switch back to pink theme
    root.setProperty(
      '--background-color-pink',
      'radial-gradient(circle, rgba(253, 252, 251, 1) 0%, rgba(226, 209, 206, 1) 100%)',
    )
    root.setProperty(
      '--background-color-blue',
      'radial-gradient(circle, rgba(253, 252, 251, 1) 0%, rgba(206, 223, 226, 1) 100%)',
    )
    root.setProperty('--main-accent-color-blue', '#cedfe2')
    root.setProperty('--main-accent-color-pink', '#e2d1ce')
    console.log('blue')
  }

  isPinkTheme.value = !isPinkTheme.value
}
</script>
<style src="./assets/root.css">
/* Optional: global styling */
</style>
