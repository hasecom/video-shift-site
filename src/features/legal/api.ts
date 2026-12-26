import { SERVICE, type Lang } from '@/site';

/** 固定ページの名前(CMS「固定ページ」の「ページ名」) */
export type LegalKind = 'privacy' | 'terms';

/** haseth-api の公開 API(GET /api/public/fixed-pages/{service}/{slug}?lang_code=)が返すもの */
export type FixedPage = {
	title: string;
	/** Markdown(CMS で書いたもの) */
	body: string;
	/** ISO 8601 */
	updated_at: string | null;
};

/** 公開しているページだけが返る。無い・公開していないときは 404 で、読めなかったものとして扱う */
export const fetchFixedPage = async (kind: LegalKind, lang: Lang, apiBase: string, signal?: AbortSignal): Promise<FixedPage> => {
	const res = await fetch(`${apiBase}/api/public/fixed-pages/${SERVICE}/${kind}?lang_code=${lang}`, {
		headers: { Accept: 'application/json' },
		signal,
	});
	if (!res.ok) throw new Error(`fixed page api: ${res.status}`);
	const { title, body, updated_at } = ((await res.json()) as { result: FixedPage }).result;
	return { title, body, updated_at };
};
