<template>
  <el-form label-width="120px">
    <el-form-item label="黑夜模式">
      <light-mode-switch style="display: flex;justify-content: right"/>
    </el-form-item>
    <el-form-item label="被附加的窗口">
      <windows-selector/>
    </el-form-item>
    <el-form-item label="用户名">
      <username-setter/>
    </el-form-item>
    <el-form-item label="按键映射">
      <key-mapper-selector/>
    </el-form-item>
  </el-form>
</template>

<script setup lang="ts">

import WindowsSelector from "@/components/Settings/WindowsSelector/index.vue";
import LightModeSwitch from "@/components/Settings/LightModeSwitch.vue";
import UsernameSetter from "@/components/Settings/UsernameSetter.vue";
import KeyMapperSelector from "@/components/Settings/KeyMapperSelector.vue";

</script>

<style scoped lang="scss">

</style>