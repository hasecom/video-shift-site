import { useDict } from '@/i18n';
import { Icon } from '@/components/Icon';
import { SectionHead } from './SectionHead';
import { SOURCE_FORMATS } from './formatNames';

/** 対応している形式: 上の板に読み込める動画、下の板に変換後の形式(アプリの「上が変換前、下が変換後」と同じ) */
export const Formats = () => {
	const t = useDict().formats;
	return (
		<section aria-labelledby="formats">
			<SectionHead id="formats" title={t.title}>{t.lead}</SectionHead>
			<div className="formats">
				<div className="fmt-slab top">
					<h3>{t.fromTitle}</h3>
					<ul className="chips">{SOURCE_FORMATS.map((f) => <li key={f}>{f}</li>)}</ul>
				</div>
				<div className="fmt-slab bottom">
					<h3>{t.toTitle}</h3>
					{t.to.map((g) => (
						<div className="fmt-group" key={g.title}>
							<h4><Icon name={g.icon} />{g.title}</h4>
							<ul className="chips">{g.items.map((f) => <li key={f}>{f}</li>)}</ul>
						</div>
					))}
				</div>
			</div>
			<ul className="fmt-notes">{t.notes.map((n) => <li key={n}>{n}</li>)}</ul>
		</section>
	);
};
