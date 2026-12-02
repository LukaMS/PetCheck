import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base: './' makes the built files work from any folder,
// including a GitHub Pages project URL like https://user.github.io/repo/
export default defineConfig({
  plugins: [react()],
  base: './',
});
