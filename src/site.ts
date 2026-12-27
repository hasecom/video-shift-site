/** サイト全体で使う値。URL や ID はここだけで持つ */

export type Lang = 'ja' | 'en';
export const LANGS: Lang[] = ['ja', 'en'];

export const APP_NAME = 'Video Shift';

/**
 * サイトを置く場所(サブパス)。前後に / が付く('/video-shift-site/'。独自ドメインなら '/')。
 * 値は vite.config.ts の base だけで持ち、ここでは受け取るだけ
 */
export const BASE = import.meta.env.BASE_URL;

/** サイトのトップの URL(末尾の / なし)。canonical・OGP・sitemap に使う */
export const SITE_URL = 'https://hasecom.github.io' + BASE.replace(/\/$/, '');

/** public/ に置いたもの(アイコン・バッジなど)の URL。サブパスを付けるので、部品に '/assets/…' と直接書かない */
export const asset = (path: string) => `${BASE}assets/${path}`;

/** haseth-api(CMS)でこのアプリを指す名前。ヘルプ・お問い合わせで同じものを使う */
export const SERVICE = 'videoshift';

/** App Store の ID(`id` から始まる)。null にすると、バッジの代わりに「近日公開」が出る */
const APP_STORE_ID: string | null = 'id6852315398';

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

/**
 * サイトの中のパス(サブパスを含まない。'/help/' など)。ページを書き出す場所と、SITE_URL に続けて URL を作るときに使う。
 * リンクの href には使わない(サブパスが付かない)。href は下の paths
 */
export const routePaths = {
	home: (lang: Lang) => base(lang),
	help: (lang: Lang) => `${base(lang)}help/`,
	/** ヘルプの1記事 */
	article: (lang: Lang, category: string, article: string) => `${base(lang)}help/${category}/${article}/`,
	privacy: (lang: Lang) => `${base(lang)}privacy/`,
	terms: (lang: Lang) => `${base(lang)}terms/`,
};

/** サブパスを付けて、リンクの href にする */
const href = (path: string) => BASE.replace(/\/$/, '') + path;

/** このサイトの中のリンク先(サブパス付き)。部品に '/help/' と直接書かない */
export const paths = {
	home: (lang: Lang) => href(routePaths.home(lang)),
	help: (lang: Lang) => href(routePaths.help(lang)),
	article: (lang: Lang, category: string, article: string) => href(routePaths.article(lang, category, article)),
	privacy: (lang: Lang) => href(routePaths.privacy(lang)),
	terms: (lang: Lang) => href(routePaths.terms(lang)),
};

/** 本番の haseth-api。ビルド時はここから読む */
export const API_URL = 'https://api.hasethblog.com';

/**
 * ヘルプと固定ページ(プライバシーポリシー・利用規約)を読む haseth-api。
 * 手元(localhost や LAN の IP)で開いたときは、同じホストで動かしているローカルの API(:8091)を読む
 */
export const helpApiBase = (hostname: string) => {
	const local = ['localhost', '127.0.0.1'].includes(hostname) || /^(192\.168|10)\./.test(hostname);
	return local ? `http://${hostname}:8091` : API_URL;
};
