import { getAuth, onAuthStateChanged } from 'firebase/auth'
import { createRouter, createWebHistory } from 'vue-router'

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', redirect: '/login' },
    {
      path: '/register',
      component: () => import('../views/RegisterView.vue'),
      meta: { hideNav: true },
    },
    { path: '/login', component: () => import('../views/LoginView.vue'), meta: { hideNav: true } },
    {
      path: '/home',
      component: () => import('../views/HomeView.vue'),
      meta: {
        requiresAuth: true,
      },
    },
    {
      path: '/notes',
      component: () => import('../views/AllNotes.vue'),
      meta: {
        requiresAuth: true,
      },
    },
    {
      path: '/notes/:id',
      component: () => import('../views/SingleNote.vue'),
      meta: {
        requiresAuth: true,
      },
    },
    {
      path: '/notes/:id/edit',
      component: () => import('../views/EditNoteView.vue'),
      meta: {
        requiresAuth: true,
      },
    },
    {
      path: '/ny-note',
      component: () => import('../views/CreateNote.vue'),
      meta: {
        requiresAuth: true,
      },
    },
    {
      path: '/profil',
      component: () => import('../views/profileView.vue'),
      meta: {
        requiresAuth: true,
      },
    },
  ],
})

const getCurrentUser = () => {
  return new Promise((resolve, reject) => {
    const removeListener = onAuthStateChanged(
      getAuth(),
      (user) => {
        removeListener()
        resolve(user)
      },
      reject,
    )
  })
}

router.beforeEach(async (to, from, next) => {
  if (to.matched.some((record) => record.meta.requiresAuth)) {
    if (await getCurrentUser()) {
      next()
    } else {
      alert('log in bro')
      next('/')
    }
  } else {
    next()
  }
})

export default router
