# OpenInterview Coach

[日本語](README.md) · English · [Setup and publishing guide](GUIDE.md)

[Practice in English](https://fengmc2001.github.io/OpenInterview-Coach/?ui=en) · [Practice Japanese with English controls](https://fengmc2001.github.io/OpenInterview-Coach/?ui=en&deck=ja)

“Please introduce yourself in about a minute.” I built this practice app because a short answer on paper can take surprisingly long to say out loud.

<img src="docs/practice.png" width="255" align="right" alt="A Japanese practice card with playback controls and a fictional sample answer">

## Try one question

1. Open **Shadowing** and listen to a question and answer. Skip back three seconds to catch a phrase.
2. Switch to **Interview**. Keep the sample hidden, draw a question and record your answer.
3. Pick one suggestion from the **Answer guide**. Record a second take and listen to both.

Each of the three decks has nine questions. The 54 MP3s cover every prompt and fictional answer in English, Japanese and Chinese. They were generated with OpenAI text-to-speech. Playback needs no API key or account.

## Implementation notes

- **Separate language controls.** Use English menus while practicing Japanese. The question’s locale determines the voice for the browser fallback.
- **Recording ownership.** The browser can finish writing audio after you advance to the next question. Each recording keeps the ID of the prompt that was on screen when it started.
- **Audio checks.** The build verifies the [questions](content/questions.json) and [audio manifest](public/audio/manifest.json). If you edit a prompt, update its audio as well.

<br clear="right">

Play, download or delete takes in the page. Unsaved takes disappear on reload. Live transcription is off by default. If you turn it on, your browser may send speech to a recognition service.

## Run the static edition

Use Node.js 22.13 or later and Python 3.

```sh
npm ci
npm test
python3 -m http.server 8080 --bind 127.0.0.1 --directory pages-dist
```

[Open locally](http://127.0.0.1:8080/) · [Player and recorder](public/coach.html) · [Edit and publish](GUIDE.md) · [Code license](LICENSE) · [Sample and audio license](LICENSE-CONTENT)

For a longer practice session with follow-up questions about a research proposal, try my [graduate interview drills](https://fengmc2001.github.io/Interview-Practice-Graduate-public/?lang=en).
