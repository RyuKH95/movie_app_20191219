import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  // 추후 GitHub Pages 하위 경로(/movie_app_20191219/) 배포 시 아래 주석 해제
  // base: '/movie_app_20191219/',
});
