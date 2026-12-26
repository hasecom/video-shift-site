# CLAUDE.md

Video Shift(iOS アプリ。`~/development/xcode/VideoShift`)の紹介サイト。`https://hasecom.github.io/video-shift-site/`(GitHub Pages の標準の URL。公文書ビューアのサイトと同じ形)。日本語と英語。リポジトリは `hasecom/video-shift-site`。
lensfile-site を写して作った。ヘルプの作り・プリレンダー・テストは同じなので、迷ったら lensfile-site を見る。

## 構成

Vite + React 19 + TypeScript。ビルド時に全ページを HTML に書き出し(プリレンダー)、ブラウザでは動き(円の入れ替わり・ヘルプの検索・記事を最新にする)だけを付ける。サーバはない。

```
src/
  site.ts            URL・サブパス(BASE)・サービス名(videoshift)・App Store の ID・API の場所・画像の枚数(値はここだけで持つ)
  routes.ts          全ページ(パス・言語・種類)。ビルドは決まったページ(routes)とヘルプの記事ごとのページ(articleRoutes)を書き出す
  pageData.ts        ビルド時に読んだ記事を HTML に入れ、ブラウザで読み戻す
  sitemap.ts         sitemap.xml
  head.ts            ページごとの <head>(タイトル・説明・canonical・hreflang・OGP)
  App.tsx            ページの種類 → 部品
  main.tsx           ブラウザの入口
  entry-server.tsx   ビルド時の入口(scripts/prerender.js から呼ぶ)
  style.css          見た目はすべてここ(素の CSS)
  i18n/              文言。ja.ts・en.ts(型は types.ts の Dict)。部品は useDict() で受け取る
  components/        どのページにも出るもの(上の帯・一番下・App Store のバッジ・アイコン)
  features/landing/  トップ。LandingPage.tsx が欄の順番を決める。Shifter(円)・FeatureArt(絵)・formatNames.ts(形式の名前)
  features/help/     ヘルプ。haseth-api の公開 API を読む(api.ts)、本文の Markdown(markdown.ts)、検索(search.ts)
  features/legal/    プライバシーポリシー(/privacy/)と利用規約(/terms/)。CMS の固定ページを読み、無ければ docs/ の Markdown を出す
public/              そのまま出すもの(アイコン・OGP の絵・App Store のバッジ・App Store 用の画像)
scripts/prerender.js routes.ts のページとヘルプの記事ごとのページを dist/{path}index.html に書き出す
docs/                プライバシーポリシーと利用規約の本文、CMS に最初に入れるヘルプの原稿、OGP の絵の元
```

## 書くこと・書かないこと

- **機能・制限・料金は、アプリ(`~/development/xcode/VideoShift/CLAUDE.md` とコード)に合わせる。** できないことを書かない。アプリを変えたら、`src/i18n/ja.ts`・`en.ts` と docs/ の原稿も合わせる
- **対応形式**は、変換後は `Engine/Formats/*.c` にあるもの、読み込みは `features/landing/formatNames.ts`(見本で確かめているもの)だけ
- **動画のダウンロード機能は無い。** あるように読める書き方をしない(「できないこと」の欄に明記してある)
- 「iPhone の中だけで変換・外に送らない」は、アプリが通信しない(App Store の購入だけ)ことが前提。アプリに通信を足したら、ここと プライバシーポリシーを直す
- 背面での継続は iOS 26 以降だけ。断り書きを外さない
- 料金は日本 ¥500、米国 $6.99(ほかの国は App Store の表示)。変えたら `pricing` と `footnote` を直す
- 「個人が開発した」という言い方はしない

## 直すとき

