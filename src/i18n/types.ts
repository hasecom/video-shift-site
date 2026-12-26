import type { IconName } from '@/components/Icon';

type Meta = { title: string; description: string };

/** 「できること」の欄で、文の横に描く絵(features/landing/FeatureArt.tsx) */
export type ArtName = 'batch' | 'background' | 'keep' | 'device';

/**
 * 言語ごとの文言。ページの部品は文言を持たず、ここから受け取る。
 * 文言を直すときは ja.ts・en.ts をそろえて直す(型が同じなので、片方だけだとビルドが落ちる)
 */
export type Dict = {
	/** <html lang> とページの言語切り替えの表示 */
	langName: string;
	meta: { home: Meta; help: Meta; privacy: Meta; terms: Meta };
	common: {
		help: string;
		privacy: string;
		terms: string;
		contact: string;
		storeBadgeAlt: string;
		/** 公開前に、App Store のバッジの代わりに出す */
		comingSoon: string;
		/** 一番下の行(対応機種・開発者) */
		footnote: string;
	};
	hero: {
		/** 1句ずつ行を変えるので、句ごとに分ける */
		title: string[];
		/** 句のあいだに入れる文字(英語は空白) */
		titleJoiner: string;
		lead: string;
		availability: string;
		/** 見出しの下の3つの要点 */
		points: string[];
		/** 円の絵の読み上げ(絵そのものは飾り) */
		artLabel: string;
	};
	steps: {
		title: string;
		lead: string;
		items: { title: string; body: string }[];
	};
	features: {
		title: string;
		lead: string;
		/** id は URL の #f-{id}(英数字とハイフン) */
		items: { id: string; art: ArtName; kicker: string; title: string; body: string; points: string[]; note?: string }[];
		/** 絵の中の文字 */
		art: {
			selected: string; convertTo: string; lossless: string; convertAll: string;
			lockTime: string; converting: string; progress: string; continues: string;
			history: string; trash: string; restore: string; savedIn: string; retry: string;
			onDevice: string; sent: string; sentValue: string; account: string; accountValue: string; ads: string; adsValue: string;
		};
	};
	formats: {
		title: string;
		lead: string;
		fromTitle: string;
		toTitle: string;
		/** 変換後の形式。分類ごと */
		to: { icon: IconName; title: string; items: string[] }[];
		notes: string[];
	};
	/** App Store 用の画像。site.ts の STORE_SHOT_COUNT が 0 のあいだは出ない */
	gallery: { title: string; lead: string; captions: string[] };
	pricing: {
		title: string;
		lead: string;
		free: { name: string; price: string; tagline: string; items: string[] };
		paid: { name: string; price: string; note: string; tagline: string; items: string[] };
		/** 金額についての断り書き */
		footnote: string;
		cta: string;
	};
	/** できないこと・知っておいてほしいこと */
	limits: { title: string; lead: string; items: { title: string; body: string }[] };
	help: {
		title: string;
		lead: string;
		searchLabel: string;
		searchPlaceholder: string;
		tocLabel: string;
		backToTop: string;
		failed: string;
		/** 公開している記事がまだ1件も無いとき。後ろにお問い合わせへのリンクが付く */
		preparing: string;
		none: (query: string) => string;
		count: (n: number) => string;
		/** 記事のページの <title> */
		articleTitle: (title: string) => string;
		/** 記事のページの上の、ヘルプとカテゴリへ戻るリンクの読み上げ */
		crumbsLabel: string;
		/** 同じカテゴリのほかの記事の見出し */
		more: (category: string) => string;
		/** 記事が見つからないとき。後ろにお問い合わせへのリンクが付く */
		missing: string;
	};
};
