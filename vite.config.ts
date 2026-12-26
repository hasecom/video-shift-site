/// <reference types="vitest/config" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'node:path';

/**
 * サイトを置く場所(サブパス)。GitHub 標準の URL(https://hasecom.github.io/video-shift-site/)で出すので、
 * リポジトリ名の下になる。サブパスはここだけで持ち、部品へは import.meta.env.BASE_URL として渡る(src/site.ts の BASE)。
 * 独自ドメインにするときは '/' にする
 */
const BASE = '/video-shift-site/';

export default defineConfig({
	base: BASE,
	plugins: [react()],
	resolve: {
		alias: { '@': path.resolve(import.meta.dirname, 'src') },
	},
	server: { port: 8767, host: true },
	preview: { port: 8767, host: true },
	// vitest は base を import.meta.env.BASE_URL に渡さないので、本番と同じ値をここで渡す
	test: { environment: 'node', env: { BASE_URL: BASE } },
});
