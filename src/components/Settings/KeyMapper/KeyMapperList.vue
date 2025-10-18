<template>
  <el-drawer v-model="visible" size="70%" title="按鍵方案">
    <el-table :data="configs" :show-header="false" style="width: 100%">
      <el-table-column prop="name"
                       show-overflow-tooltip/>
      <el-table-column :formatter="(row) => INSTRUMENT_TYPE_MAP.get(row.type)"
                       show-overflow-tooltip/>
      <el-table-column>
        <template #default="{row}">
          <el-button @click="onClick(row)">应用</el-button>
          <el-button @click="midiKeyMapperRef.open(row.id)">编辑</el-button>
        </template>
      </el-table-column>
    </el-table>
    <midi-key-mapper ref="midiKeyMapperRef" @close="refresh"/>
  </el-drawer>
</template>

<script setup lang="ts">
import {ref} from "vue";
import {getApis} from "@/utils/PyWebview";
import {ElMessage, ElMessageBox} from "element-plus";
import MidiKeyMapper from "@/components/Settings/KeyMapper/EditKeyMapper.vue";
import {INSTRUMENT_TYPE_MAP} from "@/components/Settings/constants";

const midiKeyMapperRef = ref<InstanceType<typeof MidiKeyMapper>>()

const visible = ref(false)

const configs = ref([])

const emits = defineEmits(["changeStrategy"]);

const open = async () => {
  await refresh()
  visible.value = true
}

const refresh = async () => {
  configs.value = await getApis().get_strategy_list()
}

const onClick = async (item: any) => {
  ElMessageBox.confirm(
      '是否应用该方案作为当前按键映射规则?',
      '提示',
      {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      }
  )
      .then(async () => {
        emits("changeStrategy", await getApis().use_strategy(item.id))
        ElMessage.success("已应用调音策略")
      })
      .catch(() => {
      })
}
defineExpose({open})
</script>


<style scoped lang="scss">

</style>