import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Vite configuration for the UM Econ site.
// We enable the React plugin and leave the rest of the defaults intact.
export default defineConfig({
  plugins: [react()],
});