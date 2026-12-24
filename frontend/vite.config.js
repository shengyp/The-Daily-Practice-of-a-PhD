import { fileURLToPath, URL } from 'node:url'
import { defineConfig } from 'vite'
import vue from '@vitejs/plugin-vue'

export default defineConfig(({ command }) => {
  const isDev = command === 'serve'
  const apiTarget = process.env.PHD_API_TARGET || 'http://127.0.0.1:8081'
  return {
    plugins: [vue()],
    // The app is plain JS + Vue SFCs; @vue/compiler-sfc handles all source
    // transforms, so esbuild is not needed for this project.
    esbuild: false,
    resolve: {
      alias: [
        { find: '@', replacement: fileURLToPath(new URL('./src', import.meta.url)) },
        // Use prebuilt browser bundles so Vite's define plugin never needs to
        // spawn esbuild to rewrite process.env references. In dev the bundles
        // must be the development builds: they include __VUE_HMR_RUNTIME__,
        // which Vite's injected SFC HMR code relies on.
        {
          find: /^vue$/,
          replacement: isDev
            ? 'vue/dist/vue.runtime.esm-browser.js'
            : 'vue/dist/vue.runtime.esm-browser.prod.js',
        },
        {
          find: /^vue-router$/,
          replacement: isDev
            ? 'vue-router/dist/vue-router.esm-browser.js'
            : 'vue-router/dist/vue-router.esm-browser.prod.js',
        },
      ],
    },
    server: {
      host: '127.0.0.1',
      port: 5173,
      proxy: {
        '/api': { target: apiTarget, changeOrigin: true },
      },
    },
    preview: {
      host: '127.0.0.1',
      port: 4173,
      proxy: {
        '/api': { target: apiTarget, changeOrigin: true },
      },
    },
    build: {
      minify: false,
      cssMinify: false,
    },
  }
})
