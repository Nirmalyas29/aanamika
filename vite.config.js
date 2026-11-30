import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
// base './' keeps built asset links relative so dist/ works from any sub-folder on a web server.
export default defineConfig({ plugins: [react()], base: './' });
