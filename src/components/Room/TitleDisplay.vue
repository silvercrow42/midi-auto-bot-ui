<template>
  <span v-if="name">
    {{ name }}(<span :title="id">{{ id.substring(0, 8) }}...</span>)
  </span>
  <span v-else :title="id">{{ id.substring(0, 8) }}...</span>
</template>

<script setup lang="ts">
defineProps<{
  name?: string
  id?: string
}>()
</script>

<style scoped lang="scss">

</style>