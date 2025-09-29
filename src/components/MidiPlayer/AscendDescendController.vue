<template>
  <el-input-number size="small" :model-value="level" @change="setLevel">
    <template #decrease-icon>
      <el-icon>
        <ArrowDown/>
      </el-icon>
    </template>
    <template #increase-icon>
      <el-icon>
        <ArrowUp/>
      </el-icon>
    </template>
  </el-input-number>
</template>

<script setup lang="ts">
import {ref} from "vue";
import {ArrowDown, ArrowUp} from "@element-plus/icons-vue";
import {getApis} from "@/utils/PyWebview";

const level = ref(0);

const setLevel = async (val: number) => {
  await (await getApis()).set_transpose(val);
  level.value = val;
}
</script>

<style scoped lang="scss">

</style>