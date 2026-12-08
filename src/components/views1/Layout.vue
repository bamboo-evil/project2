<template>
  <div class="layout-container">
    <!-- 头部 -->
    <header>
      <div class="thead">
        商城后台管理系统-分支feature-login
        <button @click="handleLogout">退出</button>
      </div>
      
    </header>

    <div class="main-body">
      <!-- 左侧侧边栏 -->
      <aside>
        <ul>
          <li>用户管理</li>
          <li>权限管理</li>
          <li>商品管理</li>
          <li>订单管理</li>
          <li>系统设置</li>
        </ul>
      </aside>
      
      <!-- 右侧内容区（子路由出口） -->
      <main>
        <router-view></router-view>
      </main>
    </div>
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
const router = useRouter()
const handleLogout = () => {
  router.push('/login')
}
</script>
<style scoped>
  .thead{
    background-color: aqua;
    height: 50px;
    line-height: 50px;
    text-align: left;
    padding-left: 20px;
    font-size: 20px;
  }
   button{
    float: right;
    margin-right: 20px;
    margin-top: 10px;
    background-color: rgb(23, 134, 161);
    height: 30px;
    border: none;
    color: white;
    cursor: pointer;
   }
   .main-body{
    float: left;
    
   }
   aside{
    
    float: left;
    margin-top: 50px;
    margin-left: 20px;
   }
   aside ul{
    list-style: none;
    padding: 0;
    width: 200px;
    
   }
    aside ul li{
    padding: 10px;
    margin-bottom: 10px;
    border: 1px solid #ccc;
    cursor: pointer;
    }
    main{
      position: absolute;
      left: 700px;
      top:80px;
      
    }
</style>