import { VueQueryPlugin } from '@tanstack/vue-query';
import { createPinia } from 'pinia';
import { createApp } from 'vue';

import { i18n } from './app/i18n';
import { queryClient } from './app/query';
import { createAppRouter } from './app/router';
import App from './App.vue';

import './styles/index.css';

const app = createApp(App);
app.use(createPinia());
app.use(i18n);
app.use(VueQueryPlugin, { queryClient });
app.use(createAppRouter());
app.mount('#app');