- **文言**は `src/i18n/ja.ts`・`en.ts` をそろえて直す(型が同じなので、片方だけだと型チェックで落ちる)。部品に文言を直接書かない(形式の名前だけは言語によらないので `formatNames.ts`)
- **見た目**は `src/style.css`。色はアプリの Assets(Paper・LogoTop・LogoBottom…)と同じ値を `:root` に持つ。主役は「上下がずれた形」(上のオレンジが変換前、下の青緑が変換後)
- 形式の名前の書体は Archivo(幅 125・太さ 900。アプリの formatName と同じ見え方)、本文は Zen Kaku Gothic New。どちらも `index.html` で Google Fonts から読む
- **サブパス**(`/video-shift-site/`)は `vite.config.ts` の `BASE` だけで持つ。リンクは `paths`、画像は `asset()` を通し、部品に `/help/` や `/assets/…` を直接書かない。`routes.ts` の `path` と `routePaths` はサブパスを含まない(書き出す場所と canonical 用)。docs/ の Markdown からサイト内へリンクするときは `https://` から書く
- **README は見に来た人への紹介だけにする**(公開リポジトリなので、作業の手順や内部の事情は書かない。利用者が決めた。2026-12-26)。作る側の覚え書きはこのファイルに書く
- **ページを足す**: `routes.ts` に足し、`App.tsx` の `PAGES` と `i18n/types.ts` の `meta` を足す
- **「できること」の絵**(`FeatureArt.tsx`)は、アプリの画面を HTML と CSS で描いた見本。アプリの見た目・文言を変えたら合わせる。絵の中の文字は `features.art`(英語はアプリの英語の文言と同じにする)
- **App Store 用の画像**を置くと「画面」の欄が出る。手順は下の「公開」
- **App Store のバッジ**: アプリを公開したら `site.ts` の `APP_STORE_ID` を入れる。null のあいだは「App Store で近日公開」(リンクなし)。バッジは Apple の配布物そのまま(`public/assets/app-store-{ja,en}.svg`)。色や形を変えない
- **お問い合わせ**はこのサイトに置かず、it.hasethblog.com のフォームへリンクする(`site.ts` の `contactUrl`)
- **ヘルプ**の記事は haseth-api で持ち、CMS「アプリのヘルプ」(アプリ: Video Shift = サービス `videoshift`)か MCP(`*_app_help_*`)で直す。サイトのコードは変えない
  - 公開 API: `GET https://api.hasethblog.com/api/public/app-help/videoshift?lang_code=ja|en`
  - 1記事1ページ(`/help/{カテゴリ}/{記事}/`)。slug を変えると URL が変わる
  - CMS に記事が1件も無いあいだは、`docs/videoshift-help.json`(最初に入れる原稿)をビルド時に HTML に入れて出す(`features/help/bundled.ts`)。CMS に記事が入れば、そちらだけが出る。API が読めないとビルドは止まる
  - カテゴリのアイコンは SF Symbols の名前。`components/Icon.tsx` に絵があるものだけ出る(無ければ点)
- **プライバシーポリシーと利用規約**は、このサイトの中のページ(`/privacy/`・`/terms/`)で出す。本文は CMS「固定ページ」(サービス `videoshift`・ページ名 `privacy` / `terms`・日本語/英語・公開)で直せる
  - 公開 API: `GET https://api.hasethblog.com/api/public/fixed-pages/videoshift/{privacy|terms}?lang_code=ja|en`
  - CMS に無い・読めないときは `docs/privacy-policy.{ja,en}.md`・`docs/terms.{ja,en}.md`(サイトに入れてある)を出す。**CMS で直したら docs/ も同じにする**
- 本文の Markdown で使える書式は `features/help/markdown.ts` にあるものだけ(段落・見出し `##`〜`####`・箇条書き・番号付き・1行だけの画像・**太字**・`コード`・[リンク](https://…))。表や HTML は使えない
- localhost・LAN の IP で開くと、同じホストの :8091(ローカルの haseth-api)を読む。動いていなければ、ヘルプは HTML に入っている分(dev では「読み込めませんでした」)が出る
- ブラウザから haseth-api を読むときの Origin は `https://hasecom.github.io`(公文書ビューアのサイトと同じ。haseth-api 側で許可済み)
- **OGP の絵**(`public/assets/og.png`): `docs/og.html` を Chrome で 1200×630 に撮る
  `"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless --hide-scrollbars --window-size=1200,630 --screenshot=public/assets/og.png docs/og.html`
- バージョン情報(/releases/)は、アプリを公開してから足す(lensfile-site の `features/releases/` と同じ作りにする)

## コマンド

```bash
npm run dev        # 開発サーバ(:8767)。<head> は最低限
npm run build      # 型チェック → ビルド → プリレンダー(dist/)。手元の API で試すなら VIDEOSHIFT_API_URL=http://localhost:8091
npm run preview    # dist/ を :8767 で出す(本番と同じ HTML を確かめる)
npm run lint
npm test           # vitest(Markdown・検索・ページと <head>)
```

変更のあとは `npm run lint && npm test && npm run build` を通す。

## 公開

- リポジトリは `https://github.com/hasecom/video-shift-site`(公開)。Pages の Source は「GitHub Actions」
- `main` に入ると GitHub Actions(`.github/workflows/deploy.yml`)がビルドして Pages に出す。PR ではビルドとテストだけ
- 作業は `main` からブランチを切って PR を出す
- App Store Connect に入れる URL: プライバシーポリシー `…/video-shift-site/privacy/`(英語は `/en/privacy/`)、サポート `…/help/`、マーケティングはトップ
- アプリを公開したら `src/site.ts` の `APP_STORE_ID` を入れる(「App Store で近日公開」がバッジに変わる)
- App Store 用の画像を出すとき: 720 幅の WebP を `public/assets/store/{ja,en}/01.webp…` に置き、`STORE_SHOT_COUNT` を枚数に、`gallery.captions` を同じ数にする
- CMS(haseth-api-cms)の「アプリのヘルプ」に Video Shift の選択肢が出るまでは、ヘルプは `docs/videoshift-help.json` の原稿が出る
