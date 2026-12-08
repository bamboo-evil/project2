import { createRouter, createWebHashHistory } from 'vue-router'
import login from './components/views1/login.vue'
import Layout from './components/views1/Layout.vue'
import UserList from './components/views1/UserList.vue'
import UserDetail from './components/views1/UserDetail.vue'

const routes = [
  {
    path: '/login',
    component: login
  },
  {
    path: '/home',
    component: Layout,
    redirect: '/home/users', // 默认重定向到用户管理
    children: [
      {
        path: 'users',
        component: UserList
      },
      {
        path: 'users/:id', // 动态路由，接收用户ID
        component: UserDetail
      }
    ]
  },
  {
    path: '/',
    redirect: '/login'
  }
]

const router = createRouter({
  history: createWebHashHistory(), // 使用 hash 模式
  routes
})

export default router