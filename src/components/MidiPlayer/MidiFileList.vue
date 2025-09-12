<template>
  <el-table :data="midiFileList" :show-header="false" style="width: 100%"
            @row-click="onClick" :row-style="{cursor: 'pointer'}">
    <el-table-column type="index"/>
    <el-table-column prop="file_name"
                     show-overflow-tooltip/>
  </el-table>
</template>

<script setup lang="ts">

import {getApis} from "@/utils/PyWebview";
import {onMounted, ref} from "vue";
import {MidiFileInfo} from "@/types";

onMounted(() => {
  refreshMidiList();
})

const midiFileList = ref<MidiFileInfo[]>([]);
const refreshMidiList = async () => {
  midiFileList.value = await (await getApis()).refresh_midi_list();
}

const emits = defineEmits(['loadMidi'])
const onClick = async (item: MidiFileInfo) => {
  emits('loadMidi', item)
}

</script>

<style scoped lang="scss">

</style>