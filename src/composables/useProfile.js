import { getAuth, updateProfile, deleteUser } from 'firebase/auth'
import { useUserStore } from '@/stores/user'
import { useRouter } from 'vue-router'

export function useProfile() {
  const auth = getAuth()
  const userStore = useUserStore()
  const router = useRouter()

  const updateUser = async (displayName) => {
    const user = auth.currentUser
    if (!user) return

    try {
      //we only going with display name cus thats the only thing getting updated
      await updateProfile(user, { displayName })
      userStore.setUser(user)
      console.log('Profile updated!')
    } catch (err) {
      console.error('Error updating profile:', err)
    }
  }

  const deleteUserAccount = async () => {
    const user = auth.currentUser
    if (!user) return
    if (!confirm('Er du sikker på, at du vil slette din konto? Dette kan ikke fortrydes.')) return

    try {
      await deleteUser(user)
      userStore.setUser(null)
      router.push('/')
    } catch (err) {
      console.error('Error deleting user:', err)
      alert('Kunne ikke slette kontoen. Prøv igen.')
    }
  }

  return { updateUser, deleteUserAccount }
}
