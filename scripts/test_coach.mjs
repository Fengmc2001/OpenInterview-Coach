import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import vm from 'node:vm';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const html = read('public/coach.html');
const script = html.split('<script>').at(-1).split('</script>')[0];
const labels = JSON.parse(read('content/interface.json'));
const guide = JSON.parse(read('content/guide.json'));

test('All interface strings exist in the three display languages', () => {
  new vm.Script(script);
  const used = [...html.matchAll(/data-(?:label|text)="(\w+)"/gu),
    ...script.matchAll(/\bt\('(\w+)'\)/gu)];
  for (const [, key] of used) assert.ok(labels[key], key);
  for (const [key, value] of Object.entries(labels)) {
    for (const lang of ['ja', 'en', 'zh']) assert.ok(value[lang]?.trim(), key + '/' + lang);
  }
});

test('Guide chapters and tips have a title, purpose and practice notes', () => {
  for (const lang of ['ja','en','zh']) {
    const view = item => lang === 'zh' ? item : item.copy[lang];
    assert.ok(view(guide).title && view(guide).note);
    for (const chapter of guide.chapters) {
      assert.ok(view(chapter).title);
      for (const item of chapter.items) {
        const { title, intent, blocks } = view(item);
        assert.ok(title && intent && blocks.length);
        for (const { h, t } of blocks) assert.ok(h && t);
        assert.ok(item[lang].length);
      }
    }
  }
});

function recording() {
  const saved = {};
  let current = { id: 'first' };
  const track = { stopped: false, stop() { this.stopped = true; } };
  const stream = { getTracks: () => [track] };
  let pending;
  const sessions = [];
  const env = {
    S: { mode: 'interview' }, curIv: () => current, takesByQ: saved, Blob, URL,
    navigator: { mediaDevices: { getUserMedia: () => new Promise(resolve => { pending = resolve; }) } },
    MediaRecorder: class {
      static isTypeSupported() { return true; }
      constructor(input) { this.stream = input; sessions.push(this); }
      start() { this.state = 'recording'; }
      stop() { this.state = 'inactive'; }
    },
    t: value => value, el: () => ({ classList: { toggle() {} } }),
    ic() {}, stopAll() {}, startRecognition() {}, stopRecognition() {},
    setInterval() {}, clearInterval() {}, toast: assert.fail, window: { addEventListener() {} },
  };
  const start = script.indexOf('let recorder =');
  const end = script.indexOf('function startRecognition()', start);
  assert.ok(start > 0 && end > start);
  vm.runInNewContext(script.slice(start, end), env);
  return { env, track, saved, advance() { env.stopRecordingIfAny(); current = { id: 'second' }; },
    grant: () => pending(stream), session: () => sessions.at(-1), back() { current = { id: 'first' }; } };
}

test('Late microphone permission cannot start a recording on the next card', async () => {
  const run = recording();
  const started = run.env.startRecording();
  run.advance();
  run.grant();
  await started;
  assert.equal(run.track.stopped, true);
  assert.equal(run.session(), undefined);
});

test('A late stop saves to the original question and the user can delete the take', async () => {
  const run = recording();
  const started = run.env.startRecording();
  run.grant();
  await started;
  const session = run.session();
  run.advance();
  session.ondataavailable({ data: new Blob(['fixture'], { type: 'audio/webm' }) });
  session.onstop();
  assert.equal(run.saved.first.length, 1);
  assert.equal(run.saved.second, undefined);
  run.back();
  run.env.deleteTake(0);
  assert.equal(run.saved.first.length, 0);
});
