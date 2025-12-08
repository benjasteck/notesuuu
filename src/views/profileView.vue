<template>
  <PageLayout
    :overTitle="`Hey ${userStore.navn}`"
    title="Profil"
    subtitle="This is your personal profile💁🏼<br/>
    Here you can edit your information"
  >
    <div class="containere">
      <input
        type="text"
        name=""
        id=""
        class="info-container"
        placeholder="Name"
        v-model="userStore.navn"
        @blur="validateName"
      /><!--henter navn fra store-->
      <div class="info-container">
        <p>{{ userStore.email }}</p>
      </div>
      <p class="button2"><button @click="update">Update Profile</button></p>
      <p class="button"><button @click="del">Delete Profile</button></p>
    </div>
    <img src="../assets/girl.png" alt="" />
  </PageLayout>
</template>

<style scoped>
.containere {
  width: 100%;
  max-width: 850px;
  height: 360px;
  display: flex;
  flex-direction: column;
  gap: var(--small-margin);
}
.info-container {
  background-color: #ffffff82;
  width: 99.33%;
  height: 60px;
  border-radius: var(--border-radius-big);
  border: 5px solid var(--main-accent-color-blue);
  font-size: var(--font-size-small);
  display: flex;
  align-items: center;
}
.info-container p {
  margin: 0;
  margin-left: var(--small-margin);
  line-height: 100%;
}
.containere input {
  padding-left: 20px;
  width: calc(99.333% - 20px);
}

button {
  width: 100%;
  height: 50px;
  border-radius: var(--border-radius-big);
  border: none;
  background-color: var(--error-color);
  color: white;
  font-size: var(--font-size-small);
  font-family: 'Lora', serif;
  text-shadow: 2px 2px 2px #5b7271;
  cursor: pointer;
}
.button2 button {
  background-color: var(--main-accent-color-blue);
  transition: all 0.4s cubic-bezier(0.17, 0.84, 0.44, 1);
}
.button2 button:hover {
  background-color: var(--hover-color);
}
.button {
  margin: 0;
  margin-top: auto;
}
img {
  position: absolute;
  bottom: 0;
  right: 0;
  height: calc(100% - 80px);
  width: auto;
}
@media (max-width: 1600px) {
  img {
    height: auto;
    width: 30%;
  }
}
@media (max-width: 1320px) {
  img {
    display: none;
  }
  .button {
    margin-top: 0;
  }
}
</style>

<script setup>
import { useUserStore } from '../stores/user'
import { useProfile } from '@/composables/useProfile'
import { ref } from 'vue'
import PageLayout from './pageHead.vue'

const error = ref('')
const userStore = useUserStore()
const { updateUser, deleteUserAccount } = useProfile()

//valider inputted, skal være imellem 3 og 15 tegn, numre mellemrum og ingen special karaktere
const validateName = () => {
  if (!userStore.navn || userStore.navn.trim().length === 0) {
    error.value = 'Name must be filled.'
    return false
  } else if (userStore.navn.length < 3) {
    error.value = 'Name must be atleast 3 characters'
    return false
  } else if (userStore.navn.length > 15) {
    error.value = 'Name cannot be longer than 15 characters'
    return false
  }
  const regex = /^[a-zA-Z0-9\s]+$/
  if (!regex.test(userStore.navn)) {
    error.value = 'Name cannot contain special characters'
    return false
  } else {
    error.value = ''
    return true
  }
}
//kalder methods i compsosable
const update = () => {
  console.log(validateName)
  if (validateName()) {
    updateUser(userStore.navn)
  }
}
const del = () => deleteUserAccount()
</script>
