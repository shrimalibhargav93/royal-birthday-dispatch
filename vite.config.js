import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  // host: true lets you open the dev server from your phone on the same Wi-Fi
  // (the terminal prints a "Network" URL). Remove it if you don't want that.
  server: { host: true },
})
