import { defineConfig } from 'vite'

export default defineConfig({
  server: {
    port: 3000,
    strictPort: false,
    host: '0.0.0.0'
  },
  build: {
    outDir: 'dist',
    rollupOptions: {
      input: {
        main: '/index.html',
        blog: '/blog.html',
        'blog-article': '/blog-article.html',
        'case-study': '/case-study.html',
        projects: '/projects.html'
      }
    }
  }
})
