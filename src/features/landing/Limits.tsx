import { useDict } from '@/i18n';
import { SectionHead } from './SectionHead';

/** できないこと。入れてから「違った」とならないよう、先に書いておく */
export const Limits = () => {
	const t = useDict().limits;
	return (
		<section aria-labelledby="limits">
			<SectionHead id="limits" title={t.title}>{t.lead}</SectionHead>
			<dl className="limits">
				{t.items.map((item) => (
					<div key={item.title}><dt>{item.title}</dt><dd>{item.body}</dd></div>
				))}
			</dl>
		</section>
	);
};
