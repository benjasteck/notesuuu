import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useNotesStore } from '../stores/notes'

export function useGroupedNotes() {
  const notesStore = useNotesStore()
  const groupedNotes = ref({})

  const fetchGroupedNotes = async () => {
    try {
      // fetch kun brugeren noter
      await notesStore.fetchUserNotes(false)
      groupedNotes.value = await notesStore.notesByClass()
    } catch (error) {
      console.error('Error loading grouped notes:', error)
    }
  }

  const route = useRoute()

  //vi bruger watch her fordi vi vil hente data selvom component er mounted
  watch(() => route.fullPath, fetchGroupedNotes, { immediate: true })

  return { groupedNotes, fetchGroupedNotes }
}
