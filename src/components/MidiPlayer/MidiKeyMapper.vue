<template>
  <el-drawer v-model="visible" size="70%">
    <template #title>
      <el-switch v-model="remapFlag" inline-prompt
                 :active-icon="Sunny"
                 :inactive-icon="Moon"/>
      <el-button @click="refresh" :icon="Refresh" text/>
    </template>
    <div class="double-header-table">
      <el-form-item label="升降调">
        <ascend-descend-controller class="operator-field" v-model="level"/>
      </el-form-item>
      <el-form-item label="扩展">
        <expand-controller class="operator-field" v-model:base-note="baseNote" v-model:ratio="ratio"/>
      </el-form-item>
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
          <td
              v-for="(rowHeader, rowIndex) in rowHeaders"
              :key="'data-' + colIndex + '-' + rowIndex"
              class="data-cell cell"
              :class="colIndex === 10 && [8,9,10,11].includes(rowIndex)?'disabled':''"
          >
            {{ getData(colIndex, rowIndex).key }}
          </td>
        </tr>
        </tbody>
      </table>
    </div>
    <template #footer>
      <el-button type="primary" @click="onSubmit">保存</el-button>
      <el-button @click="onClose">取消</el-button>
    </template>
  </el-drawer>
</template>

<script setup lang="ts">
import {BASE_NOTES} from "@/constants";
import {computed, ref} from "vue";
import {getApis} from "@/utils/PyWebview";
import {Moon, Refresh, Sunny} from "@element-plus/icons-vue";
import AscendDescendController from "@/components/MidiPlayer/AscendDescendController.vue";
import ExpandController from "@/components/MidiPlayer/ExpandController.vue";
import {ElMessage} from "element-plus";

const rowHeaders = BASE_NOTES
const colHeaders = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
const visible = ref(false)
const open = async () => {
  await refresh()
  visible.value = true;
}
const refresh = async () => {
  mappingInfo.value = await (await getApis()).get_mapping_matrix();
  remappingInfo.value = await (await getApis()).get_remapping_matrix();
}
const mappingInfo = ref([])
const remappingInfo = ref([])
const remapFlag = ref(false)
const currentMappingInfo = computed(() => {
  return remapFlag.value ? remappingInfo.value : mappingInfo.value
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
const onSubmit = async () => {
  await (await getApis()).apply_strategies(mappingInfo.value, level.value, baseNote.value, ratio.value);
  ElMessage.success("已应用调音策略")
  await refresh()
  remapFlag.value = true
}
const onClose = () => {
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

  .table tbody td:not(.header):hover {
    background-color: var(--key-config-hover-bg-color);
  }
}
</style>