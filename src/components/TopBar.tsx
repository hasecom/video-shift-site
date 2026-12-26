import { dicts, useDict, useLang } from '@/i18n';
import { APP_NAME, LANGS, asset, paths, type Lang } from '@/site';
import type { PageKind } from '@/routes';


/** 狭い画面では「JA」のように略して、帯を1段に収める。読み上げはいつも言語の名前 */
const LangLabel = ({ lang }: { lang: Lang }) => (
	<><span className="lang-name">{dicts[lang].langName}</span><abbr className="lang-code" aria-hidden="true">{lang.toUpperCase()}</abbr></>
);

type Props = {
	page: PageKind;
	/** 言語を替えたときの行き先。渡さなければ、同じ種類のページ */
	langPath?: (lang: Lang) => string;
};

/** 上の帯: ロゴ・ヘルプ・言語の切り替え。言語を替えても同じページの別の言語へ移る */
export const TopBar = ({ page, langPath = paths[page] }: Props) => {
	const lang = useLang();
	const t = useDict();
	return (
		<>
			<a className="brand" href={paths.home(lang)}><img src={asset('icon-64.png')} alt="" width="32" height="32" />{APP_NAME}</a>
			<div className="bar-end">
				<a className="bar-link" href={paths.help(lang)} aria-current={page === 'help' ? 'page' : undefined}>{t.common.help}</a>
				<nav className="lang" aria-label="Language">
					{LANGS.map((l) => (l === lang
						? <span key={l} className="lang-item" aria-current="true"><LangLabel lang={l} /></span>
						: <a key={l} href={langPath(l)} className="lang-item" hrefLang={l}><LangLabel lang={l} /></a>))}
				</nav>
			</div>
		</>
	);
};
