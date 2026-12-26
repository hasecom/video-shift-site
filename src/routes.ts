import type { HelpCategory } from './features/help/types';
import { BASE, routePaths, type Lang } from './site';

/** ページの種類。トップ・ヘルプ・プライバシーポリシー・利用規約を、日本語と英語で出す */
export type PageKind = 'home' | 'help' | 'privacy' | 'terms';

export type Route = {
	/** サイトの中のパス(サブパスを含まない)。GitHub Pages では {path}index.html に書き出す */
	path: string;
	lang: Lang;
	page: PageKind;
	/** ヘルプの1記事のページなら、そのカテゴリと記事の slug */
	article?: { category: string; slug: string };
};

/**
 * 決まったページ。ビルドではこれと、ヘルプの記事のページ(articleRoutes)を HTML に書き出す(scripts/prerender.js)。
 * ページを足すときは、ここと App.tsx と head.ts を直す
 */
export const routes: Route[] = [
	{ path: '/', lang: 'ja', page: 'home' },
	{ path: '/en/', lang: 'en', page: 'home' },
	{ path: '/help/', lang: 'ja', page: 'help' },
	{ path: '/en/help/', lang: 'en', page: 'help' },
	{ path: '/privacy/', lang: 'ja', page: 'privacy' },
	{ path: '/en/privacy/', lang: 'en', page: 'privacy' },
	{ path: '/terms/', lang: 'ja', page: 'terms' },
	{ path: '/en/terms/', lang: 'en', page: 'terms' },
];

/** ヘルプの記事ごとのページ */
export const articleRoutes = (lang: Lang, categories: HelpCategory[]): Route[] =>
	categories.flatMap((c) => c.articles.map((a): Route => ({ path: routePaths.article(lang, c.slug, a.slug), lang, page: 'help', article: { category: c.slug, slug: a.slug } })));

/**
 * 末尾の / や index.html の違いは同じページとみなす。知らないパスは日本語のトップ。
 * ヘルプの下は、記事があるかどうかを見ずに形だけで決める(公開したばかりの記事も 404.html から出すため)
 */
export const findRoute = (pathname: string, base: string = BASE): Route => {
	// ブラウザの location.pathname には先頭にサブパスが付いているので、外してから比べる
	const prefix = base.replace(/\/$/, '');
	const inner = pathname.startsWith(prefix) ? pathname.slice(prefix.length) : pathname;
	const path = inner.replace(/index\.html$/, '').replace(/\/?$/, '/');
	const exact = routes.find((r) => r.path === path);
	if (exact) return exact;
	const help = routes.find((r) => r.page === 'help' && path.startsWith(r.path));
	if (!help) return routes[0];
	const m = path.slice(help.path.length).match(/^([^/]+)\/([^/]+)\/$/);
	return m ? { path, lang: help.lang, page: 'help', article: { category: m[1], slug: m[2] } } : help;
};
