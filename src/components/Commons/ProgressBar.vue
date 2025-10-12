<template>
  <div class="audio_wrap_content" :style="[{ backgroundColor: backgroundColor }]">
    <div class="audio_control_content">
      <el-button title="演奏" type="primary" size="small" @click="startPlay" circle :icon="VideoPlay"
                 :disabled="disabled||isPlaying"/>
      <el-button title="暂停" type="warning" size="small" @click="pausePlay" circle :icon="VideoPause"
                 :disabled="disabled||!isPlaying"/>
      <el-button title="停止" type="danger" size="small" @click="stopPlay" circle :icon="VideoPause"
                 :disabled="disabled||!isPlaying"/>
      <div class="slider">
        <span>{{ formattedCurrentTime }}</span>
        <div>
          <el-slider :disabled="disabled" :model-value="sliderValue" :show-tooltip="false"
                     @update:model-value="seekTo"/>
        </div>
        <span>{{ formattedTotalTime }}</span>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import {VideoPause, VideoPlay} from "@element-plus/icons-vue";
import {computed, ref, watch} from "vue";
import {formatTime} from "@/utils";

const formattedCurrentTime = computed(() => {
  return formatTime(props.currentTime);
});

const formattedTotalTime = computed(() => {
  return formatTime(props.totalTime);
});
computed(() => {
  return props.currentTime / props.totalTime * 100;
});
const props = withDefaults(defineProps<{
  backgroundColor?: string;
  isPlaying: boolean;
  currentTime: number;
  totalTime: number;
  seekTo: (time: number) => Promise<void>;
  disabled?: boolean;
}>(), {
  backgroundColor: "rgba(255,255,255,0.15)",
  isPlaying: false,
  currentTime: 0,
  totalTime: 0,
  disabled: false,
});


const emits = defineEmits(["start", "stop", "pause", "seek"]);

const startPlay = () => {
  emits("start");
};

const stopPlay = () => {
  emits("stop");
};

const pausePlay = () => {
  emits("pause");
};

const loading = ref(false)
const sliderValue = ref(0);
const computeSliderValue = (currentTime: number, totalTime: number) => {
  if (loading.value) {
    return;
  }
  sliderValue.value = currentTime / totalTime * 100;
}

watch(() => props.currentTime, (value) => {
  computeSliderValue(value, props.totalTime)
})

watch(() => props.totalTime, (value) => {
  computeSliderValue(props.currentTime, value)
})
const seekTo = async (value) => {
  loading.value = true;
  await props.seekTo(props.totalTime * value / 100);
  loading.value = false;
};
</script>

<style scoped lang="scss">
.audio_wrap_content {
  height: 26px;
  border-radius: 15px;
}

.audio_control_content {
  margin: 0 auto;
  width: 90%;
  height: 100%;
  display: flex;

  .slider {
    flex: 1;
    width: 100%;
    display: flex;
    align-items: center;

  }

  .slider div {
    flex: 1;
  }

  .slider span {
    margin: 0 15px;
    font-size: 10px;
    color: var(--el-color-info-rgb);
  }

  justify-content: space-between;
  align-items: center;
}
</style>