import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  server: {
    host: true, // ◄ CRUCIAL: Permite que Vite responda a peticiones externas al contenedor
    port: 3000  // Asegúrate de que coincida con el puerto de tu devcontainer.json
  }
})
