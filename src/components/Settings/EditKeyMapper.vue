<template>
  <el-drawer v-model="visible" size="70%" @close="onClose">
    <template #title>
      <el-space>
        {{ name }}
        <el-button @click="refresh" :icon="Refresh" text/>
        <el-switch v-if="false" v-model="remapFlag" inline-prompt
                   :active-icon="Sunny"
                   :inactive-icon="Moon" @change="refreshRemappingMatrix"/>
      </el-space>
    </template>
    <div class="double-header-table">
      <el-form style="width: 100%;" inline>
        <el-form-item label="升降调" class="operator-field">
          <ascend-descend-controller v-model="level"/>
        </el-form-item>
        <el-form-item v-if="false" label="扩展" class="operator-expand-field">
          <expand-controller v-model:base-note="baseNote" v-model:ratio="ratio"/>
        </el-form-item>
      </el-form>
      <table class="table">
        <thead>
        <tr>
          <!-- 左上角空白单元格，对应行表头和列表头的交汇处 -->
          <th class="header-corner cell header"></th>
          <!-- 行表头单元格 -->
          <th
              v-for="(rowHeader, rowIndex) in rowHeaders"
              :key="'row-header-' + rowIndex"
              class="row-header-cell cell header"
          >
            {{ rowHeader }}
          </th>
        </tr>
        </thead>
        <tbody>
        <!-- 列表头和数据行 -->
        <tr v-for="(colHeader, colIndex) in colHeaders" :key="'col-' + colIndex">
          <!-- 列表头单元格 -->
          <td class="col-header-cell cell header">{{ colHeader }}</td>
          <!-- 数据单元格 -->
          <td v-for="(rowHeader, rowIndex) in rowHeaders" :key="'data-' + colIndex + '-' + rowIndex"
              class="data-cell cell" @click="onCellClick(colIndex, rowIndex)"
              @dblclick="onCellClick(colIndex, rowIndex,true)"
              :class="{
                disabled: colIndex === 10 && [8,9,10,11].includes(rowIndex),
                editing: editingCell.colIndex === colIndex && editingCell.rowIndex === rowIndex,
              }">
            {{ getData(colIndex, rowIndex).key }}
          </td>
        </tr>
        </tbody>
      </table>
    </div>
    <mapper-save-as ref="saveAsRef" @close="onSaveAsClose"/>
    <template #footer>
      <el-button type="primary" @click="onSaveAs">另存为</el-button>
      <el-button type="primary" @click="onSubmit">保存</el-button>
      <el-button @click="visible=false">取消</el-button>
    </template>
  </el-drawer>
</template>

<script setup lang="ts">
import {BASE_NOTES} from "@/constants";
import {computed, ref, watch} from "vue";
import {getApis} from "@/utils/PyWebview";
import {Moon, Refresh, Sunny} from "@element-plus/icons-vue";
import AscendDescendController from "@/components/Commons/AscendDescendController.vue";
import ExpandController from "@/components/Commons/ExpandController.vue";
import {ElMessage} from "element-plus";
import MapperSaveAs from "@/components/Settings/MapperSaveAs.vue";

const emits = defineEmits(['close'])
const saveAsRef = ref<InstanceType<typeof MapperSaveAs>>()
const onKeyDown = (event: KeyboardEvent) => {
  // event 参数的类型为 KeyboardEvent
  event.preventDefault()
  const cell = editingCell.value;
  if (isEditing.value) {
    mappingInfo.value[cell.colIndex][cell.rowIndex].key = event.key;
    console.log(`将${cell.rowIndex}行${cell.colIndex}列映射设置为${event.key}`)
    clearEditing();
  }
}
const rowHeaders = BASE_NOTES
const colHeaders = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
const visible = ref(false)
const id = ref()
const open = async (initId: number) => {
  id.value = initId
  await refresh()
  document.addEventListener("keydown", onKeyDown);
  visible.value = true;
}
const name = ref()
const type = ref()
const refresh = async () => {
  let res = await (await getApis()).get_strategy(id.value)
  name.value = res.name
  type.value = res.type
  fillStrategy(res.config_json)
}
const fillStrategy = (strategy: any) => {
  baseNote.value = strategy.expand_base_note
  ratio.value = strategy.expand_ratio
  level.value = strategy.transpose_octaves
  mappingInfo.value = strategy.mapping_matrix
  remappingInfo.value = strategy.remapping_matrix
}
const mappingInfo = ref([])
const remappingInfo = ref([])
const remapFlag = ref(false)
const clearEditing = () => {
  if (isEditing.value)
    editingCell.value = {colIndex: -1, rowIndex: -1};
}
watch(remapFlag, clearEditing)
const currentMappingInfo = computed(() => {
  return remapFlag.value && remappingInfo.value ? remappingInfo.value : mappingInfo.value
})

