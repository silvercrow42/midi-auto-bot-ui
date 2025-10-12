<template>
  <div>
    <el-input readonly :model-value="runtimeStore?.currentWindow?.title"
              :disabled="runtimeStore.isPlaying" @click="windowsListRef.open()"/>
    <windows-list ref="windowsListRef"/>
  </div>
</template>

<script setup lang="ts">
import WindowsList from "./WindowsList.vue";
import {ref} from "vue";
import {useRuntimeStore} from "@/store/runtime";

const windowsListRef = ref<InstanceType<typeof WindowsList>>();
const runtimeStore = useRuntimeStore();
</script>

<style scoped lang="scss">

</style>