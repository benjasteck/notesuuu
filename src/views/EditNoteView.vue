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
    alert('Ku ikk lige finde det du leder efter')
  }
})
//check om de er author
const isAuthor = computed(() => {
  return currentUser.value && note.value && currentUser.value.uid === note.value.authorUid
})
//check om felter er fyldt derefter kald efter store
const rediger = async () => {
  if (!title.value || !bodyText.value || !week.value || !className.value) {
    alert('Udfyld alle felter')
    return
  }
  await notesStore.updateNote(note.value.id, {
    title: title.value,
    bodyText: bodyText.value,
    week: week.value,
    class: className.value,
    isPublic: isPublic.value,
  })
  alert('Note opdateret!')
}
//samme som før check, spørg, slet og så smid dem tilbage til notes
const slet = async () => {
  if (!isAuthor.value) {
    alert('Du kan kun slette dine egne noter!')
    return
  }
  const confirmDelete = confirm('Er du sikker på, at du vil slette denne note?')
  if (!confirmDelete) return
  await notesStore.deleteNote(note.value.id)
  alert('Note slettet!')
  router.push('/notes')
}
</script>

<template>
  <PageLayout overTitle="Rediger en note" title="Rediger Note">
    <section class="create-note-form">
      <p><input type="text" placeholder="Titel.." v-model="title" /></p>
      <p><textarea placeholder="Tekst.." v-model="bodyText"></textarea></p>
      <div class="selects">
        <select v-model="week">
          <option value="">Uge:</option>
          <option value="Uge 33">Uge 33</option>
          <option value="Uge 34">Uge 34</option>
          <option value="Uge 35">Uge 35</option>
          <option value="Uge 36">Uge 36</option>
          <option value="Uge 37">Uge 37</option>
          <option value="Uge 38">Uge 38</option>
          <option value="Uge 39">Uge 39</option>
          <option value="Uge 40">Uge 40</option>
          <option value="Uge 41">Uge 41</option>
          <option value="Uge 42">Uge 42</option>
          <option value="Uge 43">Uge 43</option>
        </select>
        <select v-model="className">
          <option value="">Klasse:</option>
          <option value="Adv JS Apps">Adv JS Apps</option>
          <option value="Content Management Systems">Content Management Systems</option>
          <option value="Digital Marketing">Digital Marketing</option>
          <option value="Drone Pilot">Drone Pilot</option>
          <option value="DTP Adobe">DTP Adobe</option>
        </select>
        <select v-model="isPublic">
          <option value="">Synlighed:</option>
          <option :value="true">Offentlig</option>
          <option :value="false">Privat</option>
        </select>
        <p><button @click="rediger">Rediger</button></p>
        <p><button @click="slet">Slet</button></p>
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
  gap: 50px;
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
</style>
