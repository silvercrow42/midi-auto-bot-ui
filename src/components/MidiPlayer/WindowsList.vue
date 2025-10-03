<template>
  <el-drawer v-model="visible" size="30%">
    <template #title>
      进程列表
      <el-button style="width: 30px" @click="getAllWindows" :icon="Refresh" text/>
    </template>
    <el-table :data="windowsList" :show-header="false" style="width: 100%"
              @row-click="onClick" :row-style="{cursor: 'pointer'}">
      <el-table-column prop="hwnd"
                       show-overflow-tooltip/>
      <el-table-column prop="title"
                       show-overflow-tooltip/>
    </el-table>
  </el-drawer>
</template>

<script setup lang="ts">
import {Refresh} from "@element-plus/icons-vue";
import {onMounted, ref, watch} from "vue";
import {WindowInfo} from "@/types";
import {getApis} from "@/utils/PyWebview";
import {useRuntimeStore} from "@/store/runtime";
import {ElMessage} from "element-plus";

const runtimeStore = useRuntimeStore();

const visible = ref(false);

onMounted(async () => {
  await getAllWindows();
  let hwnd = await (await getApis()).get_target_window()
  runtimeStore.setCurrentWindow(windowsList.value.find(item => item.hwnd === hwnd))
})

const open = () => {
  visible.value = true;
  getAllWindows();
}

const windowsList = ref<WindowInfo[]>([]);
const getAllWindows = async () => {
  windowsList.value = await (await getApis()).get_all_windows();
}

const onClick = async (item: WindowInfo) => {
  runtimeStore.setCurrentWindow(item)
}

// 利用缓存特性防止重复切换
watch(() => runtimeStore.currentWindow, async (window) => {
  const response = await (await getApis()).set_target_window(window.hwnd);
  if (response) {
    ElMessage.success("已选择窗口")
  }
})
defineExpose({open})
</script>

<style scoped lang="scss">

</style>