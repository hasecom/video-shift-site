import { useEffect, useState } from 'react';
import { PAIRS } from './formatNames';

/**
 * アプリの最初の画面と同じ絵: 円の上半分(オレンジ)に変換前、下半分(青緑)に変換後の形式。
 * 上下は横にずれていて、ぴったり重なるたびに組み合わせが入れ替わる。動きを減らす設定では、ずれたまま止める
 */
export const Shifter = ({ label }: { label: string }) => {
	const [index, setIndex] = useState(0);
	const [joined, setJoined] = useState(false);

	useEffect(() => {
		if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
		let timer = 0;
		const loop = () => {
			timer = window.setTimeout(() => {
				setJoined(true);
				timer = window.setTimeout(() => {
					setIndex((i) => (i + 1) % PAIRS.length);
					setJoined(false);
					loop();
				}, 420);
			}, 1700);
		};
		loop();
		return () => clearTimeout(timer);
	}, []);

	const [from, to] = PAIRS[index];
	return (
		<div className={`shifter${joined ? ' is-joined' : ''}`} role="img" aria-label={label}>
			<div className="half top"><span>{from}</span></div>
			<div className="half bottom"><span>{to}</span></div>
		</div>
	);
};
