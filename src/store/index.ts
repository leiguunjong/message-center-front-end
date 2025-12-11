import { createPinia } from 'pinia';
import type { App } from 'vue';
// 创建 Pinia 实例
export const store = createPinia();

// 导出 Pinia 实例
// export { store };

// 导出一个函数 setupStore
export function setupStore(app: App<Element>) {
    app.use(store);
}
