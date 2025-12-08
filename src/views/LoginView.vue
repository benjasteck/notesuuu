<template>
  <h1>NOTESU</h1>
  <div class="formContainer">
    <div class="log-in-title-wrapper">
      <h2>Log Ind</h2>
    </div>

    <section>
      <div class="txt_field">
        <input type="text" required id="usernameText" autocomplete="off" v-model="email" />
        <label id="username">Email</label>
      </div>
      <div class="txt_field">
        <input type="password" required id="passwordText" v-model="password" />
        <label id="password">Password</label>
      </div>
      <div id="buttons">
        <div class="pass" @click="register">Register</div>
        <div class="pass inactive">|</div>
        <div class="pass" @click="register">Forgot Password?</div>
      </div>
      <div class="submit-buttons">
        <p><button @click="login">Submit</button></p>
        <p style="color: var(--body-text-color); line-height: 10%; margin-top: 35px">or</p>
        <p><button @click="signInWithGoogle">Log In with Google</button></p>
      </div>
      <p v-if="errMsg" class="errMsg" style="color: var(--error-color)">{{ errMsg }}</p>
    </section>
  </div>
  <div class="stickynote-big bigSticky1"><p>Notesu is a website for sharing notes</p></div>
  <div class="stickynote-big bigSticky2"><p>Categorize notes to find them later</p></div>
  <div class="stickynote-small smallSticky1">
    <p>Search by name, date etc.</p>
  </div>
  <div class="stickynote-small smallSticky2">
    <p>Keep track of your notes online</p>
  </div>
  <div class="stickynote-small smallSticky3">
    <p>Share with your friends</p>
  </div>
  <div class="stickynote-small smallSticky4">
    <p>Use AI to help you summarize</p>
  </div>
</template>
<style scoped>
h1 {
  font-family: 'Indie Flower', cursive;
  margin-top: var(--big-margin);
  margin-bottom: var(--big-margin);
  text-align: center;
  font-size: var(--font-size-big);
  font-weight: 400;
  line-height: 105px;
  color: var(--title-color);
  text-shadow: 2px 2px 4px black;
}
.formContainer {
  padding: var(--medium-margin);
  padding-top: 30px;
  padding-bottom: 30px;
  background-color: #ffffff82;
  width: 430px;
  border-radius: var(--border-radius-big);
  border: 5px solid var(--main-accent-color-blue);
  margin: 0 auto;
}
h2 {
  text-align: center;
  color: var(--body-text-color);
  font-size: var(--font-size-medium);
  margin: 0;
  line-height: 100%;
  padding-bottom: 30px;
  border-bottom: 2px solid var(--main-accent-color-blue);
}
section {
  box-sizing: border-box;
}
section .txt_field {
  position: relative;
  border-bottom: 2px solid var(--main-accent-color-blue);
  margin: 30px 0;
  margin-bottom: 30px;
  font-size: 22px;
}
.txt_field input {
  width: 100%;
  padding: 0 5px;
  height: 50px;
  font-size: 22px;
  border: none;
  background: none;
  outline: none;
  color: var(--body-text-color);
}
.txt_field label {
  position: absolute;
  top: 50%;
  left: 5px;
  color: var(--title-color);
  transform: translateY(-50%);
  font-size: var(--font-size-small);
  pointer-events: none;
  transition: 0.5s;
}
.txt_field span::before {
  content: '';
  position: absolute;
  top: 40px;
  left: 0;
  width: 100%;
  height: 2px;
  background: rgb(196, 196, 200);
  transition: 0.5s;
}
.txt_field input:focus ~ label,
.txt_field input:valid ~ label {
  top: -5px;
  color: #adadad;
}
.txt_field input:focus ~ span::before,
.txt_field input:valid ~ span::before {
  width: 100%;
}
.pass {
  margin: -5px 0 0px 5px;
  color: var(--body-text-color);
  font-size: 20px;
}
.pass:not(.inactive):hover {
  text-decoration: underline;
  cursor: pointer;
}
.pass {
  position: relative;
  display: inline-block;
  cursor: pointer;
  -webkit-user-select: none;
  -moz-user-select: none;
  -ms-user-select: none;
  user-select: none;
}
.submit-buttons {
  display: flex;
  gap: var(--small-margin);
  height: fit-content;
  margin-top: 10px;
}
.submit-buttons button {
  background-color: var(--main-accent-color-blue);
  padding: 10px 20px 10px 20px;
  border: none;
  border-radius: var(--border-radius-small);
  color: white;
  font-size: var(--font-size-tiny);
  text-shadow: 2px 2px 2px #5b7271;
  cursor: pointer;
  transition: all 0.4s cubic-bezier(0.17, 0.84, 0.44, 1);
}
.submit-buttons button:hover {
  background-color: var(--hover-color);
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
.stickynote-small {
  position: absolute;
  background-color: var(--secondary-color);
  height: 150px;
  width: 150px;
  padding: 10px;
  filter: drop-shadow(1px 1px 4px #161616);
  font-size: var(--font-size-small);
  font-family: 'Indie Flower', cursive;
  text-align: center;
  display: flex;
  align-items: center;
  line-height: 100%;
}
.stickynote-big p {
  margin: 0;
}
.stickynote-big.bigSticky1 {
  top: 15%;
  left: 10%;
  transform: rotate(5deg);
}
.stickynote-big.bigSticky2 {
  top: 40%;
  right: 10%;
  transform: rotate(-5deg);
}
.stickynote-small.smallSticky1 {
  top: 15%;
  right: 20%;
  transform: rotate(2deg);
}
.stickynote-small.smallSticky2 {
  top: 40%;
  left: 17%;
  transform: rotate(-3deg);
}
.stickynote-small.smallSticky3 {
  top: 60%;
  left: 10%;
  transform: rotate(5deg);
}
.stickynote-small.smallSticky4 {
  top: 65%;
  right: 18%;
  transform: rotate(5deg);
}
</style>
<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { auth, googleProvider } from '@/firebase'
import { signInWithEmailAndPassword, signInWithPopup, GoogleAuthProvider } from 'firebase/auth'

const router = useRouter()
const email = ref('')
const password = ref('')
const errMsg = ref('')

//kalder sign in auth method og hvis det passer så log in ellers så vis errmsg
const login = async () => {
  if (!email.value || !password.value) {
    errMsg.value = 'Please fill in both fields'
    return
  }
  try {
    await signInWithEmailAndPassword(auth, email.value, password.value)
    router.push('/home')
  } catch (error) {
    errMsg.value = 'Email or password was wrong'
  }
}

//log ind med google
const signInWithGoogle = async () => {
  try {
    const provider = new GoogleAuthProvider()
    const result = await signInWithPopup(auth, provider)
    console.log(result.user, 'bro in')
    router.push('/home')
  } catch (error) {
    console.error(error)
    errMsg.value = error.message
  }
}

const register = () => {
  router.push('/register')
}
</script>
