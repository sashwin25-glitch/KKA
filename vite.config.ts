import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig, loadEnv } from 'vite';

export default defineConfig(({ mode }) => {
  const env = loadEnv(mode, '.', '');
  return {
    plugins: [react(), tailwindcss()],

    // Expose VITE_ prefixed env vars + legacy GEMINI_API_KEY
    define: {
      'process.env.GEMINI_API_KEY': JSON.stringify(env.VITE_GEMINI_API_KEY || env.GEMINI_API_KEY),
    },

    resolve: {
      alias: {
        // Fix: alias '@/src' → actual src directory
        '@/src': path.resolve(__dirname, 'src'),
      },
    },

    server: {
      port: 5173,
      hmr: process.env.DISABLE_HMR !== 'true',
      cors: true,
    },

    build: {
      // Target modern browsers
      target: 'es2020',
      // Generate source maps for debugging (disable in production if preferred)
      sourcemap: false,
      // Chunk size warning limit
      chunkSizeWarningLimit: 600,
      rollupOptions: {
        output: {
          // Split vendor chunks for better caching
          manualChunks: {
            'react-vendor': ['react', 'react-dom', 'react-router-dom'],
            'motion-vendor': ['motion'],
            'ui-vendor': ['lucide-react', 'react-markdown'],
          },
        },
      },
    },

    // Optimize dependencies
    optimizeDeps: {
      include: ['react', 'react-dom', 'react-router-dom', 'motion', 'lucide-react'],
      // Firebase v12 uses ESM sub-path exports — exclude from CJS pre-bundling
      exclude: ['firebase', 'firebase/app', 'firebase/auth', 'firebase/firestore'],
    },
  };
});
