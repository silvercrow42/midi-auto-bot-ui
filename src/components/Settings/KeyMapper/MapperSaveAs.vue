<template>
  <el-dialog v-model="visible" @close="onClose" title="按键方案另存为" append-to-body>
    <el-form :model="formModel" :rules="rules" ref="formRef" label-width="80px">
      <el-form-item label="方案名" prop="name">
        <el-input v-model="formModel.name" placeholder="请输入按键方案名称"/>
      </el-form-item>
      <el-form-item label="类型" prop="type">
        <el-select v-model="formModel.type" placeholder="请选择一个适用的乐器类型（即作推荐使用）">
          <el-option v-for="instrumentType in instrumentTypeOptions"
                     :key="instrumentType.value"
                     :label="instrumentType.label"
                     :value="instrumentType.value"/>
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
import {ElForm, ElMessage} from "element-plus";
import {INSTRUMENT_TYPE_MAP} from "@/components/Settings/constants";

const instrumentTypeOptions = Array.from(INSTRUMENT_TYPE_MAP.entries()).map(item => ({
  label: item[1],
  value: item[0]
}))
const emits = defineEmits(["close"])
const visible = ref(false)
const formRef = ref<InstanceType<typeof ElForm>>()
const formModel = reactive({
  name: '',
  type: ''
})
const rules = {
  name: [
    {required: true, message: '请输入按键方案名称', trigger: 'blur'},
    {min: 2, max: 20, message: '长度在 2 到 20 个字符', trigger: 'blur'}
  ],
  type: [
    {required: true, message: '请选择一个乐器类型', trigger: 'change'}
  ]
}
const mapperJson = ref()
const open = (submitJson) => {
  visible.value = true
  mapperJson.value = submitJson
}
const onSubmit = async () => {
  formRef.value.validate(async (valid) => {
    if (!valid) return
    let mapper = mapperJson.value ? JSON.stringify(mapperJson.value) : null
    await getApis().save_strategy(formModel.name, formModel.type, mapper);
    ElMessage.success("保存成功")
    visible.value = false
  })
}
const onClose = () => {
  visible.value = false
  emits('close')
}
defineExpose({open})
</script>

<style scoped lang="scss">

</style>