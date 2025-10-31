import { computed } from 'vue'
//filters the list on alllists
export function useNoteFilter(store, searchQuery, sortByClass, sortByWeek) {
  const filteredNotes = computed(() => {
    const notes = store.notes || []
    const query = searchQuery.value.toLowerCase().trim()
    //gets a list of the notes from store and sets our filtered version to be "filtered"
    let filtered = notes

    if (query) {
      //combine all the fields to search for so we dont have to filter each one
      filtered = notes.filter((note) => {
        const dateString = note.date?.toDate
          ? note.date.toDate().toLocaleDateString()
          : note.date || ''

        const combined = `
          ${note.title || ''}
          ${note.author || ''}
          ${note.class || ''}
          ${note.week || ''}
          ${dateString}
        `.toLowerCase()

        return combined.includes(query)
      })
    }
    //compare em for filtering by class or week
    if (sortByClass.value) {
      filtered = [...filtered].sort((a, b) => (a.class || '').localeCompare(b.class || ''))
    } else if (sortByWeek.value) {
      filtered = [...filtered].sort((a, b) => (a.week || '').localeCompare(b.week || ''))
    }

    return filtered
  })

  return { filteredNotes }
}
