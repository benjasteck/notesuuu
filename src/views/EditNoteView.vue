<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getFirestore, doc, getDoc } from 'firebase/firestore'
import { useNotesStore } from '@/stores/notes'
import { useCurrentUser } from '../composables/useCurrentUser'
import PageLayout from './pageHead.vue'

const notesStore = useNotesStore()
const { currentUser } = useCurrentUser() //sæt curret user med auth i composables
const note = ref(null)
const title = ref('')
const bodyText = ref('')
const week = ref('')
const className = ref('')
const isPublic = ref(true)
const db = getFirestore()
const route = useRoute()
const router = useRouter()

//hent og sæt values fra noten når componenten mounter
onMounted(async () => {
  const noteId = route.params.id
  const docRef = doc(db, 'notes', noteId)
  const docSnap = await getDoc(docRef)

  if (docSnap.exists()) {
    note.value = { id: docSnap.id, ...docSnap.data() }

    title.value = note.value.title
    bodyText.value = note.value.bodyText
    week.value = note.value.week
    className.value = note.value.class
    isPublic.value = note.value.isPublic
  } else {
    alert('Couldnt find the note')
  }
})
//check om de er author
const isAuthor = computed(() => {
  return currentUser.value && note.value && currentUser.value.uid === note.value.authorUid
})
//check om felter er fyldt derefter kald efter store
const rediger = async () => {
  if (!title.value || !bodyText.value || !week.value || !className.value) {
    alert('All fields must have content')
    return
  }
  await notesStore.updateNote(note.value.id, {
    title: title.value,
    bodyText: bodyText.value,
    week: week.value,
    class: className.value,
    isPublic: isPublic.value,
  })
  alert('Note updated!')
}
//samme som før check, spørg, slet og så smid dem tilbage til notes
const slet = async () => {
  if (!isAuthor.value) {
    alert('You can only delete your own notes!')
    return
  }
  const confirmDelete = confirm('are you sure you want to delete?')
  if (!confirmDelete) return
  await notesStore.deleteNote(note.value.id)
  alert('Note deleted!')
  router.push('/notes')
}
</script>

<template>
  <PageLayout overTitle="Edit a note" title="Edit Note">
    <section class="create-note-form">
      <p><input type="text" placeholder="Title.." v-model="title" /></p>
      <p><textarea placeholder="Text.." v-model="bodyText"></textarea></p>
      <div class="selects">
        <select v-model="week">
          <option value="">Type:</option>
          <option value="Core Theory">Core Theory</option>
          <option value="Methods and Calculations">Methods and Calculations</option>
          <option value="Definitions and terms">Definitions and terms</option>
          <option value="Examples and applications">Examples and applications</option>
          <option value="Analysies and interpretations">Analysies and interpretations</option>
          <option value="Summaries and overviews">Summaries and overviews</option>
          <option value="Exams and revisions">Exams and revisions</option>
          <option value="Oral preps">Oral preps</option>
          <option value="Mixed bag">Mixed bag</option>
          <option value="Other">Other</option>
        </select>
        <select v-model="className">
          <option value="">Class:</option>
          <option value="Physics">Physics</option>
          <option value="Math">Math</option>
          <option value="Chemistry">Chemistry</option>
          <option value="Geography">Geography</option>
          <option value="Biology">Biology</option>
          <option value="EDB(I.T)">EDB(I.T)</option>
          <option value="English">English</option>
          <option value="Turkish">Turkish</option>
          <option value="Philosophy">Philosophy</option>
          <option value="Religion">Religion</option>
          <option value="Music">Music</option>
        </select>
        <select v-model="isPublic">
          <option :value="true">Puplic</option>
          <option :value="false">Private</option>
        </select>
        <p><button @click="rediger">Edit</button></p>
        <p><button @click="slet">Delete</button></p>
      </div>
    </section>
  </PageLayout>
</template>

<style scoped>
.create-note-form {
  width: 100%;
  min-height: 520px;
  height: 57vh;

  margin-top: var(--big-margin);
}
.create-note-form input {
  height: 60px;
  width: 100%;
  border-radius: var(--border-radius-small);
  background-color: #ffffff60;
  border: 5px solid var(--main-accent-color-blue);
  font-size: var(--font-size-small);
  color: var(--body-text-color);
  outline: none;
  box-sizing: border-box;
  font-family: 'Lora', serif;
  padding-left: var(--small-margin);
}
.body-text-input {
  height: 400px;
}
.create-note-form input:focus {
  border: 5px solid var(--hover-color);
}
.create-note-form textarea {
  width: 100%;
  border-radius: var(--border-radius-small);
  background-color: #ffffff60;
  border: 5px solid var(--main-accent-color-blue);
  font-size: var(--font-size-small);
  color: var(--body-text-color);
  outline: none;
  box-sizing: border-box;
  font-family: 'Lora', serif;
  padding-left: var(--small-margin);
  field-sizing: content;
  min-height: 200px;
  max-height: 320px;
  resize: none;
  line-height: 120%;
}
.create-note-form textarea:focus {
  border: 5px solid var(--hover-color);
}
.selects {
  display: flex;
  gap: 20px;
}
select {
  min-width: 20%;
  width: fit-content;
  height: 50px;
  border-radius: var(--border-radius-small);
  background-color: #ffffff60;
  border: 5px solid var(--main-accent-color-blue);
  font-size: var(--font-size-tiny);
  font-weight: 500;
  color: var(--body-text-color);
  outline: none;
  box-sizing: border-box;
  font-family: 'Lora', serif;
  padding-left: 20px;
}
.selects select:focus {
  border: 5px solid var(--hover-color);
}
.selects p:last-child {
  margin-left: auto;
}
.selects p {
  margin-top: 0;
  margin-bottom: 0;
}
.selects button {
  height: 50px;
  width: 210px;
  border-radius: var(--border-radius-small);
  border: none;
  background: var(--main-accent-color-blue);
  font-size: var(--font-size-small);
  color: white;
  text-shadow: 2px 2px 2px #5b7271;
  cursor: pointer;
  transition: all 0.4s cubic-bezier(0.17, 0.84, 0.44, 1);
}
.selects button:hover {
  background-color: var(--hover-color);
}
option {
  background-color: #e8eff3;
  font-size: var(--font-size-tiny);
  border-radius: 15px;
  outline: none;
  border: none;
}
@media (max-width: 925px) {
  .selects button {
    width: 100px;
  }
  .selects {
    gap: 5px;
  }
  select {
    width: 125px;
    padding-left: 5px;
  }
  .create-note-form {
    min-height: none;
  }
}
@media (max-width: 600px) {
  .selects {
    display: block;
  }
  select {
    margin-right: 5px;
    margin-bottom: 10px;
    width: fit-content;
    min-width: 150px;
  }
  .selects button {
    width: 100%;
    margin-top: 15px;
  }
  .create-note-form {
    margin-top: 20px;
  }
}
</style>
