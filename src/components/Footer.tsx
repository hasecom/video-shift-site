import { useDict, useLang } from '@/i18n';
import { contactUrl, paths } from '@/site';
import type { PageKind } from '@/routes';
import { StoreBadge } from './StoreBadge';

/** 一番下。トップにはバッジ、ほかのページにはトップへ戻るリンクを出す。ヘルプ・プライバシーポリシー・利用規約・お問い合わせはどのページにも */
export const Footer = ({ page }: { page: PageKind }) => {
	const lang = useLang();
	const t = useDict();
	return (
		<footer>
			<div className="wrap">
				{page === 'home' && <StoreBadge className="store store-foot" />}
				<nav aria-label="Links">
					{page !== 'home' && <a href={paths.home(lang)}>{t.help.backToTop}</a>}
					{page !== 'help' && <a href={paths.help(lang)}>{t.common.help}</a>}
					{page !== 'privacy' && <a href={paths.privacy(lang)}>{t.common.privacy}</a>}
					{page !== 'terms' && <a href={paths.terms(lang)}>{t.common.terms}</a>}
					<a href={contactUrl(lang)}>{t.common.contact}</a>
				</nav>
				<p style={{ margin: 0 }}>{t.common.footnote}</p>
			</div>
		</footer>
	);
};
