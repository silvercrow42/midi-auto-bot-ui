<template>
  <el-select style="width: 60%" v-model="note">
    <el-option v-for="baseNote in BASE_NOTES" :key="baseNote" :value="baseNote">{{ baseNote }}</el-option>
  </el-select>
  <el-select style="width: 40%" v-model="octave">
    <el-option v-for="octave in getOctaveNumbers(note)" :key="octave" :value="octave">
      {{ octave }}
    </el-option>
  </el-select>
</template>

<script setup lang="ts">
import {BASE_NOTES, HAS_NO_TEN} from "@/constants";
import {ref} from "vue";
import {isEmpty} from "@/utils";

const note = ref()
const octave = ref()

const getOctaveNumbers = (note: string) => {
  if (isEmpty(note)) return []
  const end = HAS_NO_TEN.has(note) ? 9 : 10
  const result = []
  for (let i = 0; i <= end; i++) {
    result.push(i)
  }
  return result
}
</script>

<style scoped lang="scss">

</style>