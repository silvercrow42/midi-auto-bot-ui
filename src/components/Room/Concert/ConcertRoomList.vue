<template>
  <el-drawer v-model="visible" size="70%">
    <template #title>
      <el-space>
        合奏房间
        <el-button @click="editConcertRef.open()">新建</el-button>
        <el-button @click="refresh">刷新</el-button>
      </el-space>
    </template>
    <el-table :data="rooms" style="width: 100%">
      <el-table-column type="index"/>
      <el-table-column label="房间名">
        <template #default="{row}">
          <title-display :id="row.roomId" :name="row.name"/>
        </template>
      </el-table-column>
      <el-table-column prop="memberCount" label="成员数" show-overflow-tooltip/>
      <el-table-column>
        <template #default="{row}">
          <span v-if="runtimeStore.roomId === row.roomId">已加入</span>
          <el-button v-else @click="joinRoom(row.roomId)">加入</el-button>
        </template>
      </el-table-column>
    </el-table>
    <edit-concert ref="editConcertRef" @close="refresh" @submit="onSubmit"/>
  </el-drawer>
</template>

<script setup lang="ts">
import {ref} from "vue";
import {getApis} from "@/utils/PyWebview";
import {useRuntimeStore} from "@/store/runtime";
import {ElMessage} from "element-plus";
import EditConcert from "@/components/Room/Concert/EditConcert.vue";
import TitleDisplay from "@/components/Room/TitleDisplay.vue";

const runtimeStore = useRuntimeStore()
const editConcertRef = ref<InstanceType<typeof EditConcert>>()
const visible = ref(false)
const rooms = ref([])
const open = async () => {
  await refresh()
  visible.value = true
}
const joinRoom = async (roomId?: string, roomName?: string) => {
  runtimeStore.setRoomId(await (await getApis()).join_room(roomId, roomName))
  ElMessage.success(`${(roomId ? "" : "新建并")}加入房间成功`)
  if (!roomId && runtimeStore.currentFile)// 新建房间且有乐谱时初始化乐谱
    await (await getApis()).set_room_file(runtimeStore?.currentFile?.file_path)
  await refresh()
}
const refresh = async () => {
  const res = await (await getApis()).list_rooms();
  rooms.value = res.data;
}
const onSubmit = async (roomForm) => {
  await joinRoom(null, roomForm.roomName)
}
defineExpose({open})
</script>

<style scoped lang="scss">

</style>