<template>
  <div :class="keyboardClass"/>
</template>

<script lang="ts" setup>
import {defineProps, onMounted, onUnmounted, reactive, ref, watch} from 'vue'
import Keyboard from 'simple-keyboard'
import 'simple-keyboard/build/css/index.css'
import {KeyEventType, Keylogger} from "@/utils/Keylogger";
import {getApis} from "@/utils/PyWebview";
import {PyWebviewEventType} from "@/events";
import {emitter} from "@/utils/EventBus";

const props = defineProps({
  keyboardClass: {
    default: 'simple-keyboard',
    type: String
  },
  input: {
    default: ''
  },
  maxLength: {default: ''}
})
const keyboard = ref(null)
const displayDefault = reactive({
  'backspace': 'Back',
  'capsLock': 'Caps',
  'enter': 'Enter',
  'tab': 'Tab',
  'shift': 'Shift',
  'space': ' ',
  'control': 'Ctrl',
  'meta': 'Win',
  'alt': 'Alt',
})

watch(
    () => props.input,
    (input) => {
      keyboard.value.setInput(input)
    }
)

onMounted(() => {
  document.addEventListener("keydown", onPhysicalKeyDown);
  document.addEventListener("keyup", onPhysicalKeyUp);
  emitter.on(PyWebviewEventType.NOTE_ON, onRemoteKeyDown)
  emitter.on(PyWebviewEventType.NOTE_OFF, onRemoteKeyUp)
  keyboard.value = new Keyboard(props.keyboardClass, {
    onKeyPress: onVirtualKeyDown,
    onKeyReleased: onVirtualKeyUp,
    layoutCandidates: null,
    layout: {
      // 默认布局
      default: [
        '` 1 2 3 4 5 6 7 8 9 0 - = backspace',
        'tab q w e r t y u i o p [ ] \\',
        "capsLock a s d f g h j k l ; ' enter",
        'shift z x c v b n m , . / shift',
        'control meta alt space alt control'
      ],
      // shift布局
      shift: [
        '~ ! @ # $ % ^ & * ( ) _ + backspace',
        'tab Q W E R T Y U I O P { } |',
        'capsLock A S D F G H J K L : " enter',
        'shift Z X C V B N M < > ? shift',
        'control meta alt space alt control'
      ]
    },
    // 按钮展示文字
    display: displayDefault,
    // 按钮样式
    buttonTheme: [{
      class: 'hg-button-space',
      buttons: 'space'
    }],
    // 输入限制长度
    maxLength: props.maxLength,
  })
})

onUnmounted(() => {
  document.removeEventListener("keydown", onPhysicalKeyDown);
  document.removeEventListener("keyup", onPhysicalKeyUp);
  emitter.off(PyWebviewEventType.NOTE_ON, onRemoteKeyDown)
  emitter.off(PyWebviewEventType.NOTE_OFF, onRemoteKeyUp)
})
const sendKeyDown = async (key: string) => {
  await (await getApis()).keydown(key);
}
const sendKeyUp = async (key: string) => {
  await (await getApis()).keyup(key);
}
// 记录正在触发的按键事件 0-物理键盘 1-虚拟键盘
const keylogger = new Keylogger()
const handleKeyDown = (key: string, type: KeyEventType, sendApi = true) => {
  if (keylogger.setPressedEvent(key, type)) { // 仅首次按下才触发事件
    keyboard.value.addButtonTheme(key, "hg-button-pressed");
    if (sendApi) sendKeyDown(key)
  }
}
const handleKeyUp = (key: string, type: KeyEventType, sendApi = true) => {
  if (keylogger.clearPressedEvent(key, type)) {// 仅末次抬起才触发事件
    keyboard.value.removeButtonTheme(key, "hg-button-pressed");
    if (sendApi) sendKeyUp(key)
  }
}
const onPhysicalKeyDown = (event: KeyboardEvent) => {
  // event 参数的类型为 KeyboardEvent
  // 如果焦点在输入框上，则不处理该事件
  if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) {
    return;
  }
  event.preventDefault()
  let key = event.key === ' ' ? 'space' : event.key
  if (key.length === 1) // 特殊按键不作映射保证安全
    handleKeyDown(key, KeyEventType.PHYSICAL)
}
const onPhysicalKeyUp = (event: KeyboardEvent) => {
  // event 参数的类型为 KeyboardEvent
  // 如果焦点在输入框上，则不处理该事件
  if (event.target instanceof HTMLInputElement || event.target instanceof HTMLTextAreaElement) {
    return;
  }
  event.preventDefault()
  let key = event.key === ' ' ? 'space' : event.key
  if (key.length === 1) // 特殊按键不作映射保证安全
    handleKeyUp(key, KeyEventType.PHYSICAL)
}
const onVirtualKeyDown = (key: string, event: MouseEvent) => {
  // 判断是左键还是右键
  if (event && event.button === 2) {
    console.log('右键点击:', key);
  } else {
    // 左键点击（默认情况）
    handleKeyDown(key, KeyEventType.VIRTUAL)
  }
}

const onVirtualKeyUp = (key: string, event: PointerEvent) => {
  // 判断是左键还是右键
  if (event?.button === 2) {
    console.log('右键松开:', key);
  } else {
    // 左键点击（默认情况）
    handleKeyUp(key, KeyEventType.VIRTUAL)
  }
}

const onRemoteKeyDown = (key: string) => {
  handleKeyDown(key, KeyEventType.REMOTE, false)
}
const onRemoteKeyUp = (key: string) => {
  handleKeyUp(key, KeyEventType.REMOTE, false)
}

</script>
<style scoped lang="scss">
.hg-theme-default {
  background-color: var(--keyboard-bg-color);
}

.simple-keyboard {
  :deep(.hg-button) {
    background-color: var(--keyboard-button-color);
    color: var(--keyboard-text-color);
    box-shadow: var(--keyboard-box-shadow);
  }

  :deep(.hg-button-space) {
    min-width: 40%;
  }

  :deep(.hg-button-pressed) {
    background-color: var(--keyboard-active-button-color);
    color: var(--keyboard-active-text-color);
    box-shadow: var(--keyboard-active-box-shadow);
  }
}
</style>