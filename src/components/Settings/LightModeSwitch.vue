<template>
  <el-switch class="light-mode-switch" v-model="isDark" inline-prompt
             :active-icon="Sunny"
             :inactive-icon="Moon"
             active-color="var(--el-fill-color-dark)"
             inactive-color="var(--el-color-primary)"
             @change="toggleDark"/>

</template>

<script setup lang="ts">

import {Moon, Sunny} from "@element-plus/icons-vue";
import {useDark, useToggle} from "@vueuse/core";

const isDark = useDark()
const toggleDark = () => useToggle(isDark)

</script>

<style scoped lang="scss">
.light-mode-switch {
  --el-switch-on-color: #f8f8f8;
  --el-switch-off-color: #1e1e1e;
  --el-color-white: var(--light-mode-switch-text-color);
}
</style>

