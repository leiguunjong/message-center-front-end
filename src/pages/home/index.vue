<template>
    <div class="layout">
        <aside class="sidebar">
            <div class="brand">消息管理</div>
            <ul class="nav">
                <li :class="{ active: active === 'list' }" @click="select('list')">📬 消息列表</li>
                <li :class="{ active: active === 'config' }" @click="select('config')">⚙️ 配置消息</li>
            </ul>
        </aside>

        <section class="main">
            <header class="topbar" ref="topbarRef">
                <div class="title">后台主页</div>
                <div class="user-area">
                    <button class="user-btn" @click="toggleUserMenu">{{ userName }} ▾</button>
                    <div v-if="showUserMenu" class="user-menu">
                        <button class="menu-item" @click="switchUser">切换用户</button>
                        <button class="menu-item danger" @click="logout">退出登录</button>
                    </div>
                </div>
            </header>

            <main class="content">
                <section v-if="active === 'list'">
                    <div class="panel">
                        <div class="panel-header">
                            <input v-model="query" placeholder="搜索消息..." class="search"
                                @keyup.enter="fetchMessages(1)" />
                            <button @click="fetchMessages(1)">搜索</button>
                        </div>

                        <!-- 表格展示消息 -->
                        <table class="message-table">
                            <thead>
                                <tr>
                                    <th>ID</th>
                                    <th>标题</th>
                                    <th>内容</th>
                                    <th>创建时间</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="m in filteredMessages" :key="m.id" class="message-item">
                                    <td>{{ m.id }}</td>
                                    <td>{{ m.title }}</td>
                                    <td class="content-cell">{{ m.content }}</td>
                                    <td>{{ m.date }}</td>
                                </tr>
                                <tr v-if="filteredMessages.length === 0">
                                    <td colspan="4" class="empty">暂无消息</td>
                                </tr>
                            </tbody>
                        </table>

                        <!-- 分页控件 -->
                        <div class="pagination" v-if="totalPages > 1">
                            <button :disabled="currentPage === 1" @click="fetchMessages(currentPage - 1)">上一页</button>
                            <span class="page-info">第 {{ currentPage }} / {{ totalPages }} 页</span>
                            <button :disabled="currentPage === totalPages"
                                @click="fetchMessages(currentPage + 1)">下一页</button>
                        </div>
                    </div>
                </section>

                <section v-else>
                    <div class="panel">
                        <div class="panel-header">配置消息</div>
                        <form @submit.prevent="saveConfig" class="config-form">
                            <label>
                                标题
                                <input v-model="config.title" />
                            </label>
                            <label>
                                内容
                                <textarea v-model="config.content"></textarea>
                            </label>
                            <div class="form-actions">
                                <button type="submit">配置</button>
                            </div>
                        </form>
                    </div>
                </section>
            </main>
        </section>
    </div>
</template>

<script setup>
import { ref, computed, onMounted, onBeforeUnmount } from 'vue'
import { useRouter } from 'vue-router'
import axios from 'axios'

const router = useRouter()

const active = ref('list')
const userName = ref('管理员')
const showUserMenu = ref(false)
const topbarRef = ref(null)
const query = ref('')

const messages = ref([])

const config = ref({
    title: '',
    content: '',
})

// pagination
const pageSize = ref(6)
const currentPage = ref(1)
const totalPages = ref(1)

function select(key) {
    active.value = key
}

function toggleUserMenu() {
    showUserMenu.value = !showUserMenu.value
}

function switchUser() {
    showUserMenu.value = false
    router.push('/login').catch(() => { })
}

function logout() {
    showUserMenu.value = false
    localStorage.removeItem('token')
    router.replace('/login').catch(() => { })
}

const messageConfig = () => ({
    headers: { Authorization: `Bearer ${localStorage.getItem('access_token')}` }
})

function fetchMessages(page = 1) {
    axios
        .get(
            `http://127.0.0.1:3000/messages?page=${page}&pageSize=${pageSize.value}&q=${encodeURIComponent(
                query.value
            )}`,
            messageConfig()
        )
        .then(res => {
            messages.value = formatMessage(res.data.data)
            totalPages.value = Math.ceil(res.data.total / pageSize.value)
            currentPage.value = page
            console.log('res.data', res.data);
        })
        .catch(err => {
            console.error(err)
        })
}

