#!/usr/bin/env python3
"""ヘルプの最初の原稿(日本語・英語)を、haseth-api に入れる形の JSON にする。

使い方: python3 docs/make-help.py > docs/videoshift-help.json
原稿はこのファイルの HELP。公開したあとは CMS「アプリのヘルプ」で直す(ここを直しても本番は変わらない)。
"""
import json

# (カテゴリの slug, アイコン(SF Symbols の名前), {言語: 名前}, [(記事の slug, {言語: (題名, 本文)})])
HELP = [
    ("basics", "film", {"ja": "はじめに", "en": "Getting Started"}, [
        ("choosing-videos", {
            "ja": ("動画を選ぶ", "最初の画面の「動画を選択」から、変換したい動画を選びます。一度に何本でも選べます。\n\n- **ファイルから選択**: iOS の「ファイル」から選びます。iCloud Drive や、外付けのドライブにある動画も選べます。\n- **写真から選択**: 写真ライブラリの動画を選びます。\n- **フォルダから選択**: フォルダを選ぶと、その中（中のフォルダも含む）の動画をまとめて一覧に入れます。\n\n選んだあとも、右上の ＋ から動画を足せます。一覧の行を左にスワイプすると、その動画を一覧から外せます（元のファイルは消えません）。\n\nほかのアプリの共有から「Video Shift」を選んで、動画を渡すこともできます。"),
            "en": ("Choosing videos", "Tap **Choose Videos** on the first screen and pick the videos you want to convert. You can pick as many as you like.\n\n- **Choose Files**: pick from the iOS Files app. Videos on iCloud Drive or an external drive work too.\n- **Choose from Photos**: pick videos from your photo library.\n- **Choose a Folder**: pick a folder and every video inside it (including subfolders) is added to the list.\n\nYou can add more with the + button at the top right. Swipe a row to the left to remove that video from the list (the original file is not deleted).\n\nYou can also send a video to Video Shift from the share sheet in other apps."),
        }),
        ("converting", {
            "ja": ("変換する", "1. 動画を選びます。\n2. 上の「変換後の形式」を押して、形式を選びます。迷ったら、おすすめの **MP4** のままで構いません。\n3. 「保存先」を選びます。\n4. 下の「まとめて変換」を押します。\n\n動画は上から順に、1本ずつ変換されます。途中でやめるときは、左上の「キャンセル」を押します。それまでに変換が済んだ動画は保存されます。\n\n始める前に、変換後のおおよその大きさが下に表示されます。空き容量が足りなさそうなときは、始める前にお知らせします。"),
            "en": ("Converting", "1. Choose your videos.\n2. Tap **Convert To** at the top and pick a format. When in doubt, leave it on the recommended **MP4**.\n3. Choose where to save under **Save To**.\n4. Tap **Convert All** at the bottom.\n\nVideos are converted one at a time, from the top. To stop partway, tap **Cancel** at the top left. Videos already converted are kept.\n\nBefore you start, the approximate size after conversion is shown at the bottom. If free space looks too low, you are warned before starting."),
        }),
        ("where-saved", {
            "ja": ("保存先を選ぶ・変換した動画を探す", "保存先は3つから選べます。\n\n- **写真**: 写真 App に保存します。撮影日の情報がある動画は、撮影日の位置に並びます。写真に入れられない形式（MKV・AVI など）のときは、自動で「アプリ内」に保存します。\n- **フォルダ**: 選んだフォルダに保存します。iCloud Drive や外付けのドライブも選べます。\n- **アプリ内**: このアプリの中に保存します。「ファイル」App の「このiPhone内」>「Video Shift」からも見られます。\n\n同じ名前のファイルがあるときは、上書きせず「名前 2」のように番号を付けて保存します。\n\n## 変換した動画を探す\n\n変換が終わった画面の「保存先を開く」で、保存したフォルダをアプリの中で開けます。あとから探すときは、最初の画面の右上の時計のボタンから **履歴** を開いてください。"),
            "en": ("Choosing where to save, and finding converted videos", "There are three places to save.\n\n- **Photos**: saves to the Photos app. Videos with a capture date appear at that date. Formats that Photos can’t hold (MKV, AVI and others) are saved in the app instead.\n- **Folder**: saves to a folder you choose, including iCloud Drive or an external drive.\n- **In This App**: saves inside the app. You can also see these in the Files app under On My iPhone > Video Shift.\n\nIf a file with the same name exists, it is never overwritten; a number is added, like “name 2”.\n\n## Finding converted videos\n\nOn the finished screen, tap **Open Folder** to open the save location inside the app. To find videos later, open **History** from the clock button at the top right of the first screen."),
        }),
    ]),
    ("formats", "arrow.triangle.2.circlepath", {"ja": "形式と画質", "en": "Formats and Quality"}, [
        ("which-format", {
            "ja": ("どの形式を選べばよいか", "- **MP4**: iPhone・パソコン・テレビなど、ほとんどの機器で再生できます。迷ったらこれを選んでください。\n- **MP4 (HEVC)**: MP4 と同じくらいの画質で、ファイルが小さくなります。比較的新しい機器向けです。\n- **MOV**: Mac や iPhone での編集に向いています。\n- **MKV・WebM・AVI・WMV・FLV・MPG・TS・MTS・3GP・M4V**: 相手の機器やソフトがその形式を求めているときに。\n- **MP3・M4A・WAV・FLAC**: 動画から音声だけを取り出します。\n- **GIF**: 音のない、動く画像にします。長い動画はとても大きくなるので、短い動画に向いています。"),
            "en": ("Which format to choose", "- **MP4**: plays on almost anything, including iPhone, computers, and TVs. Choose this when in doubt.\n- **MP4 (HEVC)**: about the same quality as MP4 in a smaller file. For newer devices.\n- **MOV**: suited to editing on a Mac or iPhone.\n- **MKV, WebM, AVI, WMV, FLV, MPG, TS, MTS, 3GP, M4V**: for when the other device or software needs that format.\n- **MP3, M4A, WAV, FLAC**: extracts only the audio from a video.\n- **GIF**: makes a silent animated image. Long videos become very large, so it suits short clips."),
        }),
        ("lossless", {
            "ja": ("「無劣化で変換」とは", "動画のファイルは、映像と音声を「入れ物」に入れたものです。中の映像と音声が変換後の形式でもそのまま使えるときは、中身を作り直さず、入れ物だけを替えます。\n\nこのとき、一覧の動画に **無劣化で変換** と表示されます。画質は元のままで、変換は短い時間で終わります。\n\n中身を作り直す必要があるときは、動画の長さに応じて時間がかかります。\n\n## うまく再生できないとき\n\n無劣化で変換した動画が、相手の機器で正しく再生できないことがあります。そのときは「詳細設定」の **常に再エンコード** をオンにして、もう一度変換してください。時間は長くなり、画質はわずかに下がります。"),
            "en": ("What “Repackage only” means", "A video file is a container holding video and audio. When the video and audio inside can be used as they are in the new format, the app changes only the container without re-encoding the contents.\n\nIn that case the video in the list shows **Repackage only**. Quality stays exactly the same, and conversion finishes quickly.\n\nWhen the contents do need to be re-encoded, it takes time in proportion to the video’s length.\n\n## If the result doesn’t play properly\n\nA repackaged video may occasionally not play correctly on another device. If so, turn on **Always Re-encode** under **More Options** and convert again. It takes longer and quality drops slightly."),
        }),
        ("options", {
            "ja": ("画質・解像度・音声を変える", "一覧の「詳細設定」を開くと、次のものを選べます。\n\n- **画質**: 低・中・高。再エンコードする動画にだけ効きます。高いほどファイルは大きくなります。\n- **最大解像度**: 元のサイズ・1080p・720p・480p。元の動画がこれより大きいときだけ小さくします。\n- **音声を削除**: 音のない動画にします。\n- **常に再エンコード**: 入れ物だけを替えられるときも、中身を作り直します。\n\n選んだ内容は覚えていて、次に変換するときも同じ設定で始まります。"),
            "en": ("Changing quality, size, and sound", "Open **More Options** in the list to choose the following.\n\n- **Quality**: Small, Standard, or High. Applies only to videos that are re-encoded. Higher quality means a larger file.\n- **Maximum Size**: Original, 1080p, 720p, or 480p. Videos are made smaller only if the original is larger than this.\n- **Remove Sound**: makes a video with no audio.\n- **Always Re-encode**: re-encodes the contents even when only the container could be changed.\n\nYour choices are remembered and used the next time you convert."),
        }),
        ("cannot-convert", {
            "ja": ("変換できない動画・時間がかかる形式", "## 変換できない動画\n\n- **著作権保護（DRM）された動画**: 購入・レンタルした映画などは変換できません。\n- **破損している動画**: 途中までしか読めない動画は、読めたところまでを変換し、短くなったことをお知らせします。\n- **映像も音声も入っていないファイル**\n\n変換できなかった動画には、一覧に理由が表示されます。\n\n## 時間がかかる形式\n\nAVI・WMV・WebM・MPG・GIF などへの変換は、iPhone に内蔵された変換用の部品を使えないため、MP4 や MOV への変換より時間がかかります。長い動画では、iPhone が温かくなることがあります。"),
            "en": ("Videos that can’t be converted, and slower formats", "## Videos that can’t be converted\n\n- **Copy-protected (DRM) videos**: purchased or rented movies and the like can’t be converted.\n- **Damaged videos**: if a video can only be read partway, the readable part is converted and you are told it came out shorter.\n- **Files with neither video nor audio**\n\nFor a video that couldn’t be converted, the reason is shown in the list.\n\n## Slower formats\n\nConverting to AVI, WMV, WebM, MPG, GIF and similar formats can’t use the iPhone’s built-in encoding hardware, so it takes longer than converting to MP4 or MOV. With long videos, your iPhone may get warm."),
        }),
    ]),
    ("originals", "trash", {"ja": "元のファイル・ゴミ箱・履歴", "en": "Originals, Trash, and History"}, [
        ("originals", {
            "ja": ("変換後、元のファイルをどうするか", "変換の前に、「変換後の元ファイル」で **残す** か **ゴミ箱に移動** を選べます。最初は「残す」です。\n\n「ゴミ箱に移動」を選んでも、元のファイルがすぐに消えることはありません。このアプリの中のゴミ箱に移るだけで、いつでも元の場所に戻せます。\n\n## 必ず残すもの\n\n万一に備えて、次のものは「ゴミ箱に移動」を選んでいても残します。\n\n- iCloud Drive・ネットワーク上のフォルダ・外付けのドライブにある動画\n- 写真から選んだ動画（写真 App に残ります。この場合、選ぶ欄は表示されません）\n- 音声のみ・GIF・音声なしへ変換したときの元の動画\n- 変換後の動画が、長さ・映像・音声とも元とそろっていると確かめられなかったとき"),
            "en": ("What happens to originals after converting", "Before converting, choose **Keep** or **Move to Trash** under **Originals after converting**. It starts on Keep.\n\nEven with Move to Trash, originals are not deleted right away. They are only moved to the Trash inside this app, and you can put them back at any time.\n\n## What is always kept\n\nTo be safe, the following are kept even when you choose Move to Trash.\n\n- Videos on iCloud Drive, network folders, or external drives\n- Videos chosen from Photos (they stay in the Photos app; in this case the option isn’t shown)\n- Originals when converting to audio only, GIF, or without sound\n- Originals when the converted video couldn’t be confirmed to match in length, video, and audio"),
        }),
        ("trash", {
            "ja": ("ゴミ箱から戻す・完全に削除する", "最初の画面の右上の時計のボタンから **履歴** を開き、いちばん上の **ゴミ箱** を押します。\n\n- **復元**: 元の場所に戻します。元の場所に同じ名前のファイルがあっても上書きせず、番号を付けて戻します。元の場所に戻せないときは、「このiPhone内」>「Video Shift」に戻します。\n- **完全に削除**: そのファイルを消します。取り消せません。\n- **空にする**: ゴミ箱の中身をすべて消します。取り消せません。\n\nゴミ箱の中身は、自動では消えません。空き容量を増やしたいときは、完全に削除してください。\n\nアプリを削除すると、ゴミ箱の中身もすべて消えます。"),
            "en": ("Putting back from the Trash, and deleting permanently", "Open **History** from the clock button at the top right of the first screen, then tap **Trash** at the top.\n\n- **Put Back**: returns the file to where it was. If a file with the same name is there, it isn’t overwritten; a number is added. If it can’t be returned there, it goes to On My iPhone > Video Shift.\n- **Delete Permanently**: deletes that file. This can’t be undone.\n- **Empty**: deletes everything in the Trash. This can’t be undone.\n\nThe Trash is never emptied automatically. To free up space, delete items permanently.\n\nDeleting the app also deletes everything in the Trash."),
        }),
        ("history", {
            "ja": ("履歴で、変換した動画の場所を確かめる", "最初の画面の右上の時計のボタンから **履歴** を開くと、これまでに変換した動画と、保存した場所が並びます。\n\n- **フォルダ**: 保存したフォルダを、アプリの中で開きます。\n- **再生**: その場で再生します。\n- **共有**: ほかのアプリに渡します。\n\nあとからファイルの名前を変えたり、別の場所へ移したりしても、たいていは追いかけて表示します。見つからないときは、その旨を表示します。\n\n写真に保存した動画は、写真 App で確認してください。\n\n履歴を消しても、変換した動画は消えません。"),
            "en": ("Using History to find converted videos", "Open **History** from the clock button at the top right of the first screen to see the videos you’ve converted and where they were saved.\n\n- **Folder**: opens the save location inside the app.\n- **Play**: plays the video right there.\n- **Share**: sends it to another app.\n\nIf you later rename a file or move it elsewhere, History can usually still follow it. If it can’t be found, you are told so.\n\nVideos saved to Photos can be found in the Photos app.\n\nRemoving history does not delete the converted videos."),
        }),
    ]),
    ("background", "clock.arrow.circlepath", {"ja": "変換中のこと", "en": "While Converting"}, [
        ("background", {
            "ja": ("ほかのアプリを使っている間も変換を続ける", "iOS 26 以降では、変換中にほかのアプリへ切り替えても、変換が続きます。進み具合はロック画面などに表示され、そこから止めることもできます。\n\n変換中の画面に「ほかのアプリの使用中も変換は続きます。」と表示されていれば、続けられる状態です。\n\n## 続かないことがあるとき\n\n- iPhone が立て込んでいるときなどは、iOS が変換を止めることがあります。そのときはアプリに戻ると「変換を続ける」と表示されるので、押して再開してください。止まった動画の最初からやり直します。\n- iOS 26 より前では、変換が終わるまでアプリを開いたままにしてください。短い変換なら、切り替えてもそのまま終わることがあります。"),
            "en": ("Keep converting while you use other apps", "On iOS 26 or later, conversion continues even if you switch to another app. Progress appears on the Lock Screen and elsewhere, and you can stop it from there.\n\nIf the converting screen says “Continues while you use other apps,” it is able to continue.\n\n## When it may not continue\n\n- iOS may stop the conversion, for example when your iPhone is busy. When you return to the app you’ll see **Continue**; tap it to resume. The video that was interrupted starts over from its beginning.\n- Before iOS 26, keep the app open until conversion finishes. A short conversion may still finish after you switch apps."),
        }),
        ("retry", {
            "ja": ("失敗した動画・キャンセルした動画をやり直す", "変換できなかった動画があると、終わった画面の下に **○本を再試行** と表示されます。キャンセルしたときは **残り○本を変換** です。\n\n押すと、できなかった動画だけをもう一度変換します。変換が済んだ動画はそのままで、同じファイルが二重にできることはありません。\n\n- 変換はできたのに保存だけに失敗した動画は、変換をやり直さず、保存からやり直します。\n- 1本の動画の途中からは再開できません。その動画の最初からになります。\n- 音声が入っていない動画を音声ファイルにしようとした、保護された動画だった、など、何度やっても同じ結果になるものには表示されません。\n\n終わった画面を閉じたあとは再試行できません。動画を選び直してください。"),
            "en": ("Retrying failed or canceled videos", "If some videos couldn’t be converted, **Retry Videos** appears at the bottom of the finished screen. If you canceled, it reads **Convert Remaining Videos**.\n\nTap it to convert only the videos that didn’t finish. Videos already converted are left alone, so no file is made twice.\n\n- If a video converted but couldn’t be saved, only the saving is done again.\n- A video can’t resume from the middle; it starts over from its beginning.\n- The button doesn’t appear for failures that would repeat every time, such as making an audio file from a video with no audio, or a protected video.\n\nOnce you close the finished screen you can no longer retry. Choose the videos again."),
        }),
    ]),
    ("purchase", "cart", {"ja": "無料の本数と購入", "en": "Free Videos and Purchase"}, [
        ("free-limit", {
            "ja": ("無料で変換できる本数", "3本まで、無料で変換できます。無料のあいだも、形式や機能に違いはありません。自分の動画がちゃんと変換できるかを確かめてから、購入を決められます。\n\n- 数えるのは、変換できた動画だけです。失敗・キャンセルした動画は数えません。\n- 途中で切れて短くなってしまった動画も数えません。\n- 残りの本数は、一覧の下と **設定** で確かめられます。\n- アプリを入れ直しても、使った本数は元に戻りません。\n\n残りより多い本数を選んだときは、購入するか、残りの本数だけ先に変換するかを選べます。"),
            "en": ("How many videos you can convert for free", "You can convert up to 3 videos for free. The free version has the same formats and features, so you can make sure your own videos convert properly before deciding to buy.\n\n- Only videos that converted successfully are counted. Failed or canceled ones are not.\n- Videos that came out shorter because they were cut off are not counted either.\n- The number remaining is shown below the list and in **Settings**.\n- Reinstalling the app does not reset the count.\n\nIf you choose more videos than you have left, you can either buy, or convert just the remaining number first."),
        }),
        ("purchase", {
            "ja": ("本数制限の解除（購入と復元）", "**本数制限を解除** を購入すると、本数の制限なく変換できます。一度のお支払いで、月額料金はありません。\n\n購入は、**設定** の「購入・復元」、または本数が足りないときに出る画面から行えます。金額は、その画面に表示されます（国や地域によって異なります）。\n\n## 機種変更・入れ直しのあと\n\n同じ Apple Account でサインインしていれば、購入は引き継がれます。反映されないときは、**設定** の「購入・復元」から **購入を復元** を押してください。\n\n## 返金\n\n返金は Apple が取り扱います。Apple の「問題を報告する」（reportaproblem.apple.com）から申請してください。"),
            "en": ("Removing the limit (buying and restoring)", "Buying **Remove the Limit** lets you convert without a limit. It is a one-time payment with no subscription.\n\nYou can buy from **Buy or Restore** in **Settings**, or from the screen that appears when you don’t have enough videos left. The price is shown on that screen (it varies by country or region).\n\n## After changing iPhones or reinstalling\n\nYour purchase carries over as long as you’re signed in with the same Apple Account. If it doesn’t show up, tap **Restore Purchase** under **Buy or Restore** in **Settings**.\n\n## Refunds\n\nRefunds are handled by Apple. Request one at Apple’s Report a Problem page (reportaproblem.apple.com)."),
        }),
    ]),
    ("settings", "gearshape", {"ja": "設定", "en": "Settings"}, [
        ("language-appearance", {
            "ja": ("言語と外観（ダークモード）を変える", "最初の画面の左上の歯車のボタンから **設定** を開きます。\n\n- **外観**: 自動・ライト・ダークから選べます。「自動」は iPhone の設定に合わせます。\n- **言語**: 押すと iPhone の「設定」が開き、このアプリだけの言語を選べます。日本語・英語・フランス語に対応しています。それ以外の言語の iPhone では、英語で表示します。"),
            "en": ("Changing the language and appearance (Dark Mode)", "Open **Settings** from the gear button at the top left of the first screen.\n\n- **Appearance**: choose Automatic, Light, or Dark. Automatic follows your iPhone’s setting.\n- **Language**: opens the iPhone Settings app, where you can choose a language for this app only. Japanese, English, and French are supported. On an iPhone set to any other language, the app is shown in English."),
        }),
    ]),
]

out = []
for lang in ("ja", "en"):
    for ci, (slug, icon, names, articles) in enumerate(HELP, 1):
        out.append({
            "service": "videoshift", "lang_code": lang, "slug": slug, "name": names[lang], "icon": icon, "sort_order": ci * 10,
            "articles": [
                {"slug": a_slug, "title": texts[lang][0], "body": texts[lang][1], "sort_order": ai * 10, "is_published": True}
                for ai, (a_slug, texts) in enumerate(articles, 1)
            ],
        })
print(json.dumps(out, ensure_ascii=False, indent=2))
