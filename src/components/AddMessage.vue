<template>
    <div class="add-message-container">
        <div class="form-group">
            <label for="title">标题（最多30个字符）：</label>
            <input 
                id="title"
                placeholder="请输入标题" 
                v-model="title"
                maxlength="30"
                class="form-control"
            >
            <span class="char-count">{{ title.length }}/30</span>
        </div>
        <div class="form-group">
            <label for="content">正文（最多100个字符）：</label>
            <textarea 
                id="content"
                placeholder="请输入正文" 
                v-model="content"
                maxlength="100"
                class="form-control"
                rows="4"
            ></textarea>
            <span class="char-count">{{ content.length }}/100</span>
        </div>
        <button 
            type="button" 
            value="提交" 
            @click="submit"
            :disabled="!title.trim() || !content.trim()"
            class="btn-submit"
        >
            提交
        </button>
    </div>
</template>

<script setup lang="ts">
import axios from 'axios';
import { ref } from 'vue';

let title = ref('');
let content = ref('');

const config = {
    headers: { Authorization: `Bearer ${localStorage.getItem('access_token')}` }
}

function submit() {
    // 验证字符数
    if (title.value.length > 30) {
        alert('标题不能超过30个字符！');
        return;
    }
    if (content.value.length > 100) {
        alert('正文不能超过100个字符！');
        return;
    }
    if (!title.value.trim() || !content.value.trim()) {
        alert('标题和正文不能为空！');
        return;
    }

    const data = {
        title: title.value,
        content: content.value
    }

    axios.post('http://127.0.0.1:3000/messages', data, config)
        .then(res => {
            console.log(res, 'res');
            alert('消息提交成功！');
            // 清空表单
            title.value = '';
            content.value = '';
        })
        .catch(error => {
            console.error(error);
            alert('提交失败，请重试！');
        });
}
</script>

<style scoped>
.add-message-container {
    padding: 16px;
    background-color: #f9f9f9;
    border-radius: 8px;
    margin-bottom: 20px;
}

.form-group {
    margin-bottom: 16px;
    position: relative;
}

label {
    display: block;
    margin-bottom: 6px;
    font-weight: 600;
    color: #333;
}

.form-control {
    width: 100%;
    padding: 8px 12px;
    border: 1px solid #ccc;
    border-radius: 4px;
    font-size: 14px;
    font-family: inherit;
}

.form-control:focus {
    outline: none;
    border-color: #007bff;
    box-shadow: 0 0 0 3px rgba(0, 123, 255, 0.1);
}

textarea.form-control {
    resize: vertical;
    min-height: 80px;
}

.char-count {
    position: absolute;
    right: 12px;
    top: 30px;
    font-size: 12px;
    color: #999;
}

.btn-submit {
    width: 100%;
    padding: 10px;
    background-color: #007bff;
    color: white;
    border: none;
    border-radius: 4px;
    font-size: 16px;
    cursor: pointer;
    transition: background-color 0.3s;
}

.btn-submit:hover:not(:disabled) {
    background-color: #0056b3;
}

.btn-submit:disabled {
    background-color: #ccc;
    cursor: not-allowed;
}
</style>