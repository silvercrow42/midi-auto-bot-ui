<template>
  <el-select size="small" :model-value="selection" placeholder="Select" style="width: 240px"
             collapse-tags collapse-tags-tooltip @change="setChannels">
    <template #label="{ label, value }">
      <span>{{ label }}: </span>
      <span style="font-weight: bold">{{ value }}</span>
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
import {ref} from "vue";
import {getApis} from "@/utils/PyWebview";

const selection = ref()

const options = ref([])
const getTrackSummaries = async () => {
  const res = await (await getApis()).get_track_summaries()
  options.value = res.filter(item => item.has_notes)
      .map(item => ({
        value: item.channels[0],
        label: `音轨 ${item.track_index}: ${item.name}`,
      }))
  await getChannels()
}

const setChannels = async (value) => {
  await (await getApis()).set_channel(value)
  selection.value = value
}

const getChannels = async () => {
  selection.value = await (await getApis()).get_channel()
}
defineExpose({getTrackSummaries})
</script>

<style scoped lang="scss">

</style>