// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
  // 静的サイトとしてビルド（Cloud Run では dist/ を配信）
  output: 'static',
});
