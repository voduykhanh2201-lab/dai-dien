import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('../', import.meta.url));
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'mt-tg-'));
process.env.MAITIAN_CONFIG = path.join(dir, 'config.json');
fs.writeFileSync(process.env.MAITIAN_CONFIG, JSON.stringify({ name: 'Maitian VN', telegram: { botToken: '123456:ABC', chatId: '-100999' } }));

test('notify gửi đúng Telegram API, parse_mode HTML, escape ký tự', async () => {
  let called = null;
  globalThis.fetch = async (url, opts) => { called = { url, body: JSON.parse(opts.body) }; return { json: async () => ({ ok: true }) }; };
  const { notify } = await import(`../src/telegram.mjs?t=${Date.now()}`);
  await notify('✅ Demo tập 1\nTikTok：Đã điền xong <b>test</b> & link https://example.com/?a=1');
  assert.equal(called.url, 'https://api.telegram.org/bot123456:ABC/sendMessage');
  assert.equal(called.body.chat_id, '-100999');
  assert.equal(called.body.parse_mode, 'HTML');
  assert.match(called.body.text, /&lt;b&gt;test&lt;\/b&gt;/);   // HTML của user phải được escape
  assert.match(called.body.text, /Maitian ·/);
});

test('notify đổi tên nền tảng TQ sang tên quốc tế', async () => {
  let text = '';
  globalThis.fetch = async (url, opts) => { text = JSON.parse(opts.body).text; return { json: async () => ({ ok: true }) }; };
  const { notify } = await import(`../src/telegram.mjs?t=${Date.now()}`);
  await notify('B站：Đã đăng\n小红书：Chờ bạn bấm đăng');
  assert.match(text, /Bilibili/);
  assert.match(text, /Xiaohongshu/);
  assert.doesNotMatch(text, /B站|小红书/);
});

test('testTelegram: thành công / API từ chối / mạng lỗi / thiếu token', async () => {
  const { testTelegram } = await import(`../src/telegram.mjs?t=${Date.now()}`);
  globalThis.fetch = async () => ({ json: async () => ({ ok: true }) });
  assert.deepEqual(await testTelegram('123456:ABC', '-100999'), { ok: true });
  globalThis.fetch = async () => ({ json: async () => ({ ok: false, description: 'chat not found' }) });
  const bad = await testTelegram('123456:ABC', '-100999');
  assert.equal(bad.ok, false);
  assert.match(bad.error, /chat not found/);
  globalThis.fetch = async () => { throw new Error('offline'); };
  const off = await testTelegram('123456:ABC', '-100999');
  assert.equal(off.ok, false);
  assert.match(off.error, /offline/);
  assert.deepEqual((await testTelegram('', '')).ok, false);
});

test('chưa cấu hình telegram thì notify chỉ log, không gọi fetch, không crash', () => {
  const noTg = path.join(dir, 'config-notg.json');
  fs.writeFileSync(noTg, JSON.stringify({ name: 'Maitian VN' }));
  const code = `const { notify } = await import('./src/telegram.mjs'); await notify('hello'); console.log('NO-CRASH');`;
  const r = spawnSync(process.execPath, ['--input-type=module', '-e', code], { cwd: root, env: { ...process.env, MAITIAN_CONFIG: noTg }, encoding: 'utf8' });
  assert.equal(r.status, 0, r.stderr);
  assert.match(r.stdout, /NO-CRASH/);
});
