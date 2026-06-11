import { defineConfig, type UserConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { TanStackRouterVite } from '@tanstack/router-vite-plugin'
import path from 'path'

export default defineConfig(({ mode }): UserConfig => {
  const isProd = mode === 'prod'

  return {
    plugins: [react(), TanStackRouterVite()],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, './src'),
        // FSD 구조
        '@/features': path.resolve(__dirname, './src/features'),
        '@/shared': path.resolve(__dirname, './src/shared'),
        '@/entities': path.resolve(__dirname, './src/entities'),
        '@/core': path.resolve(__dirname, './src/core'),
        '@/app': path.resolve(__dirname, './src/app'),
        '@/routes': path.resolve(__dirname, './src/routes'),
        // 하위 호환성 (구 경로 → 신 경로)
        '@/components': path.resolve(__dirname, './src/shared/ui'),
        '@/hooks': path.resolve(__dirname, './src/shared/hooks'),
        '@/lib': path.resolve(__dirname, './src/shared/lib'),
        '@/api': path.resolve(__dirname, './src/shared/api'),
        '@/constants': path.resolve(__dirname, './src/shared/config'),
        '@/types': path.resolve(__dirname, './src/shared/lib'),
        '@/stores': path.resolve(__dirname, './src/shared/ui'),
        // ef-common
        '@ef/common': path.resolve(__dirname, './ef-common/src'),
      },
    },
    build: {
      // 개발 빌드: esnext (빠름), 프로덕션 빌드: es2020 (호환성)
      target: isProd ? 'es2020' : 'esnext',
      // 개발 빌드: minify 안 함 (빠름), 프로덕션: esbuild로 압축
      minify: isProd ? 'esbuild' : false,
      outDir: 'dist/web',
      cssCodeSplit: true,
      sourcemap: false,
      chunkSizeWarningLimit: 1000,
      rollupOptions: {
        output: {
          // 청크 파일명 포맷
          chunkFileNames: 'assets/[name]-[hash].js',
          entryFileNames: 'assets/[name]-[hash].js',
          assetFileNames: 'assets/[name]-[hash].[ext]',
          manualChunks: (id) => {
            if (!id.includes('node_modules')) return
            if (id.includes('/react/') || id.includes('/react-dom/')) return 'react-runtime'
          }
        },
      },
    },
    // esbuild 최적화
    esbuild: {
      drop: isProd ? ['console', 'debugger'] : [],
    },
    server: {
      port: 8002,
      // HMR 최적화
      hmr: {
        overlay: true,
      },
      watch: {
        ignored: ['**/node_modules/**', '**/dist/**'],
      },
      proxy: {
        '/api': {
          target: process.env.VITE_API_BASE_URL || 'http://localhost:9999',
          changeOrigin: true,
          rewrite: (path) => path.replace(/^\/api/, ''),
        },
      },
    },
    // 개발 모드 최적화
    optimizeDeps: {
      exclude: ['@tanstack/react-query-devtools'],
    }
  }
})
