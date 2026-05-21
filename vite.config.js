import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// Configuración de Vite para la web oficial de NexStack.
// - plugin-react: soporte de React + Fast Refresh.
// - tailwindcss: Tailwind v4 integrado como plugin de Vite (sin postcss aparte).
export default defineConfig({
  plugins: [react(), tailwindcss()],
});
