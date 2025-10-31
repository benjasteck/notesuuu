<script setup>
import { ref, onMounted, computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { getFirestore, doc, getDoc, Timestamp } from 'firebase/firestore'
import { useDateFormatter } from '../composables/useDateFormatter'
import { useCurrentUser } from '@/composables/useCurrentUser'

const db = getFirestore()
const route = useRoute()
const router = useRouter()
const note = ref(null)

//set current logged in guy
const { currentUser } = useCurrentUser()

//do shit when component is loadrd
onMounted(async () => {
  const noteId = route.params.id
  const docRef = doc(db, 'notes', noteId)
  const docSnap = await getDoc(docRef)
  if (docSnap.exists()) {
    note.value = { id: docSnap.id, ...docSnap.data() }
  } else {
    console.log('No such note!')
  }
})

// form date
const { formatDate } = useDateFormatter()

//check if logged on usser is the author
const isAuthor = computed(() => {
  return currentUser.value && note.value && currentUser.value.uid === note.value.authorUid
})

//send to edit page
const rediger = () => {
  if (!isAuthor.value) {
    alert('You are not the author of this note!')
    return
  }
  router.push(`/notes/${note.value.id}/edit`)
}
</script>

<template>
  <section class="main-view" v-if="note">
    <div class="top-texts">
      <p class="home-over-title">{{ note.author }}</p>
      <p>|</p>
      <p>{{ note.class }}</p>
      <p>|</p>
      <p>{{ note.week }}</p>
      <p class="last-child">{{ formatDate(note.date) }}</p>
      <!--kald format date fra compsoable-->
    </div>

    <h1 class="home-title">{{ note.title }}</h1>
    <div class="body-text-container">
      <p class="body-text">{{ note.bodyText }}</p>
    </div>
    <p v-if="isAuthor">
      <button @click="rediger">Rediger</button>
    </p>
  </section>

  <!-- hvis note ikke er loaded -->
  <section class="main-view" v-else>
    <p>Loading note...</p>
  </section>
</template>

<style scoped>
.main-view {
  width: 90%;
  max-width: 1500px;
  height: 100%;

  margin: 0 auto;
}
.home-title {
  margin: 0;
  padding-top: var(--small-margin);
  font-size: var(--font-size-big);
  font-family: 'Indie Flower', cursive;
  line-height: 100%;
  font-weight: 400;
  text-shadow: 1px 1px 4px black;
  color: var(--title-color);
}
.top-texts {
  display: flex;
  margin: 0;
  padding-top: var(--big-margin);
  font-size: var(--font-size-small);
  line-height: 100%;
  gap: 20px;
  > p {
    margin: 0;
  }
}
.top-texts > p.last-child {
  margin-left: auto;
}
.body-text-container {
  padding: var(--medium-margin);
  padding-top: 30px;
  padding-bottom: 30px;
  background-color: #ffffff60;
  width: calc(100% - 100px);
  height: 45vh;
  border-radius: var(--border-radius-big);
  border: 5px solid var(--main-accent-color-blue);
}
.body-text {
  font-size: var(--font-size-small);
}
button {
  background-color: var(--main-accent-color-blue);
  padding: 15px 30px 15px 30px;
  border: none;
  border-radius: var(--border-radius-small);
  color: white;
  font-size: var(--font-size-tiny);
  text-shadow: 2px 2px 2px #5b7271;
  cursor: pointer;
  transition: all 0.4s cubic-bezier(0.17, 0.84, 0.44, 1);
}
button:hover {
  background-color: var(--hover-color);
}
</style>
