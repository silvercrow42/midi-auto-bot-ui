<template>
  <div>
    <el-skeleton v-if="loading" :rows="5" animated/>
    <el-tabs v-else v-model="currentTab" :before-leave="handleBeforeLeave">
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
  </div>
</template>

<script setup lang="ts">

import MidiPlayer from "@/components/MidiPlayer/index.vue";
import Room from "@/components/Room/index.vue";
import Settings from "@/components/Settings/index.vue";
import {onMounted, ref} from "vue";
import {ElMessage, TabPaneName} from "element-plus";
import {useRuntimeStore} from "@/store/runtime";
import {getApis} from "@/utils/PyWebview";

const loading = ref(true)
const runtimeStore = useRuntimeStore();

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
onMounted(() => {
  debugger
  getApis().finally(() => loading.value = false)
})
</script>

<style scoped lang="scss">

</style>