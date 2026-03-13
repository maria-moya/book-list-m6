import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'
import path from 'path' 

export default defineConfig({
  plugins: [vue()],
  base: '/book-list-m6/',
  resolve: {
    alias: {
      '@': path.resolve(__dirname, './src'), 
    },
  },
})