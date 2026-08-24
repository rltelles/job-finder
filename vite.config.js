import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

const proxy = {
  '/api/himalayas': {
    target: 'https://himalayas.app',
    changeOrigin: true,
    secure: false,
    rewrite: (path) => path.replace(/^\/api\/himalayas/, '/jobs/api/search'),
  },
  '/api/remotive': {
    target: 'https://remotive.com',
    changeOrigin: true,
    secure: false,
    rewrite: (path) => path.replace(/^\/api\/remotive/, '/api/remote-jobs'),
  },
  '/api/jobicy': {
    target: 'https://jobicy.com',
    changeOrigin: true,
    secure: false,
    rewrite: (path) => path.replace(/^\/api\/jobicy/, '/api/v2/remote-jobs'),
  },
  '/api/gupy': {
    target: 'https://employability-portal.gupy.io',
    changeOrigin: true,
    secure: false,
    rewrite: (path) => path.replace(/^\/api\/gupy/, '/api/v1/jobs'),
  },
  '/api/github': {
    target: 'https://api.github.com',
    changeOrigin: true,
    secure: false,
    headers: {
      Accept: 'application/vnd.github+json',
      'User-Agent': 'JobFinder',
    },
    rewrite: (path) => path.replace(/^\/api\/github/, '/search/issues'),
  },
}

export default defineConfig({
  plugins: [react()],
  server: { proxy },
  preview: { proxy },
})
