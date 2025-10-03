<template>
  <el-dialog title="加入房间" v-model="visible">
    <el-form ref="formRef" :model="form" label-width="80px">
      <el-form-item label="房间ID">
        <el-input v-model="form.id" placeholder="请输入房间ID"></el-input>
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button @click="visible = false">取消</el-button>
      <el-button type="primary" @click="joinRoom">加入</el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import {reactive, ref} from "vue";
import {ElMessage} from "element-plus";
import {getApis} from "@/utils/PyWebview";

const visible = ref(false)
const form = reactive({
  id: ''
})
const open = async () => {
  visible.value = true
}
const joinRoom = async () => {
  await (await getApis()).join_room(form.id)
  ElMessage.success("加入房间成功")
}
defineExpose({open})
</script>

<style scoped lang="scss">

</style>