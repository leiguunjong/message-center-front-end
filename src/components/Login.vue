<template>
    <div>
        <input placeholder="用户名" v-model="username">
        <input placeholder="密码" v-model="password">
        <input type="button" value="登录" @click="login">
    </div>
</template>

<script setup lang="ts">
import axios from 'axios';
import { ref } from 'vue';
let username = ref('');
let password = ref('');
function login() {
    const data = {
        username: username.value,
        password: password.value
    }
    axios.post('http://127.0.0.1:3000/auth/login', data)
        .then(res => {
            console.log(res,'res');
            localStorage.setItem('access_token', res.data.access_token);
        })
        .catch(error => {
            console.error(error);
        });
}
</script>

<style scoped></style>