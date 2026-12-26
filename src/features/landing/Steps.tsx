import { useDict } from '@/i18n';
import { SectionHead } from './SectionHead';

/** 使い方の3歩 */
export const Steps = () => {
	const t = useDict().steps;
	return (
		<section aria-labelledby="steps">
			<SectionHead id="steps" title={t.title}>{t.lead}</SectionHead>
			<ol className="steps">
				{t.items.map((s, i) => (
					<li key={s.title}>
						<span className="step-no" aria-hidden="true">{i + 1}</span>
						<h3>{s.title}</h3>
						<p>{s.body}</p>
					</li>
				))}
			</ol>
		</section>
	);
};
