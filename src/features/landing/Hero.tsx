import { Fragment } from 'react';
import { useDict } from '@/i18n';
import { StoreBadge } from '@/components/StoreBadge';
import { TopBar } from '@/components/TopBar';
import { SOURCE_FORMATS } from './formatNames';
import { Shifter } from './Shifter';

/** 最初の画面: 左に見出し・説明・App Store のバッジ、右に上下がずれた円。下に、形式の名前が流れる帯 */
export const Hero = () => {
	const t = useDict();
	return (
		<header className="hero">
			<div className="wrap bar"><TopBar page="home" /></div>
			<div className="wrap hero-body">
				<div className="hero-text">
					{/* 句の途中で折り返さないよう、句ごとに span にする(CSS で inline-block) */}
					<h1>{t.hero.title.map((phrase, i) => (
						<Fragment key={phrase}>{i > 0 && t.hero.titleJoiner}<span>{phrase}</span></Fragment>
					))}</h1>
					<p className="lead">{t.hero.lead}</p>
					<div className="get"><StoreBadge /><span>{t.hero.availability}</span></div>
					<ul className="hero-points">{t.hero.points.map((p) => <li key={p}>{p}</li>)}</ul>
				</div>
				<Shifter label={t.hero.artLabel} />
			</div>
			{/* 同じ並びを2回置いて、切れ目なく流す(飾り。形式の一覧は下の「対応している形式」にある) */}
			<div className="ticker" aria-hidden="true">
				<div className="ticker-track">
					{[0, 1].map((n) => (
						<ul key={n}>{SOURCE_FORMATS.map((f, i) => <li key={f} className={i % 2 ? 'alt' : ''}>{f}</li>)}</ul>
					))}
				</div>
			</div>
		</header>
	);
};
