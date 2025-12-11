<template>
    <div>
        <Register></Register>
        <Login></Login>
        <AddMessage/>
        <message-list></message-list>
    </div>
</template>

<script setup>
import Login from "./components/Login.vue";
import AddMessage from "./components/AddMessage.vue";
import MessageList from './components/MessageList.vue';
import Register from "./components/Register.vue";
</script>

<style scoped></style>