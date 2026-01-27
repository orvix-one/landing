import path from 'path';
import react from '@vitejs/plugin-react-swc';
import { defineConfig } from 'vite';
import svgr from 'vite-plugin-svgr';

// https://vitejs.dev/config/
export default defineConfig(({ mode }) => {
  const allowedHosts = ['.tuventasimple.com', '.run.app', 'orvix.one'];

  return {
    server: {
      host: '::',
      port: 8080,
      allowedHosts: allowedHosts,
      proxy: {
        '/api': {
          target: 'http://localhost:3000',
          changeOrigin: true,
          secure: false,
          rewrite: (path) => path.replace(/^\/api/, ''),
        },
      },
    },
    plugins: [
      react(),
      svgr({
        include: '**/*.svg',
      }),
    ].filter(Boolean),
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
        '@icons': path.resolve(__dirname, './src/assets/icons'),
        '@components': path.resolve(__dirname, './src/shared/components'),
      },
    },
    preview: {
      allowedHosts: allowedHosts,
    },
  };
});
