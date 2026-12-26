/** サイト全体で使う値。URL や ID はここだけで持つ */

export type Lang = 'ja' | 'en';
export const LANGS: Lang[] = ['ja', 'en'];

export const APP_NAME = 'Video Shift';
export const SITE_URL = 'https://videoshift.hasethblog.com';

/** haseth-api(CMS)でこのアプリを指す名前。ヘルプ・お問い合わせで同じものを使う */
export const SERVICE = 'videoshift';

/** App Store の ID(`id` から始まる)。公開するまでは null で、バッジの代わりに「近日公開」が出る */
const APP_STORE_ID: string | null = null;

/** 日本語は日本のストア、英語は国を付けず、見る人の国のストアを開く。公開前は null */
export const appStoreUrl = (lang: Lang) => (APP_STORE_ID === null
	? null
	: lang === 'ja' ? `https://apps.apple.com/jp/app/${APP_STORE_ID}` : `https://apps.apple.com/app/${APP_STORE_ID}`);

/**
 * App Store 用の画像の枚数(public/assets/store/{ja,en}/01.webp から)。
 * 0 のあいだは「画面」の欄を出さない。画像を置いたら枚数を入れ、i18n の gallery.captions を同じ数にする
 */
export const STORE_SHOT_COUNT = 0;

/** お問い合わせはこのサイトに置かず、it.hasethblog.com のフォームへ(静的なサイトは問い合わせ API のキーを隠して持てない) */
export const contactUrl = (lang: Lang) => `https://it.hasethblog.com/${lang}/contact?topic=${SERVICE}`;

/** 日本語はルート、英語は /en/ の下に置く */
const base = (lang: Lang) => (lang === 'ja' ? '/' : `/${lang}/`);

/** このサイトの中のパス */
export const paths = {
	home: (lang: Lang) => base(lang),
	help: (lang: Lang) => `${base(lang)}help/`,
	/** ヘルプの1記事 */
	article: (lang: Lang, category: string, article: string) => `${paths.help(lang)}${category}/${article}/`,
	privacy: (lang: Lang) => `${base(lang)}privacy/`,
	terms: (lang: Lang) => `${base(lang)}terms/`,
};

/** 本番の haseth-api。ビルド時はここから読む */
export const API_URL = 'https://api.hasethblog.com';

/**
 * ヘルプを読む haseth-api(プライバシーポリシーと利用規約はこのサイトの docs/ に持つ)。
 * 手元(localhost や LAN の IP)で開いたときは、同じホストで動かしているローカルの API(:8091)を読む
 */
export const helpApiBase = (hostname: string) => {
	const local = ['localhost', '127.0.0.1'].includes(hostname) || /^(192\.168|10)\./.test(hostname);
	return local ? `http://${hostname}:8091` : API_URL;
};
