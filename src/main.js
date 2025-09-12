import './assets/main.css'
import {createApp} from 'vue'
import App from './App.vue'


const app = createApp(App);

import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
// main.ts
import 'element-plus/theme-chalk/dark/css-vars.css'
import "./assets/_themes.css"

app.use(ElementPlus)

import * as ElementPlusIconsVue from '@element-plus/icons-vue'
import {emitter} from "@/utils/EventBus.js";

for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
    app.component(key, component)
}

window.sendEvent = (eventName, data) => {
    emitter.emit(eventName, data)
}

app.mount('#app')
