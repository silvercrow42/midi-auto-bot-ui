<template>
  <el-drawer v-model="visible" width="30%">
    <template #title>
      曲谱列表
      <el-button style="width: 30px" @click="refreshMidiList" :icon="Refresh" text/>
    </template>
    <el-table :data="midiFileList" :show-header="false" style="width: 100%"
              @row-click="onClick" :row-style="{cursor: 'pointer'}">
      <el-table-column type="index"/>
      <el-table-column prop="file_name"
                       show-overflow-tooltip/>
    </el-table>
  </el-drawer>
</template>

<script setup lang="ts">

import {getApis} from "@/utils/PyWebview";
import {ref, watch} from "vue";
import {MidiFileInfo} from "@/types";
import {Refresh} from "@element-plus/icons-vue";
import {useRuntimeStore} from "@/store/runtime";

const visible = ref(false);

const runtimeStore = useRuntimeStore();
const open = () => {
  visible.value = true;
  refreshMidiList();
}

const midiFileList = ref<MidiFileInfo[]>([]);
const refreshMidiList = async () => {
  midiFileList.value = await (await getApis()).refresh_midi_list();
}

const onClick = async (item: MidiFileInfo) => {
  runtimeStore.setCurrentFile(item)
}
defineExpose({open})
</script>

<style scoped lang="scss">

</style>