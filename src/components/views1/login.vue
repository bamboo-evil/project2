<template>
  <div class="login-box">
    <h2>后台管理系统</h2>
    <div class="login-label">
      <label>登录名称：</label>
      <input type="text" v-model="username" placeholder="请输入登录名称" />
    </div>
    <div class="login-input">
      <label>登录密码：</label>
      <input type="password" v-model="password" placeholder="请输入登录密码" />
    </div>
    <button @click="handleLogin">登录</button>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const username = ref('')
const password = ref('')
const router = useRouter()

const handleLogin = () => {
  if (username.value === 'admin' && password.value === '123456') {
    // 登录成功，跳转到后台首页
    router.push('/home/users')
  } else {
    alert('账号或密码错误 (admin/123456)')
  }
}
</script>

<style scoped>
  .login-box{
    width: 500px;
    height: 450px;
    background-color: aliceblue;
    margin: 0 auto;
    border: 1px solid #ccc;
  }
  h2{
    text-align: center;
    padding-top: 120px;
  }
  .login-box .login-label{
    margin-top: 30px;
  }
  .login-box .login-input{
    padding: 5px;
    margin: 10px;
  }
  input{
    padding: 5px;
  }
  button{
    background-color: aqua;
    padding: 10px;
    width: 16%;
  }
</style>