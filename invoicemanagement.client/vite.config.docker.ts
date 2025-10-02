import { fileURLToPath, URL } from 'node:url';
import { defineConfig } from 'vite';
import plugin from '@vitejs/plugin-react';

// Docker-specific Vite config (simplified, no HTTPS)
export default defineConfig({
    plugins: [plugin({
        hmr: {
            overlay: true,
        },
    })],
    resolve: {
        alias: {
            '@': fileURLToPath(new URL('./src', import.meta.url))
        }
    },
    server: {
        proxy: {
            '/api': {
                target: 'http://backend:8080',
                secure: false,
                changeOrigin: true
            }
        },
        port: 5173,
        host: '0.0.0.0' // Allow external connections in Docker
    },
    build: {
        outDir: 'dist',
        sourcemap: false
    }
})
