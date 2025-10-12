<template>
  <el-tooltip :content="props.content">
    <el-icon style="margin-left: 10px" size="20">
      <info-filled/>
    </el-icon>
  </el-tooltip>
</template>

<script setup lang="ts">
import {InfoFilled} from "@element-plus/icons-vue";

const props = withDefaults(defineProps<{
  content: string
}>(), {});
</script>

<style scoped lang="scss">

</style>