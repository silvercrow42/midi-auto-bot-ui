<template>
  <el-dialog v-model="dialogVisible" title="新建房间" @close="onClose">
    <el-form :model="roomForm" :rules="roomRules" ref="roomFormRef" label-width="80px">
      <el-form-item label="房间id" prop="roomName">
        <el-input v-model="roomForm.id" placeholder="请输入房间id"></el-input>
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="dialogVisible = false">取消</el-button>
      <el-button type="primary" @click="submit">确定</el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import {ElForm} from "element-plus";
import {ref} from "vue";

const dialogVisible = ref(false)
const roomFormRef = ref<InstanceType<typeof ElForm>>()
const roomForm = ref({
  id: "",
})
const roomRules = ref({
  id: [
    {required: true, message: "请输入需要加入的房间id", trigger: "blur"}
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
const open = () => {
  dialogVisible.value = true
}
const onClose = () => {
  roomFormRef.value.clearValidate()
  emits("close")
}
</script>

<style scoped lang="scss">

</style>