import { createRouter, createWebHistory } from 'vue-router'
import SampleVue from '@/components/SampleVue.vue'
import LoginPage from '@/components/LoginPage.vue'
import RootPage from '@/components/RootPage.vue'
import { useAuthStore } from '@/stores/auth'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      name: '',
      component: SampleVue,
    },
    {
      path: '/login',
      name: 'login',
      component: LoginPage,
      meta: {
        guestOnly: true,
      },
    },
    {
      path: '/root-page',
      name: 'root-page',
      component: RootPage,
      meta: {
        authed: true,
      },
    },
  ],
})

router.beforeEach(async (to) => {
  const auth = useAuthStore()
  if (to.meta.authed && !auth.user) {
    return { name: 'login' }
  }
  if (to.meta.guestOnly && auth.user) {
    return { name: 'root-page' }
  }
})

export default router
