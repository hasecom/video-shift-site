import { use, useEffect, useState } from 'react';
import { useDict, useLang } from '@/i18n';
import { TopBar } from '@/components/TopBar';
import { Footer } from '@/components/Footer';
import { Markdown } from '@/features/help/MarkdownView';
import { PageDataContext } from '@/pageData';
import { helpApiBase, type Lang } from '@/site';
import { fetchFixedPage, type LegalKind } from './api';
import privacyJa from '../../../docs/privacy-policy.ja.md?raw';
import privacyEn from '../../../docs/privacy-policy.en.md?raw';
import termsJa from '../../../docs/terms.ja.md?raw';
import termsEn from '../../../docs/terms.en.md?raw';

/**
 * このサイトに入れてある本文(docs/)。CMS「固定ページ」に同じ名前のページがあればそちらを出し、
 * 無い・読めないときはこれを出す。App Store に届けた URL が、API の具合で空にならないようにするため。
 * **CMS で直したら、docs/ も同じ内容にしておく**(読めないときに古いものが出ないように)
 */
const DOCS: Record<LegalKind, Record<Lang, string>> = {
	privacy: { ja: privacyJa, en: privacyEn },
	terms: { ja: termsJa, en: termsEn },
};

const LegalPage = ({ kind }: { kind: LegalKind }) => {
	const lang = useLang();
	const t = useDict();
	// まず HTML に入っているもの(ビルド時に CMS から読めたもの)、無ければ docs/ の本文
	const initial = use(PageDataContext).fixed;
	const [page, setPage] = useState(initial ?? { title: t.common[kind], body: DOCS[kind][lang], updated_at: null });

	useEffect(() => {
		const ctrl = new AbortController();
		// 読めなくても、出しているものはそのまま残す
		fetchFixedPage(kind, lang, helpApiBase(location.hostname), ctrl.signal).then(setPage).catch(() => {});
		return () => ctrl.abort();
	}, [kind, lang]);

	return (
		<>
			<header className="wrap bar"><TopBar page={kind} /></header>
			<main className="wrap help-doc">
				<article className="fixed-page">
					<div className="help-head"><h1>{page.title}</h1></div>
					<div className="help-body fixed-body"><Markdown source={page.body} heading="h2" /></div>
				</article>
			</main>
			<Footer page={kind} />
		</>
	);
};

export const PrivacyPage = () => <LegalPage kind="privacy" />;
export const TermsPage = () => <LegalPage kind="terms" />;
