<template>
  <el-input-number size="small" :model-value="modelValue" @change="(val)=>emits('update:modelValue', val)">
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
import {ArrowDown, ArrowUp} from "@element-plus/icons-vue";

const props = withDefaults(defineProps<{
      modelValue: number
    }>(), {
      modelValue: 0
    }
);

const emits = defineEmits(['update:modelValue']);
</script>

<style scoped lang="scss">

</style>