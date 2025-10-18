<template>
  <div>
    <el-input readonly :model-value="strategyName" @click="keyMapperListRef.open()" placeholder="请选择按键映射方案"/>
    <key-mapper-list ref="keyMapperListRef" @change-strategy="onChangeStrategy"/>
  </div>
</template>

<script setup lang="ts">

import KeyMapperList from "@/components/Settings/KeyMapper/KeyMapperList.vue";
import {onMounted, ref} from "vue";
import {getApis} from "@/utils/PyWebview";

const keyMapperListRef = ref<InstanceType<typeof KeyMapperList>>()
const strategyName = ref('')
onMounted(async () => {
  strategyName.value = await getApis().get_strategy_name()
})
const onChangeStrategy = async (newStrategyName: string) => {
  strategyName.value = newStrategyName
}
</script>

<style scoped lang="scss">

</style>