<template>
  <div>
    <h3>用户管理</h3>
    <table border="1" cellspacing="0" cellpadding="10">
      <thead>
        <tr>
          <th>编号</th>
          <th>姓名</th>
          <th>等级</th>
          <th>操作</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="user in userList" :key="user.id">
          <td>{{ user.id }}</td>
          <td>{{ user.name }}</td>
          <td>{{ user.level }}</td>
          <td>
            <!-- 跳转到详情页并传递 ID -->
            <router-link :to="`/home/users/${user.id}`">详情</router-link>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const userList = ref([
  { id: 1, name: '小明', level: '一级客户' },
  { id: 2, name: '小红', level: '二级客户' },
  { id: 3, name: '小兰', level: '三级客户' },
  { id: 4, name: '小芳', level: '四级客户' }
])
</script>