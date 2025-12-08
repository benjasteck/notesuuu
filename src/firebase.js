import { initializeApp } from 'firebase/app'
import { getFirestore } from 'firebase/firestore'
import { getAuth, GoogleAuthProvider } from 'firebase/auth'
import { getAI, getGenerativeModel, GoogleAIBackend } from 'firebase/ai'

// Your Firebase configuration (keep your real keys here)
const firebaseConfig = {
  apiKey: 'AIzaSyCopdOaFQDN_x0xUWbrfbC491YNazNsPf4',
  authDomain: 'notesapp-2557d.firebaseapp.com',
  projectId: 'notesapp-2557d',
  storageBucket: 'notesapp-2557d.firebasestorage.app',
  messagingSenderId: '414995370229',
  appId: '1:414995370229:web:abd6d2d617fa6a911735bc',
  measurementId: 'G-BDX99P8P5E',
}

// Initialize Firebase
const app = initializeApp(firebaseConfig)
const ai = getAI(app, { backend: new GoogleAIBackend() })
export const model = getGenerativeModel(ai, { model: 'gemini-2.5-flash' })
// Export Firestore and Auth for use in your app
export const db = getFirestore(app)
export const auth = getAuth(app)
export const googleProvider = new GoogleAuthProvider()
