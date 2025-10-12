<template>
  <div>
    <el-form inline label-width="80px">
      <el-form-item style="width: calc(33% - 40px);" label="正在演奏">
        <file-selector/>
      </el-form-item>
      <el-form-item style="width: calc(33% - 40px);" label="激活音轨">
        <channel-selector :disabled="runtimeStore.isBandMode" ref="channelSelectorRef"
                          :model-value="runtimeStore?.channel"
                          @change="onChangeChannel"/>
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
import {onMounted, onUnmounted, ref, watch} from "vue";
import {getApis} from "@/utils/PyWebview";
import {PyWebviewEventType} from "@/events";
import ProgressBar from "@/components/Commons/ProgressBar.vue";
import ChannelSelector from "@/components/Commons/ChannelSelector.vue";
import {ElMessage} from "element-plus";
import KeyboardPanel from "@/components/MidiPlayer/KeyboardPanel/index.vue";
import {emitter} from "@/utils/EventBus";
import {useRuntimeStore} from "@/store/runtime";
import FileSelector from "@/components/Commons/FileSelector/index.vue"
import TransposeOctavesController from "@/components/Commons/TransposeOctavesController.vue";

const runtimeStore = useRuntimeStore();

const channelSelectorRef = ref(null);
onMounted(() => {
  emitter.on(PyWebviewEventType.ROOM_ID_CHANGED, onRoomJoined)
})
onUnmounted(() => {
  emitter.off(PyWebviewEventType.ROOM_ID_CHANGED, onRoomJoined)
})
const onChangeChannel = async (value) => {
  await (await getApis()).set_channel_cmd(value)
}
const startPlay = async () => {
  if (!runtimeStore.currentFile) {
    ElMessage.error("请先选择一个MIDI文件再尝试演奏");
    return;
  }
  if (runtimeStore.roomId) {
    await (await getApis()).start_cmd(runtimeStore.currentTime)
  } else {
    await (await getApis()).start_cmd()
  }
}

const stopPlay = async () => {
  if (runtimeStore.roomId) {
    await (await getApis()).stop_cmd(true)
  } else {
    await (await getApis()).stop_cmd()
  }
}

const pausePlay = async () => {
  if (runtimeStore.roomId) {
    await (await getApis()).pause_cmd(runtimeStore.currentTime)
  } else {
    await (await getApis()).pause_cmd()
  }
}

const seekPlay = async (position: number) => {
  if (runtimeStore.roomId) {
    await (await getApis()).seek_cmd(position, true)
  } else {
    await (await getApis()).seek_cmd(position)
  }
}
const onRoomJoined = async (roomId: number) => {
  runtimeStore.setRoomId(roomId)
}
</script>

<style lang="scss" scoped>
</style>