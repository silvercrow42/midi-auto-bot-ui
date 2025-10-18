<template>
  <el-select :model-value="props.modelValue" @visible-change="onVisibleChange"
             :placeholder="placeholder" :title="title" collapse-tags multiple
             collapse-tags-tooltip @change="setProgram">
    <template #label="{ label, value }">
      <span>{{ label }}: </span>
    </template>
    <el-option
        v-for="item in options"
        :key="item.value"
        :label="item.label"
        :value="item.value"
    />
  </el-select>
</template>

<script setup lang="ts">
import {computed, onMounted, onUnmounted, ref, watch} from "vue";
import {getApis} from "@/utils/PyWebview";
import {emitter} from "@/utils/EventBus";
import {PyWebviewEventType} from "@/events";
import {useRuntimeStore} from "@/store/runtime";

const runtimeStore = useRuntimeStore();
const placeholder = "点击以选择需要演奏的音轨"
const props = withDefaults(defineProps<{
  modelValue?: number[]
}>(), {})
onMounted(() => {
  emitter.on(PyWebviewEventType.SET_PROGRAMS, getTrackSummaries)
  if (runtimeStore.currentFile) {
    getTrackSummaries()
  }
})
onUnmounted(() => {
  emitter.off(PyWebviewEventType.SET_PROGRAMS, getTrackSummaries)
})
const title = computed(() => {
  if (props.modelValue == null) {
    return placeholder
  } else {
    return options.value.filter(item => item.value === props.modelValue).map(item => item.label).join(",")
  }
})
const options = ref([])
const onVisibleChange = async (visible) => {
  if (visible) {
    await getTrackSummaries()
  }
}
const getTrackSummaries = async () => {
  const res = await getApis().get_track_summaries()
  options.value = res.filter(item => item.has_notes)
      .map(item => ({
        value: item.track_index,
        label: `音轨 ${item.track_index}: ${item.name}`,
      }))
}
const emits = defineEmits(["change"]);
const setProgram = async (value) => {
  emits("change", value)
}
defineExpose({getTrackSummaries})
</script>

<style scoped lang="scss">

</style>