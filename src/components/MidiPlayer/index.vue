<template>
  <div>
    <el-form inline label-width="80px">
      <el-form-item style="width: calc(33% - 40px);" label="正在演奏">
        <file-selector/>
      </el-form-item>
      <el-form-item style="width: calc(33% - 40px);" label="激活音轨">
        <program-selector :disabled="runtimeStore.isBandMode" :model-value="runtimeStore?.programs"
                          @change="onChangeProgram"/>
      </el-form-item>
      <el-form-item style="width: calc(33% - 40px);" label="升降调">
        <transpose-octaves-controller class="operator-field"/>
      </el-form-item>
    </el-form>
    <progress-bar :current-time="runtimeStore?.currentTime" :total-time="runtimeStore?.totalDuration"
                  :is-playing="runtimeStore?.isPlaying" :disabled="runtimeStore.isBandMode"
                  @start="startPlay" @stop="stopPlay" @pause="pausePlay" :seek-to="seekPlay"/>
    <keyboard-panel/>
  </div>
</template>

<script setup lang="ts">
import {getApis} from "@/utils/PyWebview";
import ProgressBar from "@/components/Commons/ProgressBar.vue";
import ProgramSelector from "@/components/Commons/ProgramSelector.vue";
import {ElMessage} from "element-plus";
import KeyboardPanel from "@/components/MidiPlayer/KeyboardPanel/index.vue";
import {useRuntimeStore} from "@/store/runtime";
import FileSelector from "@/components/Commons/FileSelector/index.vue"
import TransposeOctavesController from "@/components/Commons/TransposeOctavesController.vue";

const runtimeStore = useRuntimeStore();

const onChangeProgram = async (value) => {
  await getApis().set_programs(value)
}
const startPlay = async () => {
  if (!runtimeStore.currentFile) {
    ElMessage.error("请先选择一个MIDI文件再尝试演奏");
    return;
  }
  if (runtimeStore.roomInfo) {
    await getApis().start_cmd(runtimeStore.currentTime)
  } else {
    await getApis().start_cmd()
  }
}

const stopPlay = async () => {
  if (runtimeStore.roomInfo) {
    await getApis().stop_cmd(true)
  } else {
    await getApis().stop_cmd()
  }
}

const pausePlay = async () => {
  if (runtimeStore.roomInfo) {
    await getApis().pause_cmd(runtimeStore.currentTime)
  } else {
    await getApis().pause_cmd()
  }
}

const seekPlay = async (position: number) => {
  if (runtimeStore.roomInfo) {
    await getApis().seek_cmd(position, true)
  } else {
    await getApis().seek_cmd(position)
  }
}
</script>

<style lang="scss" scoped>
</style>