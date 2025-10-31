import { ref, onMounted } from 'vue'
import { getAuth, onAuthStateChanged } from 'firebase/auth'

export function useCurrentUser() {
  const currentUser = ref(null)
  const auth = getAuth()
  //set a current user when auth changes
  onMounted(() => {
    onAuthStateChanged(auth, (user) => {
      currentUser.value = user
    })
  })

  return { currentUser }
}
