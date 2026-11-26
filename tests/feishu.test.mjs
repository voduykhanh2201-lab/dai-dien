import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs'; import os from 'node:os'; import path from 'node:path';
const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'mt-fs-'));
process.env.MAITIAN_CONFIG = path.join(dir, 'config.json');
// Shim feishu.mjs vẫn đọc cùng config: Telegram đã cấu hình, Feishu webhook cũ chỉ còn là field thừa.
fs.writeFileSync(process.env.MAITIAN_CONFIG, JSON.stringify({ name: 'Maitian VN', telegram: { botToken: '123456:ABC', chatId: '-1001' }, feishuWebhook: 'https://old-feishu-hook' }));

test('shim vẫn export notify/config từ telegram', async () => {
  let called = null;
  globalThis.fetch = async (url, opts) => { called = { url, body: JSON.parse(opts.body) }; return { json: async () => ({ ok: true }) }; };
  const m = await import(`../src/feishu.mjs?t=${Date.now()}`);
  assert.equal(typeof m.notify, 'function');
  assert.equal(m.config.telegram.chatId, '-1001');
  await m.notify('✅ Test\nTikTok：Đã điền xong');
  assert.match(called.url, /api\.telegram\.org\/bot123456:ABC\/sendMessage/);
  assert.equal(called.body.chat_id, '-1001');
  assert.match(called.body.text, /TikTok/);
});

test('testFeishu với webhook cũ trả lỗi deprecated, không gọi fetch', async () => {
  let called = false;
  globalThis.fetch = async () => { called = true; return { json: async () => ({ ok: true }) }; };
  const { testFeishu } = await import(`../src/feishu.mjs?t=${Date.now()}`);
  const r = await testFeishu('https://open.feishu.cn/open-apis/bot/v2/hook/xxx');
  assert.equal(r.ok, false);
  assert.match(r.error, /ngừng hỗ trợ|deprecated/i);
  assert.equal(called, false);
});

test('testFeishu với botToken/chatId thì đi qua Telegram', async () => {
  globalThis.fetch = async () => ({ json: async () => ({ ok: true }) });
  const { testFeishu } = await import(`../src/feishu.mjs?t=${Date.now()}`);
  const r = await testFeishu('123456:ABC', '-1001');
  assert.equal(r.ok, true);
});
