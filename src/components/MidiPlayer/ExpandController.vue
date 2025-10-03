<template>
  <el-space>
    <midi-note-selector class="base-note" size="small" :model-value="baseNote"
                        @change="(val)=>emits('update:baseNote', val)"/>
    <el-input-number class="ratio" size="small" :model-value="ratio" @change="(val)=>emits('update:ratio', val)">
      <template #decrease-icon>
        <el-icon>
          <ArrowDown/>
        </el-icon>
      </template>
      <template #increase-icon>
        <el-icon>
          <ArrowUp/>
        </el-icon>
      </template>
    </el-input-number>
  </el-space>
</template>

<script setup lang="ts">
import MidiNoteSelector from "@/components/MidiPlayer/MidiNoteSelector.vue";
import {ArrowDown, ArrowUp} from "@element-plus/icons-vue";

const props = withDefaults(defineProps<{
  baseNote: string,
  ratio: number
}>(), {
  baseNote: 'C0',
  ratio: 1
});
const emits = defineEmits(['update:baseNote', 'update:ratio']);
</script>

<style scoped lang="scss">
.base-note {
  width: 60%;
}

.ratio {
  width: 40%;
}
</style>