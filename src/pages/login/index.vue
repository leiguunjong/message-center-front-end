<template>
  <header>消息管理系统</header>
  <div class="container d-flex justify-content-center align-items-center vh-100">
    <div class="col-11 col-sm-8 col-lg-6 col-xl-4 col-xxl-4">
      <form class="border shadow-sm rounded p-4" @submit.prevent="login">
        <div class="mb-3">
          <label for="exampleInputEmail1" class="form-label">用户名：</label>
          <input type="text" :class="['form-control']" id="exampleInputUsername1" v-model="username">
        </div>
        <div class="mb-3">
          <label for="exampleInputPassword1" class="form-label">密码：</label>
          <input type="password" :class="['form-control']" id="exampleInputPassword1" v-model="password">
        </div>
        <div class="mb-3 form-check">
          <input type="checkbox" class="form-check-input" id="exampleCheck1">
          <label class="form-check-label" for="exampleCheck1">记住我</label>
        </div>
        <div class="d-flex flex-column align-items-center px-1">
          <button type="submit" class="btn btn-primary w-100 mb-2 text-light">登录</button>
          <router-link to="/register" class="border rounded w-100 text-decoration-none text-center">
            <button type="submit" class="btn">注册</button>
          </router-link>
        </div>
      </form>
    </div>
  </div>
</template>

<script setup lang='ts'>
import axios from 'axios';
import { ref } from 'vue';
import { useRouter } from 'vue-router';
let username = ref('');
let password = ref('');
const router = useRouter(); // 获取路由实例
function login() {
    const data = {
        username: username.value,
        password: password.value
    }
    axios.post('http://127.0.0.1:3000/auth/login', data)
        .then(res => {
            console.log('登录成功\nres:', res);
            localStorage.setItem('access_token', res.data.access_token);
            // 登录成功后跳转到消息页面
            router.push('/messages');
        })
        .catch(error => {
            console.error(error);
        });
}
</script>

<style scoped>
header {
  font-size: 2rem;
  font-weight: bold;
  text-align: center;
  margin-top: 2rem;
}
</style>