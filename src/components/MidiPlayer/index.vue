<template>
  <div id="app">
    <el-container>
      <el-header>
        <h1>MIDI 自动演奏器</h1>
      </el-header>
      <el-main>
        <el-container>
          <el-main>
            <light-mode-switch/>
            <channel-selector ref="channelSelectorRef"/>
            <progress-bar :current-time="currentTime" :total-time="totalDuration" :is-playing="isPlaying"
                          @start="startPlay" @stop="stopPlay" @pause="pausePlay" :seek-to="seekPlay"/>
            <keyboard-panel/>
          </el-main>
          <el-aside width="30%">
            正在播放：{{ currentFile?.file_name }}
            <midi-file-list @load-midi="selectMidi"/>
          </el-aside>
        </el-container>
      </el-main>
    </el-container>

  </div>
</template>

<script setup lang="ts">
import {computed, onMounted, onUnmounted, ref} from "vue";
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

const isPlaying = ref(false);
const currentTime = ref(0);
const totalDuration = ref(0);
const channelSelectorRef = ref(null);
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
const currentFile = ref<MidiFileInfo>();
const selectMidi = async (midiInfo: MidiFileInfo) => {
  await loadMidi(midiInfo);
  currentFile.value = midiInfo;
}

const loadMidi = async (midiInfo: MidiFileInfo) => {
  const response = await (await getApis()).load_midi_file(midiInfo.file_path);
  if (response.success) {
    totalDuration.value = response.duration;
    await channelSelectorRef.value?.getTrackSummaries();
  }
}

const startPlay = async () => {
  if (!currentFile.value) {
    ElMessage.error("请先选择一个MIDI文件再尝试播放");
    return;
  }
  const response = await (await getApis()).start_playback();
  if (response.success) {
    isPlaying.value = true;
  }
}

const stopPlay = async () => {
  const response = await (await getApis()).stop_playback();
  if (response.success) {
    isPlaying.value = false;
    currentTime.value = 0;
  }
}

const pausePlay = async () => {
  const response = await (await getApis()).pause_playback();
  if (response.success) {
    isPlaying.value = false;
  }
}

const seekPlay = async (position: number) => {
  const response = await (await getApis()).seek_playback(position);
  if (response.success) {
    currentTime.value = position;
  }
}

const onProgress = (progress) => {
  currentTime.value = progress;
}
</script>

<style lang="scss" scoped>
</style>