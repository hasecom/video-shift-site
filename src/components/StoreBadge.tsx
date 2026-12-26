import { useDict, useLang } from '@/i18n';
import { appStoreUrl, asset } from '@/site';

/**
 * App Store のバッジ。Apple の配布物(public/assets/app-store-*.svg)をそのまま使い、手を加えない。
 * 公開前(site.ts の APP_STORE_ID が null)は、リンクのない「近日公開」を出す
 */
export const StoreBadge = ({ className = 'store' }: { className?: string }) => {
	const lang = useLang();
	const t = useDict();
	const url = appStoreUrl(lang);
	if (url === null) return <span className={`${className} soon`}>{t.common.comingSoon}</span>;
	return (
		<a className={className} href={url}>
			<img src={asset(`app-store-${lang}.svg`)} alt={t.common.storeBadgeAlt} width="150" height="50" />
		</a>
	);
};
