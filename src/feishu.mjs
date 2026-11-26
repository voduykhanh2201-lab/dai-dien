// Shim tương thích: thông báo đã chuyển sang Telegram (src/telegram.mjs).
// 15 file vẫn import './feishu.mjs' nên giữ file này để không phải sửa hàng loạt;
// mọi hàm thực chất đều chạy qua Telegram. Feishu webhook cũ chỉ còn là
// field optional trong config.json, không gửi nữa.
export { config, CFG, notify, testTelegram, testFeishu } from './telegram.mjs';
