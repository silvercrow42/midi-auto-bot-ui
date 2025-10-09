<template>
  <div>
    <el-descriptions title="房间信息">
      <el-descriptions-item label="房间ID">
        {{ roomInfo.roomId }}
        <el-button v-if="runtimeStore.roomId" @click="leaveRoom()">离开当前房间</el-button>
      </el-descriptions-item>
      <el-descriptions-item label="当前人数">{{ clients.length }}</el-descriptions-item>
    </el-descriptions>
    <el-form-item label="正在播放">
      <el-input size="small" readonly class="operator-field" :model-value="runtimeStore?.currentFile?.file_name"
                @click="midiFileListRef.open()"/>
    </el-form-item>
    <progress-bar :current-time="runtimeStore?.currentTime" :total-time="runtimeStore?.totalDuration"
                  :is-playing="runtimeStore.isPlaying"
                  @start="startPlay" @stop="stopPlay" @pause="pausePlay" :seek-to="seekPlay"/>
    <el-table :data="clients" style="width: 100%">
      <el-table-column type="index"/>
      <el-table-column label="客户端id"
                       prop="clientId"
                       show-overflow-tooltip/>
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
          <el-button>设置为指挥</el-button>
        </template>
      </el-table-column>
    </el-table>
    <midi-file-list ref="midiFileListRef" @change-file="onSetRoomFile"/>
    <concert-room-list ref="concertRoomListRef"/>
    <el-dropdown class="float-button">
      <el-button>操作</el-button>
      <template #dropdown>
        <el-dropdown-menu>
          <el-dropdown-item @click="midiFileListRef.open()">文件列表</el-dropdown-item>
          <el-dropdown-item @click="concertRoomListRef.open()">房间列表</el-dropdown-item>
        </el-dropdown-menu>
      </template>
    </el-dropdown>
  </div>
</template>

<script setup lang="ts">

import ConcertRoomList from "@/components/Room/Concert/ConcertRoomList.vue";
import {computed, ref, watch} from "vue";
import {useRuntimeStore} from "@/store/runtime";
import {getApis} from "@/utils/PyWebview";
import MidiFileList from "@/components/MidiPlayer/MidiFileList.vue";
import ProgressBar from "@/components/Commons/ProgressBar.vue";
import {ElMessage} from "element-plus";
import {MidiFileInfo} from "@/types";
import ChannelSelector from "@/components/Commons/ChannelSelector.vue";

const midiFileListRef = ref<InstanceType<typeof MidiFileList>>();
const concertRoomListRef = ref<InstanceType<typeof ConcertRoomList>>();
const runtimeStore = useRuntimeStore();
const roomInfo = ref<any>([]);
const clients = computed(() => {
  return roomInfo.value?.clients ?? []
})
watch(() => runtimeStore.roomId, async (roomId) => {
  if (roomId) {
    roomInfo.value = await (await getApis()).get_room(runtimeStore.roomId)
  }
}, {immediate: true})
const startPlay = async () => {
  if (!runtimeStore.currentFile) {
    ElMessage.error("请先选择一个MIDI文件再尝试播放");
    return;
  }
  if (runtimeStore.roomId) {
    await (await getApis()).start_cmd(runtimeStore.currentTime)
  } else {
    await (await getApis()).start_cmd()
  }
}

const stopPlay = async () => {
  if (runtimeStore.roomId) {
    await (await getApis()).stop_cmd(true)
  } else {
    await (await getApis()).stop_cmd()
  }
}

const pausePlay = async () => {
  if (runtimeStore.roomId) {
    await (await getApis()).pause_cmd(runtimeStore.currentTime)
  } else {
    await (await getApis()).pause_cmd()
  }
}

const seekPlay = async (position: number) => {
  if (runtimeStore.roomId) {
    await (await getApis()).seek_cmd(position, true)
  } else {
    await (await getApis()).seek_cmd(position)
  }
}

const onSetRoomFile = async (file: MidiFileInfo) => {
  await (await getApis()).set_room_file(file.file_path)
}
const onChangeChannel = async (value, rows) => {
  const clientIds = rows.map(item => item.clientId)
  await (await getApis()).set_channel_cmd(value, clientIds)
  rows.forEach(item => {
    item.channel = value
  })
}
const leaveRoom = async () => {
  await (await getApis()).leave_room()
  ElMessage.success("离开房间成功")
  runtimeStore.setRoomId(null)
}
</script>

<style scoped lang="scss">

</style>