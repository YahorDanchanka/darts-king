import { RouteRecordRaw } from 'vue-router'

const routes: RouteRecordRaw[] = [
  {
    path: '/',
    component: () => import('layouts/MainLayout.vue'),
    children: [
      {
        path: '',
        name: 'menu',
        component: () => import('pages/IndexPage.vue'),
      },
      {
        path: 'game',
        name: 'game',
        component: () => import('pages/GamePage.vue'),
      },
      {
        path: 'skins',
        name: 'skins',
        component: () => import('pages/SkinsPage.vue'),
      },
      {
        path: 'achievements',
        name: 'achievements',
        component: () => import('pages/AchievementsPage.vue'),
      },
    ],
  },

  // Always leave this as last one,
  // but you can also remove it
  {
    path: '/:catchAll(.*)*',
    component: () => import('pages/ErrorNotFound.vue'),
  },
]

export default routes
