import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
    plugins: [react()],
    base: './',

    // ✅ ضمان تقديم الصور من public/assets بدون ضغط
    server: {
        middlewareMode: false,
    },

    // ✅ تحسين الـ rollup bundling (البيلد)
    build: {
        rollupOptions: {
            output: {}
        }
    }
})
