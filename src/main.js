// 创建vue基础app
import './assets/main.css'
import {createApp} from 'vue'
import App from './App.vue'

const app = createApp(App);

// 引入element plus
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import 'element-plus/theme-chalk/dark/css-vars.css'
import "./assets/_themes.css"

app.use(ElementPlus)

// 引入element plus 图标
import * as ElementPlusIconsVue from '@element-plus/icons-vue'

for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
    app.component(key, component)
}

// 引入event bus支持发送事件
import {emitter} from "@/utils/EventBus.js";

window.sendEvent = (eventName, data) => {
    emitter.emit(eventName, data)
}

// 引入全局右键菜单
import '@imengyu/vue3-context-menu/lib/vue3-context-menu.css'
import ContextMenu from '@imengyu/vue3-context-menu'

app.use(ContextMenu)

// 引入状态管理用于全局设置
import {createPinia} from 'pinia'

app.use(createPinia())

app.mount('#app')
