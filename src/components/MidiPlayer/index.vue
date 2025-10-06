<template>
  <div>
    <light-mode-switch style="display: flex;justify-content: right"/>
    <el-space>
      <el-form-item label="被附加的窗口">
        <el-input size="small" readonly class="operator-field" :model-value="runtimeStore?.currentWindow?.title"
                  @click="windowsListRef.open()"/>
      </el-form-item>
      <el-form-item label="正在播放">
        <el-input size="small" :disabled="runtimeStore.isBandMode" readonly class="operator-field"
                  :model-value="runtimeStore?.currentFile?.file_name"
                  @click="midiFileListRef.open()"/>
      </el-form-item>
      <el-form-item label="激活音轨">
        <channel-selector class="operator-field" :disabled="runtimeStore.isBandMode" ref="channelSelectorRef"
                          :model-value="runtimeStore?.channel"
                          @change="onChangeChannel"/>
      </el-form-item>
    </el-space>
    <progress-bar :current-time="runtimeStore?.currentTime" :total-time="runtimeStore?.totalDuration"
                  :is-playing="runtimeStore?.isPlaying" :disabled="runtimeStore.isBandMode"
                  @start="startPlay" @stop="stopPlay" @pause="pausePlay" :seek-to="seekPlay"/>
    <keyboard-panel/>
    <midi-file-list ref="midiFileListRef" @change-file="file => runtimeStore.setCurrentFile(file)"/>
    <windows-list ref="windowsListRef"/>
    <key-mapper-list ref="keyMapperListRef"/>
    <el-dropdown class="float-button">
      <el-button>操作</el-button>
      <template #dropdown>
        <el-dropdown-menu>
          <el-dropdown-item @click="midiFileListRef.open()">文件列表</el-dropdown-item>
          <el-dropdown-item @click="windowsListRef.open()">窗口列表</el-dropdown-item>
          <el-dropdown-item @click="keyMapperListRef.open()">按键配置</el-dropdown-item>
        </el-dropdown-menu>
      </template>
    </el-dropdown>
  </div>
</template>

<script setup lang="ts">
import {onMounted, onUnmounted, ref, watch} from "vue";
import {getApis} from "@/utils/PyWebview";
import {PyWebviewEventType} from "@/events";
import ProgressBar from "@/components/Commons/ProgressBar.vue";
import ChannelSelector from "@/components/Commons/ChannelSelector.vue";
import LightModeSwitch from "@/components/MidiPlayer/LightModeSwitch.vue";
import MidiFileList from "@/components/MidiPlayer/MidiFileList.vue";
import {ElMessage} from "element-plus";
import KeyboardPanel from "@/components/MidiPlayer/KeyboardPanel/index.vue";
import {emitter} from "@/utils/EventBus";
import WindowsList from "@/components/MidiPlayer/WindowsList.vue";
import {useRuntimeStore} from "@/store/runtime";
import KeyMapperList from "@/components/MidiPlayer/KeyMapperList.vue";

const runtimeStore = useRuntimeStore();

const channelSelectorRef = ref(null);
const midiFileListRef = ref<InstanceType<typeof MidiFileList>>();
const windowsListRef = ref<InstanceType<typeof WindowsList>>();
const keyMapperListRef = ref<InstanceType<typeof KeyMapperList>>();
onMounted(() => {
  emitter.on(PyWebviewEventType.ROOM_ID_CHANGED, onRoomJoined)
})
onUnmounted(() => {
  emitter.off(PyWebviewEventType.ROOM_ID_CHANGED, onRoomJoined)
})
// 利用缓存特性防止重复切换
watch(() => runtimeStore.currentFile, async (midiInfo) => {
  const response = await (await getApis()).load_midi_file(midiInfo.file_path);
  runtimeStore.setTotalDuration(response.duration)
  await channelSelectorRef.value?.getTrackSummaries();
  await getChannels()
  ElMessage.success("已加载MIDI文件")
})
const channel = ref()
const onChangeChannel = async (value) => {
  await (await getApis()).set_channel_cmd(value)
}
const getChannels = async () => {
  channel.value = await (await getApis()).get_channel()
}
const startPlay = async () => {
  if (!runtimeStore.currentFile) {
    ElMessage.error("请先选择一个MIDI文件再尝试播放");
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
  runtimeStore.currentTime = 0;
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
  runtimeStore.currentTime = position;
}
const onRoomJoined = async (roomId: number) => {
  runtimeStore.setRoomId(roomId)
}
</script>

<style lang="scss" scoped>
.operator-field {
  min-width: 100px;
}
</style>