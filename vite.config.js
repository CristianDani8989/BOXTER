import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// Aquí le decimos a Vite que use React y Tailwind
export default defineConfig({
  plugins: [react(), tailwindcss()],
})