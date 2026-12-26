import { StrictMode } from 'react';
import { renderToString } from 'react-dom/server';
import { App } from './App';
import { articleRoutes, routes, type Route } from './routes';
import { bodyClass, headTags } from './head';
import { fetchHelp } from './features/help/api';
import type { HelpCategory } from './features/help/types';
import { bundledHelp } from './features/help/bundled';
import { fetchFixedPage, type FixedPage } from './features/legal/api';
import { pageDataTag, type PageData } from './pageData';
import { API_URL, type Lang } from './site';

export { notFoundHead } from './head';
export { sitemapXml } from './sitemap';

type Content = Map<Lang, { help: HelpCategory[]; privacy: FixedPage | null; terms: FixedPage | null }>;

/**
 * 全言語の記事を haseth-api から読む。API には回数の上限があるので、ページごとではなくここで一度だけ読む。
 * CMS にまだ記事が1件も無いあいだは、docs/videoshift-help.json(最初に入れる原稿)を出す。空のヘルプを公開しないため
 */
export const loadContent = async (apiBase = API_URL): Promise<Content> => {
	const langs = [...new Set(routes.map((r) => r.lang))];
	return new Map(await Promise.all(langs.map(async (lang) => {
		// プライバシーポリシーと利用規約は、CMS に無い・公開していない(404)ときは null(ページは docs/ の本文を出す)
		const [help, privacy, terms] = await Promise.all([
			fetchHelp(lang, apiBase),
			fetchFixedPage('privacy', lang, apiBase).catch(() => null),
			fetchFixedPage('terms', lang, apiBase).catch(() => null),
		]);
		return [lang, { help: help.length > 0 ? help : bundledHelp(lang), privacy, terms }] as const;
	})));
};

/** 書き出す全ページ */
export const allRoutes = (content: Content): Route[] =>
	[...routes, ...[...content].flatMap(([lang, { help }]) => articleRoutes(lang, help))];

const hasArticle = (help: HelpCategory[], { category, slug }: NonNullable<Route['article']>) =>
	help.some((c) => c.slug === category && c.articles.some((a) => a.slug === slug));

/** ページの HTML に入れる記事。使わない本文は空にして、どのページも軽くする */
const pageData = (route: Route, content: Content): PageData => {
	const { help, privacy, terms } = content.get(route.lang)!;
	const { article } = route;
	if (article) {
		return {
			help: help.filter((c) => c.slug === article.category)
				.map((c) => ({ ...c, articles: c.articles.map((a) => (a.slug === article.slug ? a : { ...a, body: '' })) })),
			langs: [...content].filter(([, v]) => hasArticle(v.help, article)).map(([lang]) => lang),
		};
	}
	switch (route.page) {
		case 'help': return { help: help.map((c) => ({ ...c, articles: c.articles.map((a) => ({ ...a, body: '' })) })) };
		case 'privacy': return privacy ? { fixed: privacy } : {};
		case 'terms': return terms ? { fixed: terms } : {};
		default: return {};
	}
};

/** ビルド時に1ページずつ HTML にする(scripts/prerender.js から呼ぶ) */
export const render = (route: Route, content: Content) => {
	const data = pageData(route, content);
	return {
		lang: route.lang,
		bodyClass: bodyClass(route),
		head: headTags(route, data),
		html: renderToString(<StrictMode><App route={route} data={data} /></StrictMode>),
		data: pageDataTag(data),
	};
};
