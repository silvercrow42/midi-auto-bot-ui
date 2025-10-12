<template>
  <el-dialog v-model="visible" @close="onClose">
    <el-form :model="formModel" ref="formRef" label-width="80px">
      <el-form-item label="方案名" prop="name">
        <el-input v-model="formModel.name"/>
      </el-form-item>
      <el-form-item label="类型" prop="type">
        <el-select v-model="formModel.type">
          <el-option label="小提琴" value="violin"/>
          <el-option label="里拉琴" value="lyre"/>
        </el-select>
      </el-form-item>
    </el-form>
    <template #footer>
      <el-button type="primary" @click="onSubmit">保存</el-button>
      <el-button @click="visible=false">取消</el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">
import {reactive, ref} from "vue";
import {getApis} from "@/utils/PyWebview";
import {ElMessage} from "element-plus";

const emits = defineEmits(["close"])
const visible = ref(false)
const formRef = ref()
const formModel = reactive({
  name: '',
  type: ''
})
const mapperJson = ref()
const open = (submitJson) => {
  visible.value = true
  mapperJson.value = submitJson
}
const onSubmit = async () => {
  let mapper = mapperJson.value ? JSON.stringify(mapperJson.value) : null
  await (await getApis()).save_strategy(formModel.name, formModel.type, mapper);
  ElMessage.success("保存成功")
  visible.value = false
}
const onClose = () => {
  visible.value = false
  emits('close')
}
defineExpose({open})
</script>

<style scoped lang="scss">

</style>