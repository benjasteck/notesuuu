import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useUserStore = defineStore('user', () => {
  const user = ref(null)
  const navn = ref('navn')
  const email = ref('email')

  function setUser(firebaseUser) {
    user.value = firebaseUser
    navn.value = firebaseUser?.displayName || 'Navn'
    email.value = firebaseUser.email || 'Email'
    console.log('Firebase user:', firebaseUser)
  }

  return { user, navn, email, setUser }
})
