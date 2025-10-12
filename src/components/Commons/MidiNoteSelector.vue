<template>
  <el-select v-model="note" filterable v-bind="attrs">
    <el-option v-for="note in noteOptions" :key="note" :value="note">{{ note }}</el-option>
  </el-select>
</template>

<script setup lang="ts">
import {BASE_NOTES, HAS_NO_TEN} from "@/constants";
import {computed, ref, useAttrs} from "vue";
import {isEmpty} from "@/utils";

const props = withDefaults(defineProps<{
  modelValue: string
}>(), {
  modelValue: ''
});
const emits = defineEmits(['update:modelValue', 'change']);

const attrs = useAttrs();
const note = computed({
  get() {
    return props.modelValue
  },
  set(value) {
    emits('update:modelValue', value)
    emits('change', value)
  }
})
const getOctaveNumbers = (note: string) => {
  if (isEmpty(note)) return []
  const end = HAS_NO_TEN.has(note) ? 9 : 10
  const result = []
  for (let i = 0; i <= end; i++) {
    result.push(i)
  }
  return result
}
const getNoteOptions = () => {
  const result = []
  for (const baseNote of BASE_NOTES) {
    let octaveNumbers = getOctaveNumbers(baseNote);
    for (const octaveNumber of octaveNumbers) {
      result.push(`${baseNote}${octaveNumber}`)
    }
  }
  return result
}

const noteOptions = getNoteOptions()
</script>

<style scoped lang="scss">

</style>