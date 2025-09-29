<template>
  <div id="app">
    <el-container>
      <el-header>
        <h1>MIDI 自动演奏器</h1>
        <light-mode-switch style="display: flex;justify-content: right"/>
      </el-header>
      <el-main>
        <el-space>
          <el-form-item label="被附加的窗口">
            <el-input size="small" readonly class="operator-field" :model-value="runtimeStore?.currentWindow?.title"
                      @click="windowsListRef.open()"/>
          </el-form-item>
          <el-form-item label="正在播放">
            <el-input size="small" readonly class="operator-field" :model-value="runtimeStore?.currentFile?.file_name"
                      @click="midiFileListRef.open()"/>
          </el-form-item>
          <el-form-item label="激活音轨">
            <channel-selector class="operator-field" ref="channelSelectorRef"/>
          </el-form-item>
        </el-space>
        <el-space>
          <el-form-item label="升降调">
            <ascend-descend-controller class="operator-field" v-model="level"/>
          </el-form-item>
          <el-form-item label="扩展">
            <expand-controller class="operator-field" v-model:base-note="baseNote" v-model:ratio="ratio"/>
          </el-form-item>
          <el-button @click="onApplyStrategies">确认</el-button>
        </el-space>
        <progress-bar :current-time="currentTime" :total-time="totalDuration" :is-playing="isPlaying"
                      @start="startPlay" @stop="stopPlay" @pause="pausePlay" :seek-to="seekPlay"/>
        <keyboard-panel/>
        <midi-file-list ref="midiFileListRef"/>
        <windows-list ref="windowsListRef"/>
        <el-dropdown class="float-button">
          <el-button>操作</el-button>
          <template #dropdown>
            <el-dropdown-menu>
              <el-dropdown-item @click="midiFileListRef.open()">文件列表</el-dropdown-item>
              <el-dropdown-item @click="windowsListRef.open()">窗口列表</el-dropdown-item>
            </el-dropdown-menu>
          </template>
        </el-dropdown>
      </el-main>
    </el-container>

  </div>
</template>

<script setup lang="ts">
import {computed, onMounted, onUnmounted, ref, watch} from "vue";
import {getApis} from "@/utils/PyWebview";
import {PyWebviewEventType} from "@/events";
import ProgressBar from "@/components/MidiPlayer/ProgressBar.vue";
import ChannelSelector from "@/components/MidiPlayer/ChannelSelector.vue";
import LightModeSwitch from "@/components/MidiPlayer/LightModeSwitch.vue";
import MidiFileList from "@/components/MidiPlayer/MidiFileList.vue";
import {MidiFileInfo} from "@/types";
import {ElMessage} from "element-plus";
import KeyboardPanel from "@/components/MidiPlayer/KeyboardPanel/index.vue";
import {emitter} from "@/utils/EventBus";
import WindowsList from "@/components/MidiPlayer/WindowsList.vue";
import {useRuntimeStore} from "@/store/runtime";
import AscendDescendController from "@/components/MidiPlayer/AscendDescendController.vue";
import MidiNoteSelector from "@/components/MidiPlayer/MidiNoteSelector.vue";
import ExpandController from "@/components/MidiPlayer/ExpandController.vue";

const runtimeStore = useRuntimeStore();
watch(() => runtimeStore.currentWindow, (window) => {
  console.log(window)
})

const isPlaying = ref(false);
const currentTime = ref(0);
const totalDuration = ref(0);
const channelSelectorRef = ref(null);
const midiFileListRef = ref<InstanceType<typeof MidiFileList>>();
const windowsListRef = ref<InstanceType<typeof WindowsList>>();
computed(() => {
  if (totalDuration.value <= 0) {
    return 0;
  }
  return currentTime.value / totalDuration.value * 100;
});
onMounted(() => {
  emitter.on(PyWebviewEventType.PROGRESS, onProgress)
})
onUnmounted(() => {
  emitter.off(PyWebviewEventType.PROGRESS, onProgress)
})
// 利用缓存特性防止重复切换
watch(() => runtimeStore.currentFile, async (midiInfo) => {
  const response = await (await getApis()).load_midi_file(midiInfo.file_path);
  totalDuration.value = response.duration;
  await channelSelectorRef.value?.getTrackSummaries();
  ElMessage.success("已加载MIDI文件")
})

const startPlay = async () => {
  if (!runtimeStore.currentFile) {
    ElMessage.error("请先选择一个MIDI文件再尝试播放");
    return;
  }
  await (await getApis()).start_playback()
  isPlaying.value = true;
}

const stopPlay = async () => {
  await (await getApis()).stop_playback()
  isPlaying.value = false;
  currentTime.value = 0;
}

const pausePlay = async () => {
  await (await getApis()).pause_playback()
  isPlaying.value = false;
}

const seekPlay = async (position: number) => {
  await (await getApis()).seek_playback(position)
  currentTime.value = position;
}

const onProgress = (progress) => {
  currentTime.value = progress;
}

const level = ref(0);
const baseNote = ref();
const ratio = ref();
const onApplyStrategies = async () => {
  await (await getApis()).apply_strategies(level.value, baseNote.value, ratio.value);
  ElMessage.success("已应用调音策略")
}
</script>

<style lang="scss" scoped>
.float-button {
  position: absolute;
  right: 20px;
  bottom: 20px;
}

.operator-field {
  min-width: 100px;
}
</style>