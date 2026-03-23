import { createRouter, createWebHistory } from 'vue-router';
import HomePage from '../pages/HomePage.vue';
import DetailPage from '../pages/DetailPage.vue';
import PublishPage from '../pages/PublishPage.vue';
import UpdatePage from '../pages/UpdatePage.vue';
import Layout from '../components/Layout/Layout.vue';

const routes = [
  {
    path: '/',
    component: Layout,
    children: [
      {
        path: '',
        name: 'Home',
        component: HomePage,
      },
      {
        path: 'pets/:id',
        name: 'Detail',
        component: DetailPage,
        props: true,
      },
      {
        path: 'publish',
        redirect: '/publish/new',
      },
      {
        path: 'publish/new',
        name: 'PublishNew',
        component: PublishPage,
      },
      {
        path: 'publish/update',
        name: 'PublishUpdate',
        component: UpdatePage,
      },
    ],
  },
];

const router = createRouter({
  history: createWebHistory(),
  routes,
});

export default router;
