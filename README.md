# OpenInterview Coach

日本語 · [English](README.en.md) · [使い方と公開手順 / 中文说明](GUIDE.md)

[ブラウザで練習する](https://fengmc2001.github.io/OpenInterview-Coach/)　｜　[英語の画面で日本語の質問を聞く](https://fengmc2001.github.io/OpenInterview-Coach/?ui=en&deck=ja)

「1分程度で自己紹介をお願いします」。頭の中では答えられても、声に出すと時間が足りなかったり、同じ表現を繰り返したりします。質問を聞き、自分の声で答え、もう一度聞き直すための練習帳を作りました。

<img src="docs/practice.png" width="255" align="right" alt="日本語の質問、再生ボタン、架空の回答例を並べたスマートフォン画面">

## 一問だけ試す

1. 「音読」で質問と回答例を聞きます。聞き取れなかった箇所は3秒戻せます。
2. 「模擬面接」で質問を引き、回答例を閉じたまま自分の言葉で答えます。
3. 話が長くなったら「答え方」で焦点を一つ選び、もう一度録音して比べます。

日本語、英語、中国語の各9問に、質問と架空の回答例の音声を付けました。全54本の MP3 は OpenAI の音声合成で作成しています。再生にはアカウントも API キーも要りません。

## 実装で気を付けたこと

- **画面の言語と質問の言語**を別々に選べます。英語で操作しながら日本語で面接を受けることもできます。
- **録音の取り違え**を防ぐため、録音開始時に質問 ID を記録します。次の質問に進んでから `MediaRecorder` の終了イベントが届いても、元の質問に音声が残ります。
- **音声の更新漏れ**を防ぐため、[質問データ](content/questions.json)と [MP3 一覧](public/audio/manifest.json)をビルド時に照合します。質問を差し替えた場合は、音声も更新してください。

<br clear="right">

録音はページ内で再生、保存、削除できます。保存していない音声は再読み込みで消えます。文字起こしは初期設定でオフです。有効にすると、ブラウザが音声を外部の認識サービスに送る場合があります。

## 手元で動かす

Node.js 22.13 以降と Python 3 を使います。下記は静的な GitHub Pages 版の確認手順です。

```sh
npm ci
npm test
python3 -m http.server 8080 --bind 127.0.0.1 --directory pages-dist
```

[ローカル版](http://127.0.0.1:8080/) · [実装](public/coach.html) · [三言語の設定と公開手順](GUIDE.md) · [コードのライセンス](LICENSE) · [例文と音声の利用条件](LICENSE-CONTENT)

研究計画への追加質問を練習したい場合は、別に作った [大学院面接の練習帳](https://fengmc2001.github.io/Interview-Practice-Graduate-public/) も使えます。
