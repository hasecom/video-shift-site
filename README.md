# video-shift-site

Video Shift(iOS アプリ)の紹介ページ・ヘルプ・プライバシーポリシー・利用規約。GitHub Pages で `https://videoshift.hasethblog.com` に出す。

Vite + React + TypeScript。ビルド時に全ページを HTML に書き出す。作りは lensfile-site と同じ。構成と直し方は [CLAUDE.md](CLAUDE.md)。

```bash
npm install
npm run dev      # http://localhost:8767/
npm run build    # dist/ に書き出す
```

## ページ

| URL | 中身 |
|---|---|
| `/` ・ `/en/` | 紹介(トップ) |
| `/help/` ・ `/en/help/` | ヘルプの一覧と検索 |
| `/help/{カテゴリ}/{記事}/` ・ `/en/help/…` | ヘルプの1記事 |
| `/privacy/` ・ `/en/privacy/` | プライバシーポリシー |
| `/terms/` ・ `/en/terms/` | 利用規約 |

App Store Connect に入れる URL: プライバシーポリシーは `https://videoshift.hasethblog.com/privacy/`(英語は `/en/privacy/`)、サポートは `https://videoshift.hasethblog.com/help/`(英語は `/en/help/`)、マーケティングは `https://videoshift.hasethblog.com/`(英語は `/en/`)。

## 本文の直し方

| 直すもの | どこで |
|---|---|
| ヘルプ | CMS(manage.hasethblog.com。コードは haseth-api-cms)の「アプリのヘルプ」。アプリ: Video Shift(サービス `videoshift`)。日本語・英語それぞれに、カテゴリと記事 |
| プライバシーポリシー | このリポジトリの `docs/privacy-policy.{ja,en}.md` |
| 利用規約 | このリポジトリの `docs/terms.{ja,en}.md` |
| お問い合わせ | このサイトには置かない。`https://it.hasethblog.com/{ja,en}/contact?topic=videoshift` へリンクする |

- ヘルプを CMS で直すと、開いた人のブラウザにはすぐ出る(ページを開くたびに読み直す)。検索エンジン向けの HTML は、毎日の定期ビルドで追いつく(すぐ直したいときは Actions の Deploy を手で動かす)
- CMS にヘルプの記事がまだ1件も無いあいだは、`docs/videoshift-help.json` の原稿がそのまま出る
- プライバシーポリシーと利用規約は、Markdown を直して `main` に入れると出る。末尾の制定日・改定日も書き換える

### 最初の1回だけ行うこと(まだ行っていない)

1. **haseth-api を本番に出す。** 手元の haseth-api に、次の変更を作ってある(コミットしていない)
   - `config/cors.php`・`app/Http/Middleware/CheckOrigin.php`: `https://videoshift.hasethblog.com` を許可。**これが無いと、CMS で直したヘルプがブラウザに届かない**(ビルド時に入れた HTML は出る)
   - `database/migrations/2026_12_28_000000_seed_videoshift_app_help.php` と `database/data/videoshift-help.json`: ヘルプ(6カテゴリ・15記事 × 日英)を最初の記事として入れる。すでにあるものには触らない
2. **haseth-api-cms を本番に出す。** `client/src/components/appHelp/appHelpCard.tsx` の `SERVICES` に Video Shift を足してある(コミットしていない)。これで「アプリのヘルプ」のアプリの選択に Video Shift が出る
3. お問い合わせフォーム(`https://it.hasethblog.com/{ja,en}/contact?topic=videoshift`)が `videoshift` を受け付けるかを確かめる(it.hasethblog.com 側。Lensfile・公文書ビューアと同じ形のリンク)

`docs/videoshift-help.json` は `docs/make-help.py` から作る(原稿は make-help.py の中)。

## 公開までに行うこと

1. GitHub のリポジトリ(`hasecom/video-shift-site`)の Settings → Pages → Source を「GitHub Actions」にする
2. DNS で `videoshift.hasethblog.com` の CNAME を `hasecom.github.io` に向ける(`public/CNAME` は置いてある)
3. 上の「最初の1回だけ行うこと」
4. アプリを公開したら、`src/site.ts` の `APP_STORE_ID` に ID(`id` から始まる)を入れる。「App Store で近日公開」がバッジとリンクに変わる

## 画面の写真

いまは、アプリの画面の写真を1枚も使っていない(「できること」の絵は、HTML と CSS で描いた見本)。App Store 用の画像ができたら、次のようにすると「画面」の欄が出る。

1. 画像を 720 幅の WebP にして `public/assets/store/ja/01.webp`・`02.webp`…、`public/assets/store/en/01.webp`… に置く(`cwebp -q 82 -resize 720 0 元.png -o 01.webp`)。素材は `~/Documents/アプリ/videoshift/store-screenshots-draft/`
2. `src/site.ts` の `STORE_SHOT_COUNT` を枚数にする
3. `src/i18n/ja.ts`・`en.ts` の `gallery.captions` に、1枚ずつの説明を同じ数だけ入れる(無くてもよい)

共有されたときの絵(`public/assets/og.png`。1200×630)は `docs/og.html` を Chrome で撮ったもの。作り直し方は CLAUDE.md。
