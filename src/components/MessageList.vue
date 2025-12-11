<template>
    <div class="table-wrapper">
        <table>
            <thead>
            <tr>
                <th v-for="h in headers" :key="h">{{ h }}</th>
                <th>操作</th>
            </tr>
            </thead>
            <tbody>
            <tr v-for="item in messages" :key="item.id">
                <!-- <td v-for="(h, index) in headers" :key="index">
                {{ item[h.toLowerCase()] ?? '' }}
                </td> -->
                <td v-for="e in item">
                    {{ e }}
                </td>
                <td class="col-action">
                <button class="btn-delete" @click="notify(item)">删除</button>
                </td>
            </tr>
            <tr v-if="messages.length === 0">
                <td :colspan="headers.length + 1">暂无数据</td>
            </tr>
            </tbody>
        </table>
    </div>
</template>

<script setup lang="ts">
import { onMounted, ref } from 'vue';
import axios from 'axios';
let td = ref([]);

type Message = {
  id: number | string;
  title?: string;
  content?: string;
  date?: string;
  [key: string]: any;
};

const props = defineProps<{
  messages: Message[];
  headers?: string[];
}>();

const headers = props.headers ?? ['ID', 'Title', 'Content', 'Date'];

const config = {
    headers: { Authorization: `Bearer ${localStorage.getItem('access_token')}` }
}

function deleteMessage(item: Message) {
    console.log('delete', item);
    axios.delete(`http://127.0.0.1:3000/message/${item.id}`, config)
        .then(() => {
            td.value = td.value.filter((e: Message) => e.id !== item.id);
        })
        .catch(error => {
            console.error(error);
        });
}

function notify(item: any) {
    const res = confirm('删除后无法恢复，是否继续？');
    if (res) {
        deleteMessage(item);
    }
}

onMounted(() => {

});
</script>

<style scoped>
.table-wrapper {
    display: flex;
    justify-content: center;
    width: 100%;
    padding: 20px;
}

table {
    background-color: aliceblue;
    border-collapse: collapse;
    border: 2px solid rgb(140 140 140);
    letter-spacing: 1px;
    margin-top: 20px;
    table-layout: fixed;
}

th, td {
    border: 1px solid rgb(140 140 140);
    padding: 12px;
    text-align: center;
    word-break: break-word;
}

th {
    background-color: #e0f0ff;
    font-weight: bold;
}

/* 第一列：ID，宽度50px */
th:nth-child(1),
td:nth-child(1) {
    width: 100px;
}

/* 第二列：Title，宽度最小50px最多100px */
th:nth-child(2),
td:nth-child(2) {
    max-width: 100px;
    min-width: 50px;
}

/* 第三列：Content，宽度最小50px最多200px */
th:nth-child(3),
td:nth-child(3) {
    max-width: 200px;
    min-width: 50px;
}

/* 第四列：Date，宽度50px */
th:nth-child(4),
td:nth-child(4) {
    width: 120px;
}

/* 删除按钮列 */
th:nth-child(5),
td:nth-child(5) {
    width: 80px;
}

.btn-delete {
    background-color: #dc3545;
    color: white;
    border: none;
    padding: 6px 12px;
    border-radius: 4px;
    cursor: pointer;
    font-size: 12px;
    transition: background-color 0.3s;
}

.btn-delete:hover {
    background-color: #c82333;
}

.btn-delete:active {
    background-color: #bd2130;
}
</style>