import { createRouter, createWebHistory } from 'vue-router'
import { MessengerView } from '../components/messenger-view'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    {
      path: '/',
      redirect: '/chat',
    },
    {
      path: '/chat/:chatId?',
      name: 'messenger',
      component: MessengerView,
    },
  ],
})

export default router
