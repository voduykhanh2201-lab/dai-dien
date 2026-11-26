// Thông báo qua Telegram Bot API — thay Feishu (bản Việt Nam).
// Tạo bot qua @BotFather lấy botToken, lấy chatId (nhóm hoặc cá nhân),
// điền vào config.json -> telegram { botToken, chatId }.
// Không điền token thật vào code: chỉ dùng placeholder trong config mẫu.
import fs from 'node:fs'; import path from 'node:path'; import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
export const CFG = process.env.MAITIAN_CONFIG || path.join(ROOT, 'config.json');
if (!fs.existsSync(CFG)) { console.error('Chưa có config.json: chạy node src/init.mjs (trình cài đặt), hoặc node src/demo.mjs để xem demo với dữ liệu giả'); process.exit(1); }
export const config = JSON.parse(fs.readFileSync(CFG, 'utf8'));

// Tên nền tảng cũ (tiếng Trung, do code cũ truyền vào) -> tên tiếng Việt / quốc tế.
const PLATFORM_VN = { 'B站': 'Bilibili', '小红书': 'Xiaohongshu', '抖音': 'Douyin', '视频号': 'Video Channels', '知识站': 'Website', '飞书': 'Telegram' };
const mapPlatforms = (s) => String(s).replace(/B站|小红书|抖音|视频号|知识站|飞书/g, (m) => PLATFORM_VN[m]);
const escHtml = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const vnNow = () => new Date().toLocaleString('vi-VN', { hour12: false, timeZone: 'Asia/Ho_Chi_Minh' });
const tg = () => config.telegram || {};

function apiUrl(token) { return `https://api.telegram.org/bot${token}/sendMessage`; }

async function post(token, chatId, text) {
  const r = await fetch(apiUrl(token), {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ chat_id: chatId, text, parse_mode: 'HTML' }),
    signal: AbortSignal.timeout(10000),
  });
  return r.json().catch(() => ({}));
}

// Gửi thông báo Telegram; chưa cấu hình thì chỉ ghi log, không crash, không ảnh hưởng luồng chính.
// Telegram giới hạn 4096 ký tự / tin: cắt ngắn nếu quá dài.
export async function notify(text, { quiet = false } = {}) {
  const msg = mapPlatforms(text);
  if (!quiet) console.log(`[Telegram] ${msg.replace(/\n/g, ' | ')}`);
  const { botToken, chatId } = tg();
  if (!botToken || !chatId) {
    if (config.feishuWebhook) console.warn('[Telegram] feishuWebhook đã ngừng hỗ trợ (deprecated) — hãy điền telegram.botToken/chatId trong config.json');
    return;
  }
  const body = `${escHtml(msg)}\n\n<i>Maitian · ${escHtml(vnNow())}</i>`;
  const clipped = body.length > 4000 ? body.slice(0, 3990) + '…' : body;
  try {
    const j = await post(botToken, chatId, clipped);
    if (j && j.ok === false) console.error('Telegram trả về lỗi:', JSON.stringify(j).slice(0, 300));
  } catch (e) { console.error('Gửi Telegram thất bại:', e.message); }
}

// Trang Hệ thống → "Kiểm tra gửi": dùng botToken/chatId truyền vào, trả về thành công / lý do lỗi.
export async function testTelegram(botToken, chatId) {
  if (!botToken || !chatId) return { ok: false, error: 'Chưa điền botToken / chatId (tạo bot qua @BotFather rồi điền vào config.json → telegram)' };
  try {
    const j = await post(botToken, chatId, 'Maitian · kiểm tra tích hợp ✅\nĐây là tin nhắn test từ trang Hệ thống.');
    if (j && j.ok === false) return { ok: false, error: (j.description && String(j.description).slice(0, 200)) || JSON.stringify(j).slice(0, 200) };
    return { ok: true };
  } catch (e) { return { ok: false, error: e.message }; }
}

// Tương thích ngược: code cũ gọi testFeishu(webhook). Feishu webhook đã ngừng hỗ trợ.
export async function testFeishu(...args) {
  if (args.length === 1 && typeof args[0] === 'string' && /^https?:\/\//.test(args[0])) {
    return { ok: false, error: 'Feishu webhook đã ngừng hỗ trợ từ bản Việt Nam — hãy dùng Telegram botToken/chatId' };
  }
  return testTelegram(...args);
}
