<template>
  <ascend-descend-controller class="operator-field" :model-value="runtimeStore.transposeOctaves"
                             @change="onChange"/>
</template>

<script setup lang="ts">

import AscendDescendController from "@/components/Commons/AscendDescendController.vue";
import {useRuntimeStore} from "@/store/runtime";
import {getApis} from "@/utils/PyWebview";

const runtimeStore = useRuntimeStore();
const onChange = async (value: number) => {
  await (await getApis()).change_transpose_octaves(value)
}
</script>

<style scoped lang="scss">

</style>