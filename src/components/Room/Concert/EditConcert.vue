<template>
  <el-dialog v-model="dialogVisible" title="新建房间" @close="onClose">
    <el-form :model="roomForm" :rules="roomRules" ref="roomFormRef" label-width="80px">
      <el-form-item label="名称" prop="roomName">
        <el-input v-model="roomForm.roomName" placeholder="请输入名称"></el-input>
      </el-form-item>
      <el-form-item label="是否是私密房间" prop="secret">
        <el-switch v-model="roomForm.secret"></el-switch>
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="dialogVisible = false">取消</el-button>
      <el-button type="primary" @click="submit">确定</el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import {ref} from "vue";
import {ElForm} from "element-plus";

const dialogVisible = ref(false)
const roomFormRef = ref<InstanceType<typeof ElForm>>()
const roomForm = ref({
  roomName: "",
  secret: false
})
const roomRules = ref({
  roomName: [
    {required: true, message: "请输入名称", trigger: "blur"}
  ]
})
const emits = defineEmits(["submit", "close"]);
const submit = () => {
  roomFormRef.value?.validate(async (valid) => {
    if (!valid) return
    emits("submit", roomForm.value)
    dialogVisible.value = false
  })
}
const open = (roomName?: string) => {
  roomForm.value.roomName = roomName
  dialogVisible.value = true
}
const onClose = () => {
  roomFormRef.value.resetFields()
  emits("close")
}
defineExpose({open})
</script>

<style scoped lang="scss">

</style>