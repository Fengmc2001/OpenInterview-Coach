# OpenInterview Coach

[日本語](README.md) · English · [中文简介](README.md#中文简介) · [Setup and publishing guide](GUIDE.md)

[Practice in English](https://fengmc2001.github.io/OpenInterview-Coach/?ui=en) · [Practice Japanese with English controls](https://fengmc2001.github.io/OpenInterview-Coach/?ui=en&deck=ja)

“Please introduce yourself in about a minute.” An answer that looks short on paper can take surprisingly long to say out loud, so I built this app to practice speaking and then listen back.

<img src="docs/practice.png" width="255" align="right" alt="A Japanese practice card with playback controls and a fictional sample answer">

## Try one question

1. Open **Shadowing** and listen to a question and answer. Skip back three seconds to catch a phrase.
2. Switch to **Interview**. Keep the sample hidden, draw a question and record your answer.
3. Pick one suggestion from the **Answer guide**. Record a second take and listen to both.

There is one deck each for English, Japanese and Chinese, with nine questions and nine fictional answers per deck. Every question and answer has its own recording, 54 MP3s in all. I generated them with OpenAI text-to-speech, so you can play them without an API key or an account.

## Implementation notes

- **Separate language controls.** You can keep English menus while practicing Japanese. If an MP3 can't be played, the app uses a browser voice in the question's language.
- **Recordings stay with their question.** The browser may still be writing audio after you move on, so each recording keeps the ID of the prompt that was on screen when it started.
- **Audio checks.** The build compares each audio file with the hash in the [audio manifest](public/audio/manifest.json) and checks it against the [questions](content/questions.json). If you edit a prompt, update its audio as well.

<br clear="right">

You can play, download or delete each take on the page, but reloading discards any you haven't saved. Live transcription is off by default, because turning it on may send your speech to the browser's recognition service.

## Run the static edition

Use Node.js 22.13 or later and Python 3.

```sh
npm ci
npm test
python3 -m http.server 8080 --bind 127.0.0.1 --directory pages-dist
```

[Open locally](http://127.0.0.1:8080/) · [Player and recorder](public/coach.html) · [Edit and publish](GUIDE.md) · [Code license](LICENSE) · [Sample and audio license](LICENSE-CONTENT)

For a longer practice session with follow-up questions about a research proposal, try my [graduate interview drills](https://fengmc2001.github.io/Interview-Practice-Graduate-public/?lang=en).
