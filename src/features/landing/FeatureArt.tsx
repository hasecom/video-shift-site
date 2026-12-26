import type { CSSProperties } from 'react';
import { useDict } from '@/i18n';
import type { ArtName } from '@/i18n/types';
import { asset } from '@/site';

/** 進み具合の棒。先端だけオレンジ(変換前)が残り、進んだところが青緑(変換後)になる。アプリの ShiftBar と同じ */
const Bar = ({ value }: { value: number }) => <span className="art-bar" style={{ '--v': value } as CSSProperties} />;

/** 上の板(変換前)と下の板(変換後)。アプリの一覧のいちばん上と同じ形 */
const Slabs = () => {
	const t = useDict().features.art;
	return (
		<div className="art-slabs">
			<div className="slab top"><small>{t.selected}</small><b>FLV AVI MKV</b></div>
			<div className="slab bottom"><small>{t.convertTo}</small><b>MP4</b></div>
		</div>
	);
};

const Batch = () => {
	const t = useDict().features.art;
	return (
		<>
			<Slabs />
			<ul className="art-rows">
				<li><i>FLV</i><span>holiday_2009.flv<em>{t.lossless}</em></span></li>
				<li><i>AVI</i><span>DSCF0042.avi</span></li>
				<li><i>MKV</i><span>recital.mkv</span></li>
			</ul>
			<div className="art-button">{t.convertAll}</div>
		</>
	);
};

const Background = () => {
	const t = useDict().features.art;
	return (
		<div className="art-lock">
			<div className="art-clock">{t.lockTime}</div>
			<div className="art-live">
				<img src={asset('icon-64.png')} alt="" width="36" height="36" />
				<div><b>{t.converting}</b><small>{t.progress}</small><Bar value={0.62} /></div>
			</div>
			<p>{t.continues}</p>
		</div>
	);
};

const Keep = () => {
	const t = useDict().features.art;
	return (
		<>
			<div className="art-title">{t.history}</div>
			<ul className="art-rows art-history">
				<li><span>holiday_2009.mp4<small>{t.savedIn}</small></span></li>
				<li><span>DSCF0042.mp4<small>{t.savedIn}</small></span></li>
			</ul>
			<div className="art-title">{t.trash}</div>
			<ul className="art-rows">
				<li><i>FLV</i><span>holiday_2009.flv</span><u>{t.restore}</u></li>
				<li><i>AVI</i><span>DSCF0042.avi</span><u>{t.restore}</u></li>
			</ul>
		</>
	);
};

const Device = () => {
	const t = useDict().features.art;
	return (
		<div className="art-device">
			<div className="art-phone"><img src={asset('icon-180.png')} alt="" width="72" height="72" /><span>{t.onDevice}</span></div>
			<dl>
				<div><dt>{t.sent}</dt><dd>{t.sentValue}</dd></div>
				<div><dt>{t.account}</dt><dd>{t.accountValue}</dd></div>
				<div><dt>{t.ads}</dt><dd>{t.adsValue}</dd></div>
			</dl>
		</div>
	);
};

const ARTS = { batch: Batch, background: Background, keep: Keep, device: Device } as const;

/**
 * 「できること」の文の横に置く絵。アプリの画面を HTML と CSS で描いた見本で、写真ではない(読み上げには出さない)。
 * アプリの画面の写真に替えるときは README の「画面の写真」を見る
 */
export const FeatureArt = ({ name }: { name: ArtName }) => {
	const Art = ARTS[name];
	return <div className={`art art-${name}`} aria-hidden="true"><Art /></div>;
};
