import { useDict } from '@/i18n';
import { StoreBadge } from '@/components/StoreBadge';
import { SectionHead } from './SectionHead';

/** 料金: 無料の札と、買い切りの札。機能の差は無いので、比べる表は置かない */
export const Pricing = () => {
	const t = useDict().pricing;
	return (
		<section aria-labelledby="pricing">
			<SectionHead id="pricing" title={t.title}>{t.lead}</SectionHead>
			<div className="plans">
				<article className="plan free">
					<h3>{t.free.name}</h3>
					<p className="price">{t.free.price}</p>
					<p className="plan-tagline">{t.free.tagline}</p>
					<ul>{t.free.items.map((item) => <li key={item}>{item}</li>)}</ul>
				</article>
				<article className="plan paid">
					<h3>{t.paid.name}</h3>
					<p className="price">{t.paid.price}<small>{t.paid.note}</small></p>
					<p className="plan-tagline">{t.paid.tagline}</p>
					<ul>{t.paid.items.map((item) => <li key={item}>{item}</li>)}</ul>
				</article>
			</div>
			<p className="plans-note">{t.footnote}</p>
			<div className="plans-get">
				<p>{t.cta}</p>
				<StoreBadge />
			</div>
		</section>
	);
};
