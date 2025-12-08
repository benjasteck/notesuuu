<template>
  <PageLayout
    :overTitle="`Hi ${userStore.navn}`"
    title="Home"
    subtitle="Are you ready to study? 🧑‍🏫 <br/> See your notes or make a new one!"
  >
    <div class="accordion-wrapper">
      <!-- check om der er personlige notes -->
      <p v-if="!groupedNotes || Object.keys(groupedNotes).length === 0">
        You haven't written any notes...
      </p>
      <!-- ellers loop igennem dem via groupednotes fra composable-->
      <div v-for="(notes, cls) in groupedNotes" :key="cls" class="accordion">
        <input
          type="radio"
          name="radio-a"
          :id="cls"
          :checked="Object.keys(groupedNotes)[0] === cls"
        />
        <label class="accordion-label" :for="cls">{{ cls }}</label>
        <div class="accordion-content">
          <!-- Loop through notes for this class -->
          <a v-for="note in notes" :key="note.id" :href="`/notes/${note.id}`">{{ note.title }}</a>
        </div>
      </div>
    </div>
    <p class="knap1"><button class="knap" @click="skrivNy">Write a new note!</button></p>
  </PageLayout>
  <div class="stickynote-big bigSticky1">
    <p>Need help? Contact over: <span>notesu@gmail.com</span></p>
  </div>
  <img class="hand-image" src="../assets/hand.png" alt="" />
</template>

<style scoped>
input {
  position: absolute;
  opacity: 0;
  z-index: -1;
}
.accordion-wrapper {
  border-radius: 8px;
  overflow: hidden;
  height: 32vh;
  overflow-y: scroll;
  box-shadow: 0 4px 4px -2px rgba(0, 0, 0, 0.5);
  width: 850px;
  margin-top: var(--medium-margin);
  margin-bottom: var(--small-margin);
}
.accordion {
  width: 100%;

  overflow: hidden;
  overflow-x: auto;
  margin-bottom: 16px;
}

.accordion-label {
  display: flex;
  -webkit-box-pack: justify;
  justify-content: space-between;
  padding: 16px;
  background: var(--main-accent-color-blue);
  font-weight: bold;
  cursor: pointer;
  font-size: var(--font-size-small);
  transition: 0.3s ease-in;
  width: 100%;
}
.accordion-label:hover {
  background: rgb(239, 246, 250);
}
.accordion-label::after {
  content: '\276F';
  width: 16px;
  height: 16px;
  text-align: center;
  -webkit-transition: all 0.3s;
  transition: all 0.3s;
}
.accordion-content {
  max-height: 0;
  padding: 0 16px;
  font-size: var(--font-size-tiny);
  background: rgb(245, 252, 255);
  -webkit-transition: all 0.3s;
  transition: all 0.3s;
  display: flex;
  flex-wrap: wrap;
}
.accordion-content a {
  margin: 0;
  font-size: var(--font-size-tiny);
  color: var(--hover-color);
  margin-left: 20px;
  display: block;
}
input:checked + .accordion-label {
  background: var(--secondary-color);
}
input:checked + .accordion-label::after {
  -webkit-transform: rotate(90deg);
  transform: rotate(90deg);
}
input:checked ~ .accordion-content {
  max-height: 100vh;
  padding: 16px;
}
.knap {
  width: 850px;
  height: 60px;
  border-radius: var(--border-radius-big);
  border: none;
  background-color: var(--main-accent-color-blue);
  color: white;
  font-size: var(--font-size-small);
  font-family: 'Lora', serif;
  text-shadow: 2px 2px 2px #5b7271;
  transition: 0.3s ease-in;
}
.knap:hover {
  cursor: pointer;
  background: rgb(239, 246, 250);
  color: #5b7271;
  text-shadow: none;
}
.stickynote-big {
  position: absolute;
  background-color: var(--secondary-color);
  height: 200px;
  width: 200px;
  padding: 10px;
  filter: drop-shadow(2px 2px 5px #161616);
  font-size: var(--font-size-small);
  font-family: 'Indie Flower', cursive;
  text-align: center;
  display: flex;
  align-items: center;
  line-height: 110%;
}
.stickynote-big p {
  margin: 0;
}
.stickynote-big p span {
  font-size: 25px;
}
.stickynote-big.bigSticky1 {
  top: 88px;
  right: 10%;
  transform: rotate(5deg);
}
.hand-image {
  position: absolute;
  bottom: 0;
  right: 0;
  height: 50%;
  width: auto;
}
@media (max-width: 1500px) {
  .hand-image {
    height: auto;
    width: 25%;
  }
}
@media (max-width: 1350px) {
  .hand-image {
    display: none;
  }
}
@media (max-width: 1200px) {
  .stickynote-big {
    height: 100px;
    width: 190px;
  }
}
@media (max-width: 1036px) {
  .accordion-wrapper {
    width: 100%;
  }
  .knap {
    width: 100%;
  }
}
@media (max-width: 725px) {
  .stickynote-big {
    display: none;
  }
}
</style>

<script setup>
import PageLayout from './pageHead.vue'
import { useUserStore } from '../stores/user'
import { useGroupedNotes } from '@/composables/useGroupedNotes'
import { useRouter } from 'vue-router'

const userStore = useUserStore()
const { groupedNotes } = useGroupedNotes()
const router = useRouter()

const skrivNy = () => {
  router.push('/ny-note')
}
</script>
