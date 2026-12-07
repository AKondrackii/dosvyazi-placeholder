import { createApp } from 'vue'
import App from './App.vue'
import './main.css'

const mount = document.querySelector('#app')
createApp(App, { isStatus: mount.dataset.page === 'status' }).mount(mount)
