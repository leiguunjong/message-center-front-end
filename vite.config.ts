import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import { resolve } from 'path';
export default defineConfig({
  plugins: [vue()],
  preview: {
    host: '0.0.0.0',
    allowedHosts: true
  },
  resolve: {
    alias: {
      '@': resolve(__dirname, 'src'),
      '~bootstrap': 'bootstrap'
    }
  },
  css: {
    preprocessorOptions: {
      scss: {
        additionalData: '@import "@/styles/variables";' // 全局引入scss变量
      }
    }
  },

})
