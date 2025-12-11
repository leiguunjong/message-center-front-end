import { createRouter, createWebHashHistory, createWebHistory, type RouteRecordRaw } from 'vue-router';
import type { App } from 'vue';

// 定义路由
const routes: Array<RouteRecordRaw> = [
    {
        path: '/',
        redirect: '/login',
    },
    {
        path: '/home',
        // name: 'Home',
        component: () => import('@/pages/home/index.vue'), // 懒加载组件
    },
    {
        path: '/login',
        // name: 'Login',
        component: () => import('@/pages/login/index.vue'), // 懒加载组件
    },
    {
        path: '/register',
        // name: 'About',
        component: () => import('@/pages/register/index.vue'), // 懒加载组件
    },
    {   
        path: '/messages',
        component: () => import('@/pages/message/index.vue'), // 懒加载组件
    },
];

// 创建路由实例的函数

export function setupRouter(app: App<Element>) {
    const router = createRouter({
        history: createWebHistory(import.meta.env.BASE_URL),
        // history: createWebHashHistory(),
        routes,
    });
    app.use(router);
}