function formatMessage(data) {
    return data.map(m => ({
        id: m.id,
        title: m.title,
        content: m.content,
        date: m.created_at.slice(0, 10)
    }))

}
const filteredMessages = computed(() => {
    if (!query.value) return messages.value
    const q = query.value.toLowerCase()
    return messages.value.filter(
        m =>
            (m.title && m.title.toLowerCase().includes(q)) ||
            (m.content && m.content.toLowerCase().includes(q))
    )
})

async function saveConfig() {
    try {
        const response = await axios.post('/api/config', {
            title: config.value.title,
            content: config.value.content
        })
        if (response.data && response.data.success) {
            alert('配置成功')
        }
    } catch (error) {
        alert('配置失败，请重试')
    }
}

function onDocClick(e) {
    const node = topbarRef.value
    if (!node) return
    if (!node.contains(e.target)) {
        showUserMenu.value = false
    }
}

onMounted(() => {
    document.addEventListener('click', onDocClick)
    fetchMessages(1)
})

onBeforeUnmount(() => {
    document.removeEventListener('click', onDocClick)
})
</script>

<style scoped>
.layout {
    display: flex;
    height: 100vh;
}

.sidebar {
    width: 250px;
    background-color: #2c3e50;
    color: white;
    padding: 20px;
}

.brand {
    font-size: 1.5em;
    margin-bottom: 20px;
}

.nav {
    list-style: none;
    padding: 0;
}

.nav li {
    padding: 10px;
    cursor: pointer;
    transition: background-color 0.3s;
}

.nav li:hover {
    background-color: #34495e;
}

.active {
    background-color: #2980b9;
}

.main {
    flex: 1;
    padding: 20px;
    background-color: #ecf0f1;
}

.topbar {
    display: flex;
    justify-content: space-between;
    align-items: center;
    background-color: #34495e;
    color: white;
    padding: 10px 20px;
}

.user-area {
    position: relative;
}

.user-btn {
    background: none;
    border: none;
    color: white;
    cursor: pointer;
}

.user-menu {
    position: absolute;
    right: 0;
    background-color: white;
    color: black;
    border: 1px solid #ccc;
    box-shadow: 0 2px 10px rgba(0, 0, 0, 0.1);
    z-index: 10;
}

.menu-item {
    padding: 10px 20px;
    cursor: pointer;
    transition: background-color 0.3s;
}

.menu-item:hover {
    background-color: #f0f0f0;
}

.panel {
    background-color: white;
    border-radius: 5px;
    box-shadow: 0 2px 5px rgba(0, 0, 0, 0.1);
    padding: 20px;
    margin-bottom: 20px;
}

.panel-header {
    font-size: 1.2em;
    margin-bottom: 15px;
    display: flex;
    gap: 8px;
    align-items: center;
}

.search {
    width: calc(100% - 100px);
    padding: 10px;
    border: 1px solid #ccc;
    border-radius: 5px;
}

.form-actions {
    margin-top: 20px;
}

button {
    background-color: #2980b9;
    color: white;
    border: none;
    padding: 10px 15px;
    border-radius: 5px;
    cursor: pointer;
    transition: background-color 0.3s;
}

button:hover {
    background-color: #3498db;
}

.empty {
    text-align: center;
    color: #7f8c8d;
}

/* 表格样式 */
.message-table {
    width: 100%;
    border-collapse: collapse;
    margin-top: 12px;
}

.message-table th,
.message-table td {
    border: 1px solid #e0e0e0;
    padding: 10px;
    text-align: left;
    vertical-align: top;
}

.message-table th {
    background: #f7f7f7;
    font-weight: 600;
}

.content-cell {
    max-width: 600px;
    white-space: nowrap;
    overflow: hidden;
    text-overflow: ellipsis;
}

/* 分页 */
.pagination {
    display: flex;
    gap: 12px;
    align-items: center;
    justify-content: flex-end;
    margin-top: 12px;
}

.page-info {
    color: #555;
}

/* 配置消息页面样式：标题、标题输入框、内容及内容输入框各占一行 */
.config-form label {
    display: flex;
    flex-direction: column;
    align-items: stretch;
    margin-bottom: 12px;
    font-weight: 500;
}

.config-form label input,
.config-form label textarea {
    margin-top: 6px;
    width: 100%;
    box-sizing: border-box;
    padding: 10px;
    border: 1px solid #ccc;
    border-radius: 4px;
    font-size: 14px;
}

.config-form label textarea {
    min-height: 120px;
    resize: vertical;
}
</style>
