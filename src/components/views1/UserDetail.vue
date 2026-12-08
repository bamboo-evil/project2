<template>
  <div>
    <button @click="goBack">后退</button>
    <h3>用户{{ route.params.id }}的详情页面</h3>
    <!-- 这里可以进一步根据 ID 请求真实接口数据 -->
  </div>
</template>

<script setup>
import { useRoute, useRouter } from 'vue-router'

const route = useRoute() // 获取路由参数
const router = useRouter() // 控制路由跳转

const goBack = () => {
  router.back() // 返回上一页
}
</script>