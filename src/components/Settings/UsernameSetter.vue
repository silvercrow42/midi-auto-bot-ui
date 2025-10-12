<template>
  <el-space>
    <el-input :model-value="username" @update:model-value="onChange" placeholder="请设置用户名"/>
    <form-tips content="修改将在重启应用后生效"/>
  </el-space>
</template>

<script setup lang="ts">

import {onMounted, ref} from "vue";
import {getApis} from "@/utils/PyWebview";
import FormTips from "@/components/Commons/FormTips.vue";

const username = ref("")

onMounted(async () => {
  username.value = await (await getApis()).get_username()
})

const onChange = async (val) => {
  if (val) {
    username.value = await (await getApis()).change_username(val)
  }
}
</script>

<style scoped lang="scss">

</style>