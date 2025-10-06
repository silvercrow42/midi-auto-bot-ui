<script setup>
import MidiPlayer from "@/components/MidiPlayer/index.vue";
import Room from "@/components/Room/index.vue";
import {onMounted} from "vue";
import {emitter} from "@/utils/EventBus.js";
import {PyWebviewEventType} from "@/events/index.js";
import {useRuntimeStore} from "@/store/runtime.js";

const runtimeStore = useRuntimeStore();
onMounted(() => {
  emitter.on(PyWebviewEventType.PROGRESS, onProgress)
  emitter.on(PyWebviewEventType.REFRESH_REMOTE_FILE, onRefreshRemoteFile)
  emitter.on(PyWebviewEventType.SET_CHANNEL, onSetChannel)
  emitter.on(PyWebviewEventType.SET_IS_PLAYING, (isPlaying) => runtimeStore.setIsPlaying(isPlaying))
})
const onRefreshRemoteFile = (filepath) => {
  runtimeStore.setCurrentFile(filepath)
}
const onSetChannel = (channel) => {
  runtimeStore.setChannel(channel)
}

const onProgress = (progress) => {
  runtimeStore.setCurrentTime(progress)
}
</script>

<template>
  <el-tabs id="app">
    <el-tab-pane label="独奏">
      <midi-player/>
    </el-tab-pane>
    <el-tab-pane label="合奏">
      <room/>
    </el-tab-pane>
  </el-tabs>
</template>

<style scoped>
</style>
