import type { Dict } from './types';

export const ja: Dict = {
	langName: '日本語',
	meta: {
		home: {
			title: 'Video Shift — どんな動画も、好きな形式に',
			description: 'Video Shift は、動画をまとめて別の形式に変換する iPhone アプリです。MP4・MOV・MKV・AVI・WMV・FLV・WebM・GIF・MP3 など。変換はすべて iPhone の中で行い、動画を外に送りません。',
		},
		help: {
			title: 'ヘルプ — Video Shift',
			description: 'Video Shift の使い方。動画の選び方、形式と保存先、まとめて変換、元のファイルとゴミ箱、履歴、購入について。',
		},
		privacy: {
			title: 'プライバシーポリシー — Video Shift',
			description: 'Video Shift での情報の取り扱い。変換はすべて iPhone の中で行い、動画も利用状況も外に送りません。',
		},
		terms: {
			title: '利用規約 — Video Shift',
			description: 'Video Shift の利用規約。利用の条件、購入、元のファイルの扱い、免責について。',
		},
	},
	common: {
		help: 'ヘルプ',
		privacy: 'プライバシーポリシー',
		terms: '利用規約',
		contact: 'お問い合わせ',
		storeBadgeAlt: 'App Store からダウンロード',
		comingSoon: 'App Store で近日公開',
		footnote: 'iPhone 用・iOS 18 以上 · 開発: hasecom',
	},
	hero: {
		title: ['どんな動画も、', '好きな形式に。'],
		titleJoiner: '',
		lead: 'Video Shift は、動画を別の形式に変換する iPhone アプリです。古いビデオカメラの動画も、パソコンから持ってきた動画も、何本でもまとめて。変換はすべて iPhone の中で行います。',
		availability: 'iPhone 用・3本まで無料',
		points: ['何本でもまとめて変換', '動画を外に送らない', '月額料金なし'],
		artLabel: '上の半円に変換前、下の半円に変換後の形式が入り、組み合わせが次々に入れ替わる絵',
	},
	steps: {
		title: '選んで、決めて、変換',
		lead: '難しい設定はありません。迷ったら、そのまま MP4 で。',
		items: [
			{ title: '動画を選ぶ', body: '「ファイル」・写真・フォルダごと。iCloud Drive や外付けのドライブにある動画も選べます。' },
			{ title: '形式を決める', body: '変換後の形式と保存先を選びます。おすすめは、ほとんどの機器で再生できる MP4 です。' },
			{ title: 'まとめて変換', body: '上から順に変換します。終わったら、保存先をアプリの中でそのまま開けます。' },
		],
	},
	features: {
		title: '変換だけを、ていねいに',
		lead: 'できることを増やすより、変換で困らないことを大事にしました。',
		items: [
			{
				id: 'batch', art: 'batch', kicker: 'まとめて',
				title: '何本でも、一度に',
				body: '形式の違う動画が混ざっていても、そのまま一緒に選べます。フォルダを選べば、中の動画をまとめて一覧に入れます。',
				points: ['中身を作り直さずに済む動画は、画質そのまま・短時間で変換', '変換後のおおよその大きさを、始める前に表示', '画質・解像度・音声なしを選べます'],
			},
			{
				id: 'background', art: 'background', kicker: '待たせない',
				title: 'ほかのアプリを使っていても続く',
				body: '長い動画の変換中に、画面を開いたままにする必要はありません。進み具合はロック画面にも出ます。',
				points: ['失敗した動画・キャンセルした動画だけを、あとから再試行', '保存だけに失敗したときは、変換をやり直さず保存から'],
				note: 'ほかのアプリの使用中も続けられるのは iOS 26 以降です。それより前の iOS では、変換が終わるまでアプリを開いたままにしてください。',
			},
			{
				id: 'keep', art: 'keep', kicker: '失わない',
				title: '元の動画は、消しません',
				body: '変換後に元のファイルを片付けたいときも、アプリの中のゴミ箱へ移すだけ。いつでも元の場所に戻せます。',
				points: ['ゴミ箱に移すのは、iPhone の中にあるファイルだけ。iCloud・ネットワーク・写真の動画は必ず残します', '変換後が元とそろっていると確かめられたときだけ移します', '履歴から、変換した動画がどこにあるかを追えます', '同じ名前のファイルがあっても上書きせず、番号を付けて保存'],
			},
			{
				id: 'device', art: 'device', kicker: '外に出さない',
				title: '変換は、iPhone の中だけで',
				body: '動画をサーバーに送って変換するアプリではありません。通信が無い場所でも変換でき、家族の動画も仕事の動画も、手元から出ません。',
				points: ['アカウントの登録なし', '広告なし・利用状況の収集なし', '通信するのは、App Store での購入の確認だけ'],
			},
		],
		art: {
			selected: '3本の動画', convertTo: '変換後の形式', lossless: '無劣化で変換', convertAll: '3本をまとめて変換',
			lockTime: '9:41', converting: '動画を変換中', progress: '3本中2本目', continues: 'ほかのアプリの使用中も変換は続きます。',
			history: '履歴', trash: 'ゴミ箱', restore: '復元', savedIn: 'このiPhone内 › Video Shift', retry: '1本を再試行',
			onDevice: 'この iPhone の中で変換', sent: '外に送る動画', sentValue: '0本', account: 'アカウント', accountValue: '不要', ads: '広告', adsValue: 'なし',
		},
	},
	formats: {
		title: '対応している形式',
		lead: '読み込める形式から、変換後の形式へ。組み合わせは自由です。',
		fromTitle: '読み込める動画',
		toTitle: '変換後の形式',
		to: [
			{ icon: 'film', title: '動画', items: ['MP4', 'MP4 (HEVC)', 'MOV', 'M4V', 'MKV', 'WebM', 'AVI', 'WMV', 'FLV', '3GP', 'MPG', 'TS', 'MTS'] },
			{ icon: 'waveform', title: '音声だけを取り出す', items: ['MP3', 'M4A', 'WAV', 'FLAC'] },
			{ icon: 'photo', title: '動く画像', items: ['GIF'] },
		],
		notes: [
			'WebM は VP8・VP9、AVI は Motion JPEG も選べます。MOV の ProRes は、対応している iPhone でだけ選べます。',
			'AVI・WMV・WebM・MPG などへの変換は、iPhone の部品だけでは作れないため、時間がかかります。',
			'著作権保護（DRM）された動画は変換できません。',
		],
	},
	gallery: { title: '画面', lead: 'App Store に載せている画面です。横にスワイプして見られます。', captions: [] },
	pricing: {
		title: '3本まで無料。あとは一度だけ',
		lead: 'まず自分の動画で、ちゃんと変換できるかを確かめてください。無料のあいだも、使える機能は同じです。',
		free: { name: '無料', price: '¥0', tagline: '3本まで変換できます', items: ['すべての形式・すべての機能', '数えるのは、変換できた動画だけ', '失敗・キャンセルした分は数えません'] },
		paid: { name: '本数無制限', price: '¥500', note: '買い切り', tagline: '一度のお支払いで、ずっと', items: ['本数の制限なく変換', '月額料金はありません', '同じ Apple Account なら、機種変更後も使えます'] },
		footnote: '金額は日本の App Store のものです。国や地域によって異なります（米国は $6.99）。',
		cta: 'まずは無料で3本',
	},
	limits: {
		title: 'できないこと',
		lead: '入れる前に、知っておいてほしいことです。',
		items: [
			{ title: '動画のダウンロードはできません', body: 'Web サイトや動画サービスから動画を保存する機能はありません。手元にある動画を変換するためのアプリです。' },
			{ title: '保護された動画は変換できません', body: '購入・レンタルした映画など、著作権保護（DRM）された動画は読み込めません。' },
			{ title: '編集はできません', body: '切り取り・結合・字幕の追加などの編集機能はありません。形式・画質・解像度・音声の有無だけを変えます。' },
			{ title: 'iPhone 専用です', body: 'iOS 18 以上の iPhone で使えます。iPad・Mac 用ではありません。' },
		],
	},
	help: {
		title: 'ヘルプ',
		lead: 'Video Shift の使い方をまとめています。探している記事が見つからないときは、お問い合わせください。',
		searchLabel: 'ヘルプを探す',
		searchPlaceholder: '例: 保存先、ゴミ箱、GIF',
		tocLabel: 'カテゴリ',
		backToTop: 'Video Shift のトップへ',
		failed: 'ヘルプを読み込めませんでした。少し待ってから、ページを開き直してください。',
		preparing: 'ヘルプは準備中です。お困りのことがあれば、お問い合わせください。',
		none: (q) => `「${q}」に当たる記事はありません。言い方を変えて探すか、お問い合わせください。`,
		count: (n) => `${n}件`,
		articleTitle: (title) => `${title} — Video Shift ヘルプ`,
		crumbsLabel: '現在の場所',
		more: (category) => `「${category}」のほかの記事`,
		missing: 'この記事は見つかりませんでした。上の「ヘルプ」から探すか、お問い合わせください。',
	},
};
