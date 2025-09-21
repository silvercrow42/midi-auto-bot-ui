<template>
  <el-dialog title="设置演奏映射键" v-model="visible">
    <el-tag v-for="selectionNote in selectionNotes.filter(selectionNote => selectionNote.note&&selectionNote.octave)"
            closable @close="onDeleteNote(selectionNote)">
      {{ selectionNote.note + selectionNote.octave }}
    </el-tag>
    <div v-for="selectionNote in selectionNotes">
      <el-space>
        <el-select style="width: 90px" v-model="selectionNote.note">
          <el-option v-for="note in notes" :key="note" :value="note">{{ note }}</el-option>
        </el-select>
        <el-select style="width: 90px" v-model="selectionNote.octave">
          <el-option v-for="octave in getOctaveNumbers(selectionNote.note)" :key="octave" :value="octave">
            {{ octave }}
          </el-option>
        </el-select>
        <el-button :icon="Minus" @click="onDeleteNote(selectionNote)"/>
      </el-space>
    </div>
    <el-button :icon="Plus" @click="selectionNotes.push({note: '', octave: ''})"/>
    <template #footer>
      <el-button @click="onCancel">取消</el-button>
      <el-button type="primary" @click="onConfirm">确认</el-button>
    </template>
  </el-dialog>
</template>

<script setup lang="ts">

import {ref} from "vue";
import {Plus, Minus} from "@element-plus/icons-vue";

const emits = defineEmits(['confirm']);
const open = (initialNotes) => {
  if (initialNotes?.length > 0) {
    selectionNotes.value = initialNotes
  }
  visible.value = true
}
const visible = ref(false)
const notes = ['C', 'C#', 'D', 'D#', 'E', 'F', 'F#', 'G', 'G#', 'A', 'A#', 'B']
const hasNoTen = new Set(['G#', 'A', 'A#', 'B'])
const getOctaveNumbers = (note) => {
  const end = hasNoTen.has(note) ? 9 : 10
  const result = []
  for (let i = 0; i <= end; i++) {
    result.push(i)
  }
  return result
}
const selectionNotes = ref([])
const onDeleteNote = (selectionNote) => {
  selectionNotes.splice(selectionNotes.indexOf(selectionNote), 1)
}
const onConfirm = () => {
  console.log(selectionNotes.value)
  emits('confirm', selectionNotes.value)
  onCancel()
}
const onCancel = () => {
  selectionNotes.value = []
  visible.value = false
}
defineExpose({open})
</script>

<style scoped lang="scss">

</style>