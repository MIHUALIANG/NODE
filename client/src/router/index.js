import { createRouter, createWebHistory } from 'vue-router';
import Home from '@/views/Home.vue';
import Records from '@/views/Records.vue';
import Editor from '@/views/Editor.vue';
import Detail from '@/views/Detail.vue';

const routes = [
  {
    path: '/',
    name: 'Home',
    component: Home
  },
  {
    path: '/records',
    name: 'Records',
    component: Records
  },
  {
    path: '/editor',
    name: 'Editor',
    component: Editor
  },
  {
    path: '/entry/:id',
    name: 'Detail',
    component: Detail
  }
];

const router = createRouter({
  history: createWebHistory(),
  routes
});

export default router;
