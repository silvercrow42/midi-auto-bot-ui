<template>
  <el-select size="small" v-model="selections" placeholder="Select" style="width: 240px"
             collapse-tags collapse-tags-tooltip multiple @change="setChannels">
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

const selections = ref([])

const options = ref([])
const getTrackSummaries = async () => {
  const res = await (await getApis()).get_track_summaries()
  options.value = res.map(item => ({
    value: item.channels[0],
    label: `音轨 ${item.track_index}: ${item.name}`,
  }))
  await getChannels()
}

const setChannels = async () => {
  let channels = selections.value;
  if (channels.length === 0)
    return
  await (await getApis()).set_channels(channels)
}

const getChannels = async () => {
  selections.value = await (await getApis()).get_channels()
}
defineExpose({getTrackSummaries})
</script>

<style scoped lang="scss">

</style>