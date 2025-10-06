<template>
  <el-drawer v-model="visible" size="70%">
    <template #title>
      合奏房间
      <el-space>
        <el-button @click="joinRoom()">新建</el-button>
        <el-button @click="refresh">刷新</el-button>
        <el-button @click="leaveRoom()">离开当前房间</el-button>
      </el-space>
    </template>
    <el-table :data="rooms" style="width: 100%">
      <el-table-column type="index"/>
      <el-table-column prop="roomId" label="房间id" show-overflow-tooltip/>
      <el-table-column prop="memberCount" label="成员数" show-overflow-tooltip/>
      <el-table-column>
        <template #default="{row}">
          <span v-if="runtimeStore.roomId === row.roomId">已加入</span>
          <el-button v-else @click="joinRoom(row.roomId)">加入</el-button>
        </template>
      </el-table-column>
    </el-table>
    <midi-key-mapper ref="midiKeyMapperRef" @close="refresh"/>
  </el-drawer>
</template>

<script setup lang="ts">

import MidiKeyMapper from "@/components/MidiPlayer/MidiKeyMapper.vue";
import {ref} from "vue";
import {getApis} from "@/utils/PyWebview";
import {useRuntimeStore} from "@/store/runtime";
import {ElMessage} from "element-plus";

const runtimeStore = useRuntimeStore()
const visible = ref(false)
const rooms = ref([])
const open = async () => {
  await refresh()
  visible.value = true
}
const joinRoom = async (roomId?: string) => {
  runtimeStore.setRoomId(await (await getApis()).join_room(roomId))
  ElMessage.success(`${(roomId ? "" : "新建并")}加入房间成功`)
  await refresh()
}
const leaveRoom = async () => {
  await (await getApis()).leave_room()
  ElMessage.success("离开房间成功")
  runtimeStore.setRoomId(null)
  await refresh()
}
const refresh = async () => {
  const res = await (await getApis()).list_rooms();
  rooms.value = res.data;
}
defineExpose({open})
</script>

<style scoped lang="scss">

</style>