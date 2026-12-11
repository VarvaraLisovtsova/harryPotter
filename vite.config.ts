import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  // ВАЖНО: Сюда впиши ТОЧНОЕ название твоего репозитория на GitHub (с учетом регистра)
  base: '/harry-potter-site/', 
  server: {
    port: 3000,
  }
})