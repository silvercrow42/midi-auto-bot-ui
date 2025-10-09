<template>
  <el-tabs id="app" v-model="currentTab" :before-leave="handleBeforeLeave">
    <el-tab-pane label="独奏" name="独奏">
      <midi-player/>
    </el-tab-pane>
    <el-tab-pane label="合奏" name="合奏">
      <room/>
    </el-tab-pane>
    <el-tab-pane label="设置" name="设置">
      <settings/>
    </el-tab-pane>
  </el-tabs>
</template>

<script setup lang="ts">
import MidiPlayer from "@/components/MidiPlayer/index.vue";
import Settings from "@/components/Settings/index.vue";
import Room from "@/components/Room/index.vue";
import {onMounted, ref} from "vue";
import {emitter} from "@/utils/EventBus.js";
import {PyWebviewEventType} from "@/events/index.js";
import {useRuntimeStore} from "@/store/runtime.js";
import {ElMessage, TabPaneName} from "element-plus";

const runtimeStore = useRuntimeStore();
onMounted(() => {
  emitter.on(PyWebviewEventType.PROGRESS, (progress) => runtimeStore.setCurrentTime(progress))
  emitter.on(PyWebviewEventType.REFRESH_REMOTE_FILE, (file) => runtimeStore.setCurrentFile(file))
  emitter.on(PyWebviewEventType.SET_CHANNEL, (channel) => runtimeStore.setChannel(channel))
  emitter.on(PyWebviewEventType.SET_IS_PLAYING, (isPlaying) => runtimeStore.setIsPlaying(isPlaying))
  emitter.on(PyWebviewEventType.SET_CURRENT_TIME, (time) => runtimeStore.setCurrentTime(time))
})
const currentTab = ref("独奏")
const handleBeforeLeave = (activeName: TabPaneName, oldActiveName: TabPaneName) => {
  console.log(activeName, oldActiveName)
  if (runtimeStore.isBandMode && activeName === "独奏") {
    ElMessage.error("请先退出合奏模式")
    return false
  } else if (runtimeStore.isPlaying) {
    ElMessage.error("请先停止演奏")
    return false
  }
  return true
}
</script>
<style scoped>
</style>
