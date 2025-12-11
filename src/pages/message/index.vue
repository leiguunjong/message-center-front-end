<template>
  <header>消息管理系统</header>
  <MessageList :messages="messages" class="messages" />
  <!-- <nav aria-label="Page navigation example">
  <ul class="pagination">
    <li
    class="page-item"
    @click="fetchPageData(currentPage - 1)"
    :class="{ disabled: currentPage === 1 }"
    ><a class="page-link">Previous</a></li>
    <li
        class="page-item"
        v-for="page in totalPages"
        :key="page"
        :class="{ active: page === currentPage }"
        @click="fetchPageData(page)"
        >
        <a class="page-link">{{ page }}</a>
    </li>
    <li class="page-item"
        @click="fetchPageData(currentPage + 1)"
        :class="{ disabled: currentPage === totalPages }"
    ><a class="page-link">Next</a></li>
  </ul>
</nav> -->
  <nav>
    <button :disabled="currentPage === 1" @click="fetchPageData(currentPage - 1)">Previous</button>
    <button v-for="page in totalPages" :key="page" :class="{ active: page === currentPage }"
      @click="fetchPageData(page)">
      {{ page }}
    </button>
    <button :disabled="currentPage === totalPages" @click="fetchPageData(currentPage + 1)">Next</button>
  </nav>
  <AddMessage />
</template>

<script setup lang='ts'>
import MessageList from '../../components/MessageList.vue';
import { onMounted, ref } from 'vue';
import axios from 'axios';
import AddMessage from '../../components/AddMessage.vue';
let currentPage = ref(1);
let totalPages = ref(1);
let messages = ref([]);
const config = {
    headers: { Authorization: `Bearer ${localStorage.getItem('access_token')}` }
}
function fetchPageData(page: number) {
    const pageSize = 6; // 每页显示的消息数量
    axios.get(`http://127.0.0.1:3000/messages?page=${page}&pageSize=${pageSize}`, config)
        .then(res => {
            currentPage.value = page;
            totalPages.value = Math.ceil(res.data.total / pageSize);
            messages.value = formatData(res.data); // 更新当前页数据
            console.log('当前页数据:', res.data);
        })
        .catch(error => {
            console.error(error);
        });
}
function formatData(obj: any) {
    return obj.data.map((e: any) => {
        delete e.isRead;
        e.created_at = new Date(e.created_at).toLocaleString();
        return e;
    });
}
onMounted(() => {
    fetchPageData(1);
});
</script>

<style scoped lang="scss">
header {
  font-size: 2rem;
  font-weight: bold;
  text-align: center;
  margin-top: 2rem;
}
.messages {
  display: flex;
  justify-content: center;
  align-items: center;
}
li {
  cursor: pointer;
  &:disabled {
    cursor: not-allowed;
    pointer-events: none;
  }
}
nav {
  display: flex;
  justify-content: center;
  margin-top: 16px;
  margin-bottom: 16px;
}
button {
  padding: 8px 12px;
  margin: 0 4px;
  border: 1px solid #ccc;
  background-color: #f9f9f9;
  cursor: pointer;
}

button.active { 
  background-color: #007bff; /* 当前页的背景色 */
  color: white; /* 当前页的文字颜色 */
  border-color: #007bff;
}

button:disabled {
  background-color: #e9ecef;
  cursor: not-allowed;
}
</style>