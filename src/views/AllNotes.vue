<template>
  <PageLayout overTitle="A collection of all notes" title="Notes">
    <div class="note-list-container">
      <div class="list-options">
        <p>
          <button :class="{ active: sortByClass }" @click="toggleSortByClass">Filter class</button>
        </p>
        <p>
          <button :class="{ active: sortByWeek }" @click="toggleSortByWeek">Filter type</button>
        </p>
        <p><input type="text" placeholder="Search.." v-model="searchQuery" /></p>
      </div>
      <div class="list">
        <!-- for hver note i filter listen lav en listitem -->
        <div class="listItem" v-for="note in filteredNotes" :key="note.id" @click="openNote(note)">
          <div class="list-item-left">
            <p class="list-item-left-title">{{ note.title }}</p>
            <p>{{ note.author }}</p>
          </div>
          <div class="list-item-right">
            <p>{{ note.week }}</p>
            <p>|</p>
            <p>{{ note.class }}</p>
            <p>|</p>
            <p>{{ formatDate(note.date) }}</p>
          </div>
        </div>
      </div>
    </div>
  </PageLayout>
</template>

<style scoped>
.list-options {
  display: flex;
  gap: var(--small-margin);
  justify-content: right;
}
.list-options button {
  height: 60px;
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
.list-options button:hover {
  background-color: var(--hover-color);
}
.list-options input {
  height: 60px;
  width: 400px;
  border-radius: var(--border-radius-small);
  background-color: #ffffff60;
  border: 5px solid var(--main-accent-color-blue);
  font-size: var(--font-size-small);
  color: var(--body-text-color);
  outline: none;
  box-sizing: border-box;
}
.list-options input:focus {
  border: 5px solid var(--hover-color);
}
.list {
  padding: var(--medium-margin);
  padding-top: 30px;
  padding-bottom: 30px;
  background-color: #ffffff60;
  width: calc(100% - 100px);
  height: 45vh;
  border-radius: var(--border-radius-big);
  border: 5px solid var(--main-accent-color-blue);
  overflow-y: scroll;
}
.listItem {
  display: flex;
  font-size: var(--font-size-small);
  border-bottom: 5px solid var(--main-accent-color-blue);
  cursor: pointer;
  border-radius: var(--border-radius-small);
  gap: 20px;
  padding: 1em;
}
.listItem p {
  display: inline;
  white-space: normal;
}
.listItem:hover {
  background-color: #ffffff;
}
.list-item-left {
  display: flex;
  gap: var(--small-margin);
  flex-wrap: wrap;
}
.list-item-left p:first-of-type {
  font-weight: 500;
}
.list-item-right {
  display: flex;
  gap: var(--small-margin);
  text-align: right;
  min-width: 0; /* allow children to shrink */
  width: fit-content;
  white-space: normal;
  margin-left: auto;
}
.list-item-left p,
.list-item-right p {
  display: inline-block; /* shrink to content width */
  max-width: 100%; /* but wrap if too wide for container */
  white-space: normal; /* allow wrapping */
  overflow-wrap: break-word;
  margin-top: 0;
  margin-bottom: 0;
}
.list-item-left-title {
  max-width: 20vw !important;
}
@media (max-width: 1200px) {
  .list-item-left {
    flex-direction: column;
    gap: 10px 10px;
  }
  .list-item-right {
    flex-direction: column;
    gap: 10px 10px;
  }
  .list-item-right p:nth-child(2),
  .list-item-right p:nth-child(4) {
    display: none;
  }
  .list-options button {
    width: 150px;
  }
  .list-options input {
    width: 250px;
  }
}
@media (max-width: 750px) {
  .list-options button {
    width: 100px;
  }
  .list-options input {
    width: 200px;
  }
  .list {
    padding: var(--small-margin);
    width: calc(100% - 40px);
  }
}
@media (max-width: 580px) {
  .list-options button {
    width: 60px;
  }
  .list-options input {
    width: 150px;
  }
  .list-options {
    justify-content: left;
    gap: 10px;
  }
}
</style>

<script setup>
import { useNotesStore } from '../stores/notes'
import { useDateFormatter } from '../composables/useDateFormatter'
import { useNoteFilter } from '@/composables/useNoteFilter'
import PageLayout from './pageHead.vue'
import { onMounted, ref, computed } from 'vue'
import { useRouter } from 'vue-router'

const notesStore = useNotesStore()
const router = useRouter()
const searchQuery = ref('')
const sortByClass = ref(false)
const sortByWeek = ref(false)

//når component er done så hent notes
onMounted(async () => {
  await notesStore.fetchNotes()
})

//åben en note
const openNote = (note) => {
  router.push(`/notes/${note.id}`)
}

// gør sårn der ikk står milisecond og ting
const { formatDate } = useDateFormatter()

//tar en query ergo det du skrev i søgefeltet of ændrer listen
const { filteredNotes } = useNoteFilter(notesStore, searchQuery, sortByClass, sortByWeek)

// toggle sortering
const toggleSortByClass = () => {
  sortByClass.value = !sortByClass.value
  sortByWeek.value = false
}
const toggleSortByWeek = () => {
  sortByWeek.value = !sortByWeek.value
  sortByClass.value = false
}
</script>
