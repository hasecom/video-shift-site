import { useDict, useLang } from '@/i18n';
import { TopBar } from '@/components/TopBar';
import { Footer } from '@/components/Footer';
import { Markdown } from '@/features/help/MarkdownView';
import type { Lang } from '@/site';
import privacyJa from '../../../docs/privacy-policy.ja.md?raw';
import privacyEn from '../../../docs/privacy-policy.en.md?raw';
import termsJa from '../../../docs/terms.ja.md?raw';
import termsEn from '../../../docs/terms.en.md?raw';

type Kind = 'privacy' | 'terms';

/**
 * 本文はこのサイトの docs/ に持つ(CMS からは読まない)。App Store に届けた URL の中身が、
 * ほかのサーバの具合で読めなくなったり、知らないうちに変わったりしないようにするため。
 * 直すときは docs/ の Markdown を直して出し直す(制定日・改定日も本文の末尾に書く)
 */
const DOCS: Record<Kind, Record<Lang, string>> = {
	privacy: { ja: privacyJa, en: privacyEn },
	terms: { ja: termsJa, en: termsEn },
};

const LegalPage = ({ kind }: { kind: Kind }) => {
	const lang = useLang();
	const t = useDict();
	return (
		<>
			<header className="wrap bar"><TopBar page={kind} /></header>
			<main className="wrap help-doc">
				<article className="fixed-page">
					<div className="help-head"><h1>{t.common[kind]}</h1></div>
					<div className="help-body fixed-body"><Markdown source={DOCS[kind][lang]} heading="h2" /></div>
				</article>
			</main>
			<Footer page={kind} />
		</>
	);
};

export const PrivacyPage = () => <LegalPage kind="privacy" />;
export const TermsPage = () => <LegalPage kind="terms" />;
