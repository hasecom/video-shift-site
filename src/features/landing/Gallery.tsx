import { useDict, useLang } from '@/i18n';
import { STORE_SHOT_COUNT, asset } from '@/site';
import { SectionHead } from './SectionHead';

/**
 * App Store 用の画像を横一列に並べ、指で送って見る。画像は public/assets/store/{ja,en}/01.webp から。
 * site.ts の STORE_SHOT_COUNT が 0 のあいだは、欄ごと出さない
 */
export const Gallery = () => {
	const lang = useLang();
	const t = useDict().gallery;
	if (STORE_SHOT_COUNT === 0) return null;
	const shots = Array.from({ length: STORE_SHOT_COUNT }, (_, i) => i + 1);
	return (
		<section aria-labelledby="screens" className="reel">
			<div className="wrap"><SectionHead id="screens" title={t.title}>{t.lead}</SectionHead></div>
			<ol className="reel-track">
				{shots.map((n) => (
					<li key={n}>
						<figure>
							<img src={asset(`store/${lang}/${String(n).padStart(2, '0')}.webp`)} alt="" width="360" height="780" loading="lazy" />
							{t.captions[n - 1] && <figcaption>{t.captions[n - 1]}</figcaption>}
						</figure>
					</li>
				))}
			</ol>
		</section>
	);
};
