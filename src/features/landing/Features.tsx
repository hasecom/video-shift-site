import { useDict } from '@/i18n';
import { SectionHead } from './SectionHead';
import { FeatureArt } from './FeatureArt';

/** できること: 絵と文を左右に並べ、1つごとに左右を入れ替える。それぞれ id="f-{id}" なので /#f-{id} で直接指せる */
export const Features = () => {
	const t = useDict().features;
	return (
		<section aria-labelledby="features">
			<SectionHead id="features" title={t.title}>{t.lead}</SectionHead>
			<div className="features">
				{t.items.map((f) => (
					<article key={f.id} id={`f-${f.id}`} className="feature">
						<FeatureArt name={f.art} />
						<div className="feature-text">
							<p className="kicker">{f.kicker}</p>
							<h3>{f.title}</h3>
							<p>{f.body}</p>
							<ul>{f.points.map((p) => <li key={p}>{p}</li>)}</ul>
							{f.note && <p className="note">{f.note}</p>}
						</div>
					</article>
				))}
			</div>
		</section>
	);
};
