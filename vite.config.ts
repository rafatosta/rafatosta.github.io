import { projectStats } from './scripts/stats'
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'
import path from 'node:path'

export default defineConfig(async ({ command }) => ({
  define: { __PROJECT_STATS__: JSON.stringify(command === 'build' ? await projectStats() : {}) },
  plugins: [react(), tailwindcss()],
  base: '/',
  resolve: { alias: { '@': path.resolve(__dirname, './src') } },
}))
