import type { Lang } from '@/site';
import type { HelpCategory } from './types';
import seed from '../../../docs/videoshift-help.json';

/**
 * CMS に最初に入れる原稿(docs/videoshift-help.json)を、公開 API と同じ形にする。
 * ビルド時だけ使う(entry-server.tsx)。ブラウザ用の JS には入れない
 */
export const bundledHelp = (lang: Lang): HelpCategory[] => seed
	.filter((c) => c.lang_code === lang)
	.sort((a, b) => a.sort_order - b.sort_order)
	.map((c) => ({
		slug: c.slug,
		name: c.name,
		description: null,
		icon: c.icon,
		articles: c.articles.filter((a) => a.is_published).sort((a, b) => a.sort_order - b.sort_order)
			.map((a) => ({ slug: a.slug, title: a.title, body: a.body, updated_at: null })),
	}));
