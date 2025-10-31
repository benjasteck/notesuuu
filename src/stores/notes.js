import { defineStore } from 'pinia'
import {
  getFirestore,
  collection,
  addDoc,
  getDocs,
  updateDoc,
  doc,
  query,
  where,
  Timestamp,
  deleteDoc,
} from 'firebase/firestore'
import { getAuth } from 'firebase/auth'

const db = getFirestore()
const auth = getAuth()
//set state data
export const useNotesStore = defineStore('notes', {
  state: () => ({
    notes: [],
  }),
  //get all notes. parameter of its call decides if it should only fetch public notes or all
  actions: {
    async fetchNotes(publicOnly = true) {
      try {
        const q = publicOnly
          ? query(collection(db, 'notes'), where('isPublic', '==', true))
          : collection(db, 'notes')

        const snapshot = await getDocs(q)
        this.notes = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }))
      } catch (error) {
        console.error('Error fetching notes:', error)
      }
    },
    //this fetches all posts made by the logged in user
    async fetchUserNotes() {
      try {
        const user = auth.currentUser
        if (!user) throw new Error('Not signed in')

        const q = query(collection(db, 'notes'), where('authorUid', '==', user.uid))
        const snapshot = await getDocs(q)
        this.notes = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }))
      } catch (error) {
        console.error('Error fetching user notes:', error)
      }
    },
    //creates an object grouped made up of lists of notes categoriesed by class
    async notesByClass() {
      try {
        if (!this.notes || this.notes.length === 0) await this.fetchUserNotes()

        const grouped = {}
        this.notes.forEach((note) => {
          if (!grouped[note.class]) grouped[note.class] = []
          grouped[note.class].push(note)
        })

        return grouped
      } catch (error) {
        console.error('Error grouping notes by class:', error)
        return {}
      }
    },
    //makes a new note
    async createNote(noteData) {
      try {
        const user = auth.currentUser
        if (!user) throw new Error('Not signed in')

        const docRef = await addDoc(collection(db, 'notes'), {
          title: noteData.title,
          author: user.displayName || 'Unknown',
          authorUid: user.uid,
          week: noteData.week,
          class: noteData.class,
          date: Timestamp.fromDate(new Date()),
          isPublic: noteData.isPublic || false,
          bodyText: noteData.bodyText,
        })

        console.log('Note created with ID:', docRef.id)
        await this.fetchUserNotes() // refresh store
      } catch (error) {
        console.error('Error creating note:', error)
      }
    },
    //updates an existing note
    async updateNote(id, updatedData) {
      try {
        const docRef = doc(db, 'notes', id)
        await updateDoc(docRef, updatedData)
      } catch (error) {
        console.error('Error updating note:', error)
      }
    },
    //gets 1 note
    async fetchNote(id) {
      const docRef = doc(db, 'notes', id)
      const docSnap = await getDoc(docRef)
      if (docSnap.exists()) return { id: docSnap.id, ...docSnap.data() }
      else throw new Error('Note not found')
    },
    //deletes a note
    async deleteNote(id) {
      try {
        const docRef = doc(db, 'notes', id)
        await deleteDoc(docRef)
        console.log('Note deleted:', id)
      } catch (error) {
        console.error('Error deleting note:', error)
      }
    },
  },
})
