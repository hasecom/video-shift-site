import { describe, expect, it } from 'vitest';
import { articleRoutes, findRoute, routes } from './routes';
import { headTags } from './head';
import { dicts } from './i18n';

describe('findRoute', () => {
	it('末尾の / と index.html の違いは同じページ', () => {
		expect(findRoute('/en/help')).toMatchObject({ lang: 'en', page: 'help' });
		expect(findRoute('/en/privacy')).toMatchObject({ lang: 'en', page: 'privacy' });
		expect(findRoute('/terms/')).toMatchObject({ lang: 'ja', page: 'terms' });
		expect(findRoute('/en/terms/index.html')).toMatchObject({ lang: 'en', page: 'terms' });
		expect(findRoute('/help/index.html')).toMatchObject({ lang: 'ja', page: 'help' });
		expect(findRoute('/nothing/')).toMatchObject({ lang: 'ja', page: 'home' });
	});
	it('先頭のサブパスは外して比べる', () => {
		expect(findRoute('/video-shift-site/')).toMatchObject({ lang: 'ja', page: 'home' });
		expect(findRoute('/video-shift-site/en/terms/')).toMatchObject({ lang: 'en', page: 'terms' });
		expect(findRoute('/video-shift-site/help/files/zip/')).toMatchObject({ path: '/help/files/zip/', article: { category: 'files', slug: 'zip' } });
	});
	it('ヘルプの下は記事のページ。形が合わなければヘルプの一覧', () => {
		expect(findRoute('/en/help/files/zip')).toEqual({ path: '/en/help/files/zip/', lang: 'en', page: 'help', article: { category: 'files', slug: 'zip' } });
		expect(findRoute('/en/help/files/')).toEqual({ path: '/en/help/', lang: 'en', page: 'help' });
	});
});

describe('headTags', () => {
	it.each(routes)('$path にタイトル・正規 URL・言語の別版が入る', (route) => {
		const head = headTags(route);
		expect(head).toContain(`<title>${dicts[route.lang].meta[route.page].title}</title>`);
		expect(head).toContain(`<link rel="canonical" href="https://hasecom.github.io/video-shift-site${route.path}">`);
		expect(head.match(/hreflang="(ja|en)"/g)).toHaveLength(2);
	});
});

describe('ヘルプの記事のページ', () => {
	const article = { slug: 'zip', title: 'ZIP <まとめる>', body: `## 見出し\n\n**太字**の本文です。${'あ'.repeat(200)}`, updated_at: null };
	const help = [{ slug: 'files', name: 'ファイル', description: null, icon: null, articles: [article] }];
	const [route] = articleRoutes('ja', help);

	it('findRoute で同じものに戻る', () => expect(findRoute(route.path)).toEqual(route));

	it('記事のタイトル・本文の書き出し・記事のある言語だけの別版が入る', () => {
		const head = headTags(route, { help, langs: ['ja'] });
		expect(head).toContain('<title>ZIP &lt;まとめる&gt; — Video Shift ヘルプ</title>');
		expect(head).toContain('<meta name="description" content="太字の本文です。');
		expect(head).toContain('<link rel="canonical" href="https://hasecom.github.io/video-shift-site/help/files/zip/">');
		expect(head.match(/hreflang=/g)).toHaveLength(1);
	});
});
