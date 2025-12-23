import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react-swc'
import tailwind from '@tailwindcss/vite'

export default defineConfig({
  plugins: [
    react(),
    tailwind(),   
  ],
  server: {
    host: '0.0.0.0', 
    port: 5173,     
    strictPort: true, 
  },
  preview: {
    host: '0.0.0.0', 
    port: 4173,
    strictPort: true,
  }
})