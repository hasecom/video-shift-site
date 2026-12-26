import { createContext } from 'react';
import type { Lang } from './site';
import type { HelpCategory } from './features/help/types';
import type { FixedPage } from './features/legal/api';

/**
 * ビルド時に haseth-api から読み、HTML に入れておく記事。ない(開発サーバなど)ときはブラウザで読む。
 * help はそのページで出すものだけ(一覧は本文を空に、記事のページは自分のカテゴリだけにして、自分以外の本文を空に)
 */
export type PageData = {
	help?: HelpCategory[];
	/** プライバシーポリシー・利用規約。ビルド時に CMS から読めたときだけ入る(無ければ docs/ の本文を出す) */
	fixed?: FixedPage;
	/** 記事のページで、同じ記事がある言語 */
	langs?: Lang[];
};

export const PageDataContext = createContext<PageData>({});

const ELEMENT_ID = 'page-data';

/** 書き出した HTML に、本文と同じ記事を JSON でも入れる(hydrate で同じものを描くため)。本文の < でタグが閉じないようにする */
export const pageDataTag = (data: PageData) =>
	Object.keys(data).length === 0 ? '' : `<script type="application/json" id="${ELEMENT_ID}">${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;

export const readPageData = (): PageData => {
	const json = document.getElementById(ELEMENT_ID)?.textContent;
	return json ? (JSON.parse(json) as PageData) : {};
};
