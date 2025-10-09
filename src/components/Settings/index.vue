<template>
  <el-form>
    <el-form-item label="被附加的窗口">
      <windows-selector/>
    </el-form-item>
    <el-form-item label="黑夜模式">
      <light-mode-switch style="display: flex;justify-content: right"/>
    </el-form-item>
  </el-form>
</template>

<script setup lang="ts">

import WindowsSelector from "@/components/Commons/WindowsSelector/index.vue";
import LightModeSwitch from "@/components/MidiPlayer/LightModeSwitch.vue";
</script>

<style scoped lang="scss">

</style>