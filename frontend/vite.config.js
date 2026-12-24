
import react from '@vitejs/plugin-react';
import { defineConfig, loadEnv } from 'vite';
import { resolve } from 'path';
import { fileURLToPath } from 'node:url';

const __dirname = fileURLToPath(new URL('.', import.meta.url));

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, __dirname, '');

  console.log('Modo de Vite:', mode);
  console.log('API URL cargada:', env.VITE_API_URL);

  return {
    root: __dirname,

    plugins: [react()],

    build: {
      rollupOptions: {
        input: {
          main: resolve(__dirname, 'index.html'),
          login: resolve(__dirname, 'login.html'),
          dashboard: resolve(__dirname, 'dashboard.html'),
          catalogo: resolve(__dirname, 'catalogo.html'),
          profile: resolve(__dirname, 'profile.html'),
          admin: resolve(__dirname, 'admin/admin.html'),
          forgotPassword: resolve(__dirname, 'forgot-password.html'),
          resetPassword: resolve(__dirname, 'reset-password.html')
        }
      }
    }
  };
});
