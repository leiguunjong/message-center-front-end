<template>
  <header>消息管理系统</header>
  <div>
    <div class="login-container">
      <div class="login-form">
        <h2>注册页面</h2>
        <form @submit.prevent="register">
          <div class="form-group">
            <label for="username">用户名：</label>
            <input
              id="username"
              type="text"
              v-model="username"
              placeholder="请输入用户名"
              class="form-control"
            />
          </div>
          <div class="form-group">
            <label for="password">密码：</label>
            <input
              id="password"
              type="password"
              v-model="password"
              placeholder="请输入密码"
              class="form-control"
            />
          </div>
          <button type="submit" class="btn btn-primary">注册</button>
        </form>
      </div>
    </div>
  </div>
</template>

<script setup lang="ts">
import { ref } from "vue";
import axiosInstance from "../../utils/axios";
import { useRouter } from "vue-router";
const router = useRouter();

// 定义响应式变量
const username = ref("");
const password = ref("");

// 注册方法
function register() {
  if (!username.value || !password.value) {
    alert("用户名和密码不能为空！");
    return;
  }

  axiosInstance
    .post("/auth/register", {
      username: username.value,
      password: password.value,
    })
    .then((res) => {
      console.log("注册成功：", res);
      localStorage.setItem("access_token", res.data.access_token);
      alert("注册成功！");
      router.push("/messages");
    })
    .catch((err) => {
      console.error("注册失败：", err);
      alert("注册失败，请重试！");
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
.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 100vh;
  background-color: #f5f5f5;
}

.login-form {
  width: 100%;
  max-width: 400px;
  padding: 20px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
}

.form-group {
  margin-bottom: 15px;
}

.form-control {
  width: 100%;
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 4px;
}

.btn {
  width: 100%;
  padding: 10px;
  background-color: #007bff;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
}

.btn:hover {
  background-color: #0056b3;
}
</style>