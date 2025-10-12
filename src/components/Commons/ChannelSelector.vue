<template>
  <el-select :model-value="props.modelValue" @visible-change="onVisibleChange"
             :placeholder="placeholder" :title="title" collapse-tags
             collapse-tags-tooltip @change="setChannels">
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
import {computed, onMounted, onUnmounted, ref} from "vue";
import {getApis} from "@/utils/PyWebview";
import {emitter} from "@/utils/EventBus";
import {PyWebviewEventType} from "@/events";

const placeholder = "点击以选择需要演奏的音轨"
const props = withDefaults(defineProps<{
  modelValue: number
}>(), {})
onMounted(() => {
  emitter.on(PyWebviewEventType.SET_CHANNEL, getTrackSummaries)
})
onUnmounted(() => {
  emitter.off(PyWebviewEventType.SET_CHANNEL, getTrackSummaries)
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
  const res = await (await getApis()).get_track_summaries()
  options.value = res.filter(item => item.has_notes)
      .map(item => ({
        value: item.channels[0],
        label: `音轨 ${item.track_index}: ${item.name}`,
      }))
}
const emits = defineEmits(["change"]);
const setChannels = async (value) => {
  emits("change", value)
}
defineExpose({getTrackSummaries})
</script>

<style scoped lang="scss">

</style>