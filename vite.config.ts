import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// Para GitHub Pages: cambia base al nombre de tu repositorio
// Ej: base: '/atlas-anatomico-interactivo/'
export default defineConfig({
  plugins: [react()],
  base: '/atlas-anatomico-interactivo/',
})
