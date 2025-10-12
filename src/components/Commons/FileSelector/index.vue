<template>
  <div>
    <el-input readonly :placeholder="placeholder"
              :title="runtimeStore?.currentFile?.file_name??placeholder"
              :model-value="runtimeStore?.currentFile?.file_name"
              @click="midiFileListRef.open()"/>
    <midi-file-list ref="midiFileListRef" @change-file="onChangeFile"/>
  </div>
</template>

<script setup lang="ts">
import {useRuntimeStore} from "@/store/runtime";
import MidiFileList from "./MidiFileList.vue";
import {ref} from "vue";
import {MidiFileInfo} from "@/types";
import {getApis} from "@/utils/PyWebview";

const placeholder = "点击以选择乐谱进行演奏"
const runtimeStore = useRuntimeStore();
const midiFileListRef = ref<InstanceType<typeof MidiFileList>>();

const onChangeFile = async (file: MidiFileInfo) => {
  if (runtimeStore.isBandMode) {
    await (await getApis()).set_room_file(file.file_path)
  } else {
    runtimeStore.setCurrentFile(file)
  }
}
</script>

<style scoped lang="scss">

</style>