// 获取数据单元格的值
const getData = (colIndex: number, rowIndex: number) => {
  if (currentMappingInfo.value?.[colIndex]?.[rowIndex]) {
    return currentMappingInfo.value[colIndex][rowIndex]
  }
  return ''
}
const level = ref(0);
const baseNote = ref();
const ratio = ref();
const buildMapperJson = () => {
  return {
    'mapping_matrix': mappingInfo.value,
    'transpose_octaves': level.value,
    'expand_base_octave': baseNote.value,
    'expand_ratio': ratio.value,
  }
}
const onSubmit = async () => {
  const params = buildMapperJson()
  await (await getApis()).save_strategy(name.value, type.value, JSON.stringify(params), id.value);
  ElMessage.success("保存成功")
  await refresh()
  visible.value = false
}
const refreshRemappingMatrix = async () => {
  let strategy = await (await getApis()).apply_strategy(JSON.stringify(buildMapperJson()));
  fillStrategy(strategy)
  ElMessage.success("已刷新调音策略")
}
const onClose = () => {
  document.removeEventListener("keydown", onKeyDown);
  emits('close')
}
const editingCell = ref({colIndex: -1, rowIndex: -1});
const isEditing = computed(() => {
  return editingCell.value.colIndex !== -1 && editingCell.value.rowIndex !== -1;
});
const onCellClick = (colIndex: number, rowIndex: number, cancel?: boolean) => {
  if (remapFlag.value) {
    ElMessage.error("重映射后的按键不支持直接进行配置！")
    return;
  }
  if (cancel) {
    mappingInfo.value[colIndex][rowIndex].key = null;
    clearEditing();
  } else {
    if (isEditing.value) {
      clearEditing()
    } else {
      editingCell.value = {colIndex, rowIndex};
    }
  }
};
const onSaveAs = () => {
  const params = buildMapperJson()
  saveAsRef.value.open(params)
}
const onSaveAsClose = () => {
  visible.value = false
}
defineExpose({open})
</script>

<style scoped lang="scss">
.double-header-table {
  overflow: auto;
  border-radius: 4px;
}

.table {
  width: 100%;
  border-collapse: collapse;
  table-layout: fixed;
}


.double-header-table {
  --key-config-cell-min-width: #e3f2fd;

  .table {
    background-color: var(--key-config-bg-color);
  }

  .table th,
  .table td {
    border: 1px solid #e0e0e0;
    padding: 8px 12px;
    text-align: center;
    white-space: nowrap; /* 防止文字换行 */
  }

  .header {
    font-weight: bold;
  }

  .cell {
    min-width: 100px;
  }

  /* 行表头单元格样式 */
  .row-header-cell {
    background-color: var(--key-config-row-header-bg-color);
  }

  /* 列表头单元格样式 */
  .col-header-cell {
    background-color: var(--key-config-col-header-bg-color);
  }

  /* 数据单元格样式 */
  .data-cell {
    min-width: 100px;
  }

  .disabled {
    cursor: not-allowed;
    background-color: rgba(255, 255, 255, 0.16);
  }

  .editing {
    background-color: var(--key-config-editing-bg-color);
  }

  .table tbody td:not(.header):not(.disabled):hover {
    background-color: var(--key-config-hover-bg-color);
  }
}

.operator-field {
  width: 30%;
}

.operator-expand-field {
  width: calc(70% - 100px);
}
</style>