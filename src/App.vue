<template>
  <div id="app">
    <module-tabs/>
  </div>
</template>

<script setup lang="ts">
import {onMounted, ref, watch} from "vue";
import {emitter} from "@/utils/EventBus.js";
import {PyWebviewEventType} from "@/events/index.js";
import {useRuntimeStore} from "@/store/runtime.js";
import {ElMessage, TabPaneName} from "element-plus";
import {getApis} from "@/utils/PyWebview";
import ModuleTabs from "@/components/ModuleTabs.vue";

const runtimeStore = useRuntimeStore();
onMounted(async () => {
  emitter.on(PyWebviewEventType.PROGRESS, (progress) => runtimeStore.setCurrentTime(progress))
  emitter.on(PyWebviewEventType.REFRESH_REMOTE_FILE, (file) => runtimeStore.setCurrentFile(file))
  emitter.on(PyWebviewEventType.SET_PROGRAMS, (programs) => runtimeStore.setPrograms(programs))
  emitter.on(PyWebviewEventType.SET_IS_PLAYING, (isPlaying) => runtimeStore.setIsPlaying(isPlaying))
  emitter.on(PyWebviewEventType.SET_CURRENT_TIME, (time) => runtimeStore.setCurrentTime(time))
  emitter.on(PyWebviewEventType.SET_TRANSPOSE_OCTAVES, (octaves) => runtimeStore.setTransposeOctaves(octaves))
  emitter.on(PyWebviewEventType.SET_CLIENT_ID, (clientId) => {
    runtimeStore.setClientId(clientId);
  })
  emitter.on(PyWebviewEventType.REFRESH_ROOM_INFO, (newRoomInfo) => {
    runtimeStore.setRoomInfo(newRoomInfo)
  })
})
// 利用缓存特性防止重复切换
watch(() => runtimeStore.currentFile, async (midiInfo) => {
  debugger
  const response = await getApis().load_midi_file(midiInfo.file_path);
  runtimeStore.setTotalDuration(response.duration)
  ElMessage.success("已加载MIDI文件")
})
</script>
<style scoped>
</style>
