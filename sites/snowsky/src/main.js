import { createApp } from 'vue'
import App from './App.vue'
import './main.scss'

const root = document.querySelector('#app')
createApp(App, { isCatalog: root.dataset.page === 'catalog' }).mount(root)
