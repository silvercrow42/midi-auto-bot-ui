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
          <el-button v-else @click="onJoinSubmit({roomId:row.roomId})">加入</el-button>
        </template>
      </el-table-column>
    </el-table>
    <edit-concert ref="editConcertRef" @close="refresh" @submit="onEditSubmit"/>
    <join-concert ref="joinConcertRef" @close="refresh" @submit="onJoinSubmit"/>
  </el-drawer>
</template>

<script setup lang="ts">
import {ref} from "vue";
import {getApis} from "@/utils/PyWebview";
import {useRuntimeStore} from "@/store/runtime";
import {ElMessage} from "element-plus";
import EditConcert from "@/components/Room/Concert/EditConcert.vue";
import TitleDisplay from "@/components/Room/TitleDisplay.vue";
import JoinConcert from "@/components/Room/Concert/JoinConcert.vue";

const runtimeStore = useRuntimeStore()
const editConcertRef = ref<InstanceType<typeof EditConcert>>()
const visible = ref(false)
const rooms = ref([])
const open = async () => {
  await refresh()
  visible.value = true
}
const refresh = async () => {
  rooms.value = await getApis().list_rooms();
}
const onEditSubmit = async (roomForm) => {
  runtimeStore.setRoomId(await getApis().create_room(roomForm.roomName, roomForm.secret))
  ElMessage.success('新建房间成功')
  if (runtimeStore.currentFile)// 新建房间且有乐谱时初始化乐谱
    await getApis().set_room_file(runtimeStore?.currentFile?.file_path)
}

const onJoinSubmit = async (roomForm) => {
  runtimeStore.setRoomId(await getApis().join_room(roomForm.roomId))
  ElMessage.success('加入房间成功')
}
defineExpose({open})
</script>

<style scoped lang="scss">

</style>