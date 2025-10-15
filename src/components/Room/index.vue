<template>
  <div>
    <el-descriptions title="房间信息" :column="2">
      <el-descriptions-item label="房间ID">
        <span v-if="runtimeStore.roomId">
          <title-display :id="roomInfo.roomId" :name="roomInfo.name"/>
          <el-button style="margin-left: 20px" @click="leaveRoom()">离开当前房间</el-button>
        </span>
        <el-button v-else @click="concertRoomListRef.open()">新建或加入房间</el-button>
      </el-descriptions-item>
      <el-descriptions-item label="当前人数">{{ clients.length }}</el-descriptions-item>
      <el-descriptions-item label="正在演奏">
        <file-selector style="width: 300px;display:inline-block;"/>
      </el-descriptions-item>
      <el-descriptions-item label="升降调">
        <transpose-octaves-controller class="operator-field"/>
      </el-descriptions-item>
    </el-descriptions>
    <progress-bar :current-time="runtimeStore?.currentTime" :total-time="runtimeStore?.totalDuration"
                  :is-playing="runtimeStore.isPlaying"
                  @start="startPlay" @stop="stopPlay" @pause="pausePlay" :seek-to="seekPlay"/>
    <el-table :data="clients" style="width: 100%">
      <el-table-column type="index"/>
      <el-table-column>
        <template #default="{row}">
          <el-tag v-if="roomInfo.conductor===row.clientId" type="primary">指挥</el-tag>
        </template>
      </el-table-column>
      <el-table-column label="玩家">
        <template #default="{row}">
          <title-display :id="row.clientId" :name="row.name"/>
        </template>
      </el-table-column>
      <el-table-column label="绑定音轨"
                       prop="channel"
                       show-overflow-tooltip>
        <template #default="{row}">
          <channel-selector ref="channelSelectorRef" :model-value="row.channel"
                            @change="(value)=>onChangeChannel(value,[row])"/>
        </template>
      </el-table-column>
      <el-table-column label="操作">
        <template #default="{row}">
          <el-button v-if="row.clientId!==roomInfo.conductor">设置为指挥</el-button>
        </template>
      </el-table-column>
    </el-table>
    <concert-room-list ref="concertRoomListRef"/>
  </div>
</template>

<script setup lang="ts">
import ConcertRoomList from "@/components/Room/Concert/ConcertRoomList.vue";
import {computed, onMounted, onUnmounted, ref, watch} from "vue";
import {useRuntimeStore} from "@/store/runtime";
import {getApis} from "@/utils/PyWebview";
import ProgressBar from "@/components/Commons/ProgressBar.vue";
import {ElMessage} from "element-plus";
import ChannelSelector from "@/components/Commons/ChannelSelector.vue";
import FileSelector from "@/components/Commons/FileSelector/index.vue";
import {emitter} from "@/utils/EventBus";
import {PyWebviewEventType} from "@/events";
import TitleDisplay from "@/components/Room/TitleDisplay.vue";
import TransposeOctavesController from "@/components/Commons/TransposeOctavesController.vue";

const concertRoomListRef = ref<InstanceType<typeof ConcertRoomList>>();
const runtimeStore = useRuntimeStore();
const roomInfo = ref<any>({});
const clients = computed(() => {
  return roomInfo.value?.clients ?? []
})
onMounted(() => {
  emitter.on(PyWebviewEventType.REFRESH_ROOM_INFO, (newRoomInfo) => {
    return roomInfo.value = newRoomInfo;
  })
})
onUnmounted(() => {
  emitter.off(PyWebviewEventType.REFRESH_ROOM_INFO)
})
watch(() => runtimeStore.roomId, async (roomId) => {
  if (roomId) {
    roomInfo.value = await getApis().get_room(runtimeStore.roomId)
    if (roomInfo.value.fileHash)
      await getApis().refresh_remote_file(roomInfo.value.fileHash)
  }
}, {immediate: true})
const startPlay = async () => {
  if (!runtimeStore.currentFile) {
    ElMessage.error("请先选择一个MIDI文件再尝试演奏");
    return;
  }
  if (runtimeStore.roomId) {
    await getApis().start_cmd(runtimeStore.currentTime)
  } else {
    await getApis().start_cmd()
  }
}

const stopPlay = async () => {
  if (runtimeStore.roomId) {
    await getApis().stop_cmd(true)
  } else {
    await getApis().stop_cmd()
  }
}

const pausePlay = async () => {
  if (runtimeStore.roomId) {
    await getApis().pause_cmd(runtimeStore.currentTime)
  } else {
    await getApis().pause_cmd()
  }
}

const seekPlay = async (position: number) => {
  if (runtimeStore.roomId) {
    await getApis().seek_cmd(position, true)
  } else {
    await getApis().seek_cmd(position)
  }
}
const onChangeChannel = async (value, rows) => {
  const clientIds = rows.map(item => item.clientId)
  await getApis().set_channel_cmd(value, clientIds)
  rows.forEach(item => {
    item.channel = value
  })
}
const leaveRoom = async () => {
  await getApis().leave_room()
  ElMessage.success("离开房间成功")
  runtimeStore.setRoomId(null)
  roomInfo.value = {}
}
</script>

<style scoped lang="scss">

</style>