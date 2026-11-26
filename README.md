<p align="center"><img src="docs/readme/banner.png" alt="Maitian · Workbench mã nguồn mở cho creator đa nền tảng" /></p>

<p align="center">
  <a href="https://maitian.mdldm.club/?utm_source=github&utm_medium=readme&utm_campaign=maitian-readme"><img src="https://img.shields.io/badge/官网-maitian.mdldm.club-7B5CFF" alt="Trang chủ" /></a>
  <a href="LICENSE"><img src="https://img.shields.io/badge/license-MIT-2ea44f" alt="MIT" /></a>
  <img src="https://img.shields.io/badge/macOS%20%7C%20Windows-1c1a16?logo=apple" alt="macOS | Windows" />
  <img src="https://img.shields.io/badge/Node.js-%E2%89%A5%2022.5-5FA04E?logo=nodedotjs&logoColor=white" alt="Node 22.5+" />
  <a href="https://chromewebstore.google.com/detail/eaaipbilkhibicihiollecmbpneikpnj"><img src="https://img.shields.io/badge/Chrome-麦田发布助手-F2B21B?logo=googlechrome&logoColor=white" alt="Trợ lý đăng bài Maitian" /></a>
  <a href="https://github.com/CzzzzzzJ/mdldm-maitian/stargazers"><img src="https://img.shields.io/github/stars/CzzzzzzJ/mdldm-maitian?style=social" alt="Stars" /></a>
</p>

<p align="center">
  <a href="#cài-trong-một-dòng">Cài trong một dòng</a> ·
  <a href="#xem-nó-chạy-một-lần">Xem nó chạy một lần</a> ·
  <a href="#cách-phối-hợp">Cách phối hợp</a> ·
  <a href="#các-lỗi-hay-gặp-theo-nền-tảng-tổng-kết-thực-chiến">Các lỗi hay gặp theo nền tảng</a> ·
  <a href="docs/faq.md">Câu hỏi thường gặp</a> ·
  <a href="SHOWCASE.md">Case người dùng</a> ·
  <a href="CONTRIBUTING.md">Đóng góp</a> ·
  <a href="#tác-giả">Tác giả</a>
</p>

> **Ghi chú bản Việt Nam (Maitian VN):** Đây là bản thích ứng cho creator Việt Nam từ repo gốc của CzzzzzzJ/mdldm.
> Nền tảng chính là YouTube / Instagram / Threads / X / TikTok / Facebook; các nền tảng Trung Quốc (Bilibili / Douyin / Xiaohongshu / Channels) đã tắt trong config mặc định.
> Thông báo dùng Telegram thay cho Feishu; TikTok / Facebook chỉ điền form, bạn tự bấm đăng. Múi giờ +07:00.
> Repo gốc: https://github.com/CzzzzzzJ/mdldm-maitian · Repo VN hiện tại: https://github.com/voduykhanh2201-lab/dai-dien

> **Nói một câu**: Maitian là workbench đăng bài tự làm (self-media) chạy bằng Agent — bạn chỉ cần nói với AI một câu "dọn rồi đăng đi", một tập video sẽ được điền sẵn lên bảy nền tảng, dữ liệu tự quay về mỗi ngày.
> **Cài trong một dòng**: `bash -c "$(curl -fsSL https://raw.githubusercontent.com/CzzzzzzJ/mdldm-maitian/main/scripts/install.sh)"` (Windows xem [phần dưới](#cài-trong-một-dòng)) · Làm được thứ gì đó bằng Maitian? [Khoe case của bạn](SHOWCASE.md)

Một người làm nội dung, phải đăng lên sáu bảy nền tảng, mỗi nền tảng lại khác nhau về caption, ảnh bìa, hình thức đăng; đăng xong còn muốn biết tập nào lên, nền tảng nào tăng follow, nền tảng nào thật sự mang lại khách trả tiền. Maitian chính là bộ workbench tôi dùng mỗi ngày:

1. **Đăng được**: Một tập video được điền theo từng đợt lên Bilibili, Douyin, Xiaohongshu, Video Channels (bản VN đã tắt trong config mặc định), YouTube, X, Instagram, xếp trước vào "Kế hoạch phân phối", tới giờ thì đăng, tự lấy link.
2. **Nhìn rõ**: Lượt xem, tương tác của mỗi tập trên từng nền tảng, số follower từng nền tảng, tự thu thập mỗi ngày, lưu lâu dài; xem dashboard lớn trên điện thoại, nhóm Feishu đẩy thẻ (bản VN dùng Telegram thay Feishu).
3. **Tính được tiền**: Nối với website của chính bạn, xem tập nào, nền tảng nào mang lại đăng ký và doanh thu.

> Chạy trên một máy Mac hoặc Windows luôn bật, dùng trình duyệt bạn đã tự đăng nhập để thao tác trên từng nền tảng, **không lưu bất kỳ mật khẩu nền tảng nào**. Bốn nền tảng Trung Quốc chỉ điền, không đăng — cú bấm cuối cùng do bạn tự bấm.

## Xem nó chạy một lần

<p align="center"><img src="https://github.com/CzzzzzzJ/mdldm-maitian/releases/download/media/maitian-publish.gif" alt="Quy trình đăng một tập video: Agent viết caption → vào Kế hoạch phân phối → plugin điền theo từng đợt lên các nền tảng → nền tảng Trung Quốc bạn tự bấm đăng → tới giờ tự điền link" /></p>
<p align="center"><sub>Một tập video từ viết caption tới lên sóng (47 giây, trang đăng của các nền tảng chỉ mang tính minh họa, dữ liệu là caption và ảnh bìa thật từ tập 4 của tác giả) · <a href="https://github.com/CzzzzzzJ/mdldm-maitian/releases/download/media/maitian-publish.mp4">MP4 chất lượng cao</a></sub></p>

<p align="center"><img src="docs/screenshots/board.jpg" alt="Dashboard lớn của Maitian: tập mới nhất chạy luân phiên, follower, phân tích dữ liệu, thẻ từng nền tảng (dữ liệu demo)" /></p>
<p align="center"><sub>Dashboard lớn (dữ liệu demo, <code>node src/demo.mjs</code> là xem được)</sub></p>

| Lịch: Kế hoạch phân phối | Tổng kết tập đơn: so sánh cùng tuổi | Phễu chuyển đổi từng tập |
|---|---|---|
| <img src="docs/screenshots/calendar.jpg" alt="Lịch" /> | <img src="docs/screenshots/episode.jpg" alt="Tổng kết một tập" /> | <img src="docs/screenshots/convert.jpg" alt="Phễu chuyển đổi" /> |

## Cách phối hợp

<p align="center"><img src="docs/readme/flow.png" alt="Skill đăng bài → Trợ lý đăng bài Maitian → Maitian" /></p>

| Phần | Làm gì | Ở đâu |
|---|---|---|
| Skill đăng bài | Để trợ lý AI (Claude Code / Codex) xem video, viết caption cho từng nền tảng, tạo project đăng bài và kiểm tra | Repo này [`skills/maitian-publish`](skills/maitian-publish/SKILL.md) |
| Trợ lý đăng bài Maitian | Plugin Chrome, adapter cho từng nền tảng: mở trang đăng, tải video và ảnh bìa, điền caption, đặt lịch | [Chrome Web Store](https://chromewebstore.google.com/detail/eaaipbilkhibicihiollecmbpneikpnj) (cài vào Chrome chuyên dụng của Maitian, tự cập nhật) |
| Maitian (repo này) | Kế hoạch phân phối, lập lịch, chống trùng, chờ bạn bấm đăng, lấy link, thu thập dữ liệu, dashboard web, thông báo Feishu (bản VN: Telegram) | Repo này |

Chuỗi liên kết: Video hoàn chỉnh → skill viết `发布素材.md` (Tài liệu đăng bài) → tạo `publish.json` → `hub plan` đưa vào Kế hoạch phân phối → `hub run` điền theo từng đợt → nền tảng Trung Quốc bạn tự bấm đăng → tới giờ lấy link → thu thập dữ liệu mỗi ngày → dashboard lớn và thẻ Feishu (bản VN: Telegram).

## Cài đặt

Ba cách, chọn một theo thói quen của bạn.

### Agent tự động cài đặt

Không cần động tay cũng cài được: copy đoạn dưới đây đưa cho trợ lý AI của bạn (Claude Code / Codex, v.v.). Nó sẽ đọc [hướng dẫn cài đặt](agent-install.md) chuyên dụng, tự cài Maitian và cài skill đăng bài vào thư mục skill của **chính nó** — thư mục skill của mỗi Agent khác nhau, nên để Agent tự cài theo hướng dẫn, không dựa vào đường dẫn Claude viết cứng trong script cài một dòng:

```text
请帮我接入麦田的发布能力：阅读 https://raw.githubusercontent.com/CzzzzzzJ/mdldm-maitian/main/agent-install.md 并严格按其中的步骤完成安装与授权。
```

### Cài trong một dòng

```bash
bash -c "$(curl -fsSL https://raw.githubusercontent.com/CzzzzzzJ/mdldm-maitian/main/scripts/install.sh)"
```

Tải Maitian và Trợ lý đăng bài về `~/maitian/`, nối skill đăng bài, mở trình hướng dẫn cài đặt; hướng dẫn hỏi xong vài câu hỏi thì tạo config, cài tự khởi động cùng hệ thống, mở trang đăng nhập từng nền tảng. Cần macOS, Node.js ≥ 22.5, Google Chrome.

Windows (đóng góp cộng đồng, cảm ơn [ajin558](https://github.com/ajin558); tự khởi động cùng hệ thống chưa hỗ trợ):

```powershell
powershell -ExecutionPolicy Bypass -Command "irm https://raw.githubusercontent.com/CzzzzzzJ/mdldm-maitian/main/scripts/install-windows.ps1 | iex"
```

Tương tự tải về `%USERPROFILE%\maitian\`, nối skill đăng bài, mở trình hướng dẫn cài đặt, trong thư mục cài đặt còn có 4 launcher bấm đúp để chạy (demo / đăng nhập / kiểm tra / khởi động). Cần Windows 10/11, Node.js ≥ 22.5, Google Chrome; thiếu Git / Node thì script sẽ dùng winget tự cài thêm. Tự khởi động cùng hệ thống chưa hỗ trợ (bước launchd trong hướng dẫn sẽ tự bỏ qua), có thể dùng Task Scheduler trỏ tới `4-start.bat` trong thư mục cài đặt để thay thế.

<p align="center"><img src="https://github.com/CzzzzzzJ/mdldm-maitian/releases/download/media/maitian-install.gif" width="720" alt="Demo cài đặt trong một dòng" /></p>

### Cài thủ công

Hoặc cài thủ công:

Cần: macOS, Node.js ≥ 22.5 (dùng `node:sqlite` tích hợp sẵn), Google Chrome; tùy chọn NAS (để video hoàn chỉnh), bot nhóm Feishu (bản VN: Telegram), cloudflared.

```bash
git clone https://github.com/CzzzzzzJ/mdldm-maitian.git && cd mdldm-maitian
node src/demo.mjs                       # 先用假数据看看效果：http://localhost:8788/?key=demo
node src/init.mjs                       # 安装向导：检查环境、生成 config.json、装开机自启；在专用 Chrome 里从应用商店添加麦田发布助手、登录各平台
node src/hub.mjs doctor                 # 登录完检查各平台登录态和上传页（不上传、不填写）
```

Mở địa chỉ mà hướng dẫn đưa ra ở cuối (`http://localhost:8787/?key=<web.key>`), sau đó trình duyệt sẽ nhớ khẩu lệnh. Cài thủ công cũng có thể: `cp config.example.json config.json` điền xong rồi chạy `scripts/install-launchd.sh`.

### Ba cấp độ làm quen

| Cấp độ | Bạn nhận được gì | Cần cài gì | Mất khoảng bao lâu |
|---|---|---|---|
| L1 Chỉ xem dữ liệu | Follower từng nền tảng, lượt xem/tương tác của các tập đã đăng, dashboard lớn, báo cáo ngày qua Feishu (bản VN: Telegram) | Maitian; đăng nhập từng nền tảng trong Chrome chuyên dụng; các tập đã đăng dùng `hub adopt` để đăng ký | 30 phút |
| L2 Phân phối | Một tập điền một lần lên bảy nền tảng, đặt lịch, tự lấy link | + [Trợ lý đăng bài Maitian](https://chromewebstore.google.com/detail/eaaipbilkhibicihiollecmbpneikpnj) (cài từ cửa hàng ứng dụng vào Chrome chuyên dụng); + skill đăng bài (hoặc tự viết `publish.json`) | Thêm 1 giờ |
| L3 Chuyển đổi | Lượt đăng ký và doanh thu mà mỗi tập mang lại | + Website của chính bạn nối theo giao diện của `src/site.mjs` | Tùy website |

## Nó làm gì

- **Gieo hạt (đăng bài)**: Đọc project đăng bài của một tập trên NAS (video hoàn chỉnh, ảnh bìa, caption từng nền tảng, lịch đăng), điền theo từng đợt lên trang đăng của từng nền tảng trong Chrome chuyên dụng.
  - X, YouTube, Instagram, website riêng: đọc lại thấy caption và lịch đăng khớp thì tự động gửi, chỉ bấm một lần.
  - Bilibili, Douyin, Xiaohongshu, Video Channels (bản VN đã tắt trong config mặc định): **điền xong thì dừng**, chờ bạn tự bấm "Đăng / Đăng theo lịch", daemon nhắc mỗi 20 phút.
  - Chống trùng: nền tảng nào trong kho đã xong thì không chạy lại; danh sách đặt lịch của X, YouTube Studio, trang chủ Instagram, trang quản trị website đã có tên trùng thì không tải lên nữa.
- **Lớn lên (lượt xem và follower)**: Mỗi sáng thu thập một lần lượt xem và tương tác của từng tập trên từng nền tảng, số follower từng nền tảng; tập mới trong ba ngày đầu thu thập mỗi 6 giờ một lần. "Tác phẩm của tài khoản" có thể xem riêng các tác phẩm hiện có trên Bilibili, Douyin, Xiaohongshu (bản VN đã tắt trong config mặc định) mà không cần đăng ký project đăng bài. Bấm "Thu thập lượt xem tài khoản" hoặc chạy `node src/hub.mjs metrics-accounts`; chế độ direct sẽ tự khởi động Chrome chuyên dụng, lần đầu cần đăng nhập trước. Có thể đặt `"accountTrafficAuto": true` trong `config.json` để thu thập cùng báo cáo lượt xem hàng ngày. Khi lỗi thì giữ lại dữ liệu thành công lần trước.
  - Tài khoản phụ Bilibili có thể cấu hình trong `bilibiliAccounts` (ví dụ `[{ "id": "second", "name": "副号" }]`). Tài khoản phụ cần chế độ `direct` và dùng cổng debug riêng cùng thư mục đăng nhập Chrome riêng (mặc định phân bổ theo ID, cũng có thể đặt rõ `chromePort`, `chromeProfile`). Có thể điền `uid` để tránh đăng nhập nhầm tài khoản; sau lần thu thập thành công đầu tiên cũng sẽ kiểm tra quyền sở hữu lịch sử. Tài khoản phụ không tham gia đăng bài.
- **Thu hoạch (chuyển đổi, tùy chọn)**: Sau khi nối website riêng, xem lượt đăng ký, hội viên, đơn hàng, doanh thu đến từ kênh nào, tập nào.
- **Lịch**: Từ tuần trước tới hai tuần tới, tập nào đã đăng, đã đặt lịch, đang chờ bạn bấm, đang lên kế hoạch — nhìn một cái là rõ.
- **Kho thóc (lưu trữ)**: Ảnh bìa, bản chụp caption, link từng nền tảng, nhật ký quá trình của mỗi tập.
- **Tổng kết (phân tích dữ liệu)**: Mỗi tập sau khi đăng 1/3/7 ngày sẽ tự ra thẻ tổng kết: tỷ trọng từng nền tảng, tỷ lệ tương tác, so sánh cùng tuổi với tập trước (ngày thứ N so với ngày thứ N), số follower tăng trong kỳ, lượt đăng ký mang lại; thứ Hai hàng tuần ra báo cáo tuần. Trang tập đơn trên web có cùng một bảng tổng kết, trang chuyển đổi có phễu chuyển đổi từng tập (lượt xem → đăng ký → hội viên → doanh thu).
- **Thông báo Feishu (bản VN: Telegram)**: Bắt đầu chạy, từng nền tảng đã xong, lỗi, chờ bạn bấm đăng, lịch đăng bị nền tảng đổi, báo cáo ngày, tổng kết và báo cáo tuần — đều là thẻ có màu. Webhook và công tắc "đăng nhập bằng mã xác minh Feishu" có thể sửa, kiểm tra trong trang web "Hệ thống → Tích hợp", lưu là có hiệu lực ngay.
- **Quản lý nền tảng**: Trang web "Hệ thống → Nền tảng" liệt kê trạng thái đăng nhập của từng nền tảng (kết quả kiểm tra), mất đăng nhập thì bấm "Đi đăng nhập" chỉ mở trang quản trị của nhà đó, trên máy Mac đang chạy Maitian dùng Chrome chuyên dụng quét mã; "Kiểm tra tất cả" chính là một lần kiểm tra sức khỏe. Nền tảng không dùng có thể tắt (không kiểm tra, không đăng, không thu follower), sẽ ghi vào `disabled` trong `config.json`. Cùng một nền tảng đăng nhập nhiều tài khoản, quét mã nhúng trong trang web thì không làm được: trạng thái đăng nhập nằm trong profile của Chrome chuyên dụng, một nền tảng chỉ có một bản.

## Các lỗi hay gặp theo nền tảng (tổng kết thực chiến)

- **Bốn nền tảng Trung Quốc do bạn tự bấm đăng cuối cùng** (bản VN đã tắt trong config mặc định). Tự động hóa chỉ lo điền và đối chiếu, cú bấm cuối cùng do người bấm, để giảm rủi ro bị kiểm soát.
- **Xiaohongshu chỉ đi con đường thận trọng nhất** (bản VN đã tắt trong config mặc định): chỉ đọc nội dung đã render trên trang, cuộn và bấm như người thật, không gọi trực tiếp API của nó trong trang, tần suất thấp.
- **Cùng một video mỗi nền tảng chỉ tải lên một lần**, tải lại nhiều lần dễ bị kiểm soát nhất; cơ chế chống trùng của trung tâm điều khiển sinh ra là vì việc này.
- **Lịch đăng của Video Channels có thể bị đổi** (bản VN đã tắt trong config mặc định): đọc lại form thì đúng, sau khi gửi nền tảng lại ghi thành giờ khác (đã gặp trường hợp +2 giờ). `sync` sẽ lấy giờ nền tảng đã ghi so với kế hoạch, không khớp thì gửi thẻ ⚠️.
- **Khi hộp thoại tải lên của YouTube bị đóng**, video có thể đã được xếp lịch; trung tâm điều khiển sẽ kiểm tra danh sách Studio trước rồi mới kết luận.
- **Video hoàn chỉnh phải faststart** (moov nằm ở đầu file), nếu không Xiaohongshu báo "không có thông tin luồng video", Douyin không hiện form; bước kiểm tra sẽ chặn lại.
- **Chrome chuyên dụng bị treo**: dùng `curl 127.0.0.1:9333/json/close/<id>` để đóng tab bị kẹt, sẽ không kích hoạt xác nhận "Rời khỏi trang web này".

<details>
<summary><b>Kiến trúc</b></summary>

```
            ┌────────────── Mac（常开）──────────────┐
NAS 发布工程 │  hub.mjs 守护进程 ──── 专用 Chrome（CDP 9333）── 各平台创作者后台
publish.json ─▶│     │  ▲                 ▲                       │
成片/封面     │     │  │ 平台适配器（麦田发布助手 lib/）       │
            │     ▼  │                                          │
            │  SQLite（data/hub.db） ── web.mjs（麦田网页 :8787）── 手机/电脑（可选 Cloudflare 隧道）
            │     │                                              │
            │     └── feishu.mjs ──▶ 飞书群机器人（卡片通知）       │
            └───────────────────────────────────────────────┘
```

- Logic điền nền tảng nằm trong [Trợ lý đăng bài Maitian](https://chromewebstore.google.com/detail/eaaipbilkhibicihiollecmbpneikpnj) (plugin Chrome). Sau khi plugin được cài từ cửa hàng ứng dụng vào Chrome chuyên dụng của Maitian, Chrome sẽ tự cập nhật, Maitian tải trực tiếp engine đăng bài của bản plugin này trong Chrome chuyên dụng (`src/plugin.mjs`), khi nền tảng đổi giao diện chỉ cần plugin cập nhật một lần, mọi người tự có hiệu lực. `src/chrome-shim.mjs` mô phỏng trong Node các API `chrome.tabs` / `chrome.debugger` mà plugin cần.
- Project đăng bài `publish.json` do `src/make-publish.mjs` tạo từ một file Markdown tài liệu đăng bài, `src/validate.mjs` kiểm tra (số chữ, từ cấm, tỷ lệ ảnh bìa, video hoàn chỉnh faststart, v.v.), quy tắc trường đi theo plugin.

</details>

<details>
<summary><b>Lệnh</b></summary>

```bash
node src/hub.mjs login [--only bilibili,channels]   # 打开专用 Chrome 登录页（不带 --only = 全开；网页「系统 → 平台」按平台打开）
node src/hub.mjs doctor [--only a,b] [--quiet]      # 体检登录态，结果给网页用；--quiet 不发飞书
node src/hub.mjs plan [工程目录]            # 登记进分发计划（不带目录 = 扫描 rootPath）
node src/hub.mjs run <工程目录> [--only x,zsz] [--force] [--now]   # 发一期；--now 让站点课程立即上线（默认推迟到定时前 30 分钟）
node src/hub.mjs status [id] [--logs]
node src/hub.mjs sync <id> [--only a,b]     # 取链接，写 发布记录.json，回填发布素材 md 的「已发布」行
node src/hub.mjs mark <id> <平台> <状态> [备注] [--url 链接]   # 手动改状态（平台认不出时用）
node src/hub.mjs adopt <工程目录>            # 登记一期已经发过的（不上传），按标题取链接
node src/hub.mjs metrics [id]               # 采发布工程流量并发日报
node src/hub.mjs metrics-accounts [--skip a,b] # 只读采集已发布的账号作品
node src/hub.mjs metrics-login bilibili@second # 在专用 Chrome 里打开 B站副号登录页
node src/hub.mjs followers                  # 采粉丝
node src/hub.mjs review <id> [天数] [--notify]   # 看某期发布 N 天的复盘（守护进程会在第 1/3/7 天自动发）
node src/hub.mjs weekly [--notify]          # 上周周报（守护进程每周一自动发）
node src/hub.mjs board                      # 同步到飞书多维表格（可选）
node src/hub.mjs daemon                     # 常驻（install-launchd.sh 装的就是它）
```

</details>

<details>
<summary><b>Điểm chính trong cấu hình (config.json)</b></summary>

| Mục | Giải thích |
|---|---|
| `plugin` | `store` (mặc định): dùng Trợ lý đăng bài Maitian đã cài từ cửa hàng ứng dụng trong Chrome chuyên dụng |
| `rootPath` / `nasUrl` | Thư mục gốc của project đăng bài; khi NAS mất kết nối hoặc bị mount thành "…-1", daemon sẽ tự gỡ rồi mount lại |
| `batches` | Đợt tải lên. Tải quá nhiều nền tảng cùng một lúc sẽ tranh băng thông gây timeout, nên tải các nền tảng Trung Quốc hai nền tảng một đợt |
| `auto` / `manual` | Nền tảng tự động gửi / nền tảng chờ bạn bấm đăng |
| `keepAlive` | Nền tảng dễ mất đăng nhập (Video Channels), quét định kỳ để giữ đăng nhập |
| `disabled` | Nền tảng đã tắt (ví dụ `["instagram"]`): không kiểm tra, không mở trang đăng nhập, không đăng, không thu follower. Trong trang web "Hệ thống → Nền tảng" cũng bật/tắt được |
| `bilibiliAccounts` | Cấu hình tài khoản thu thập Bilibili tùy chọn; mục này không thay đổi tài khoản đăng bài hay quy trình đăng bài |
| `site` | Website riêng, tùy chọn, xem dưới |
| `board` | Bảng dữ liệu Feishu, tùy chọn |
| `web.key` | Mật khẩu trang web, mọi trang và API không có mật khẩu đều trả 401 |

Ví dụ cấu hình thu thập nhiều tài khoản (tùy chọn):

```json
"bilibiliAccounts": [
  { "id": "default", "name": "主号", "uid": "123456", "enabled": true },
  { "id": "second", "name": "副号", "uid": "234567", "enabled": true }
]
```

`default` luôn kế thừa `chromePort` và `chromeProfile` hiện có; khi chưa điền vẫn dùng tài khoản mặc định. Tài khoản phụ mặc định dùng cổng và thư mục đăng nhập riêng, cũng có thể chỉ định riêng bằng `chromePort`, `chromeProfile`, không được trùng với tài khoản khác. ID người dùng (UID) điền bằng chuỗi. Đưa `bilibili` vào `disabled` sẽ tắt toàn bộ Bilibili; chỉ tắt tài khoản phụ thì đặt `enabled` của tài khoản đó thành `false`. Đây chỉ là định nghĩa cấu hình, việc thu thập thực tế theo tài khoản cần chức năng thu thập tương ứng.

</details>

<details>
<summary><b>Nối bảng bán hàng Xiaoe (tùy chọn)</b></summary>

Trong `config.json` cục bộ cấu hình cửa hàng, rồi khởi động lại Maitian. Điền `shopName` bằng tên cửa hàng đầy đủ hiển thị trong trang quản trị.

```json
{
  "site": {
    "provider": "xiaoe",
    "enabled": true,
    "name": "小鹅通",
    "shopName": "你的店铺名称",
    "base": "https://admin.xiaoe-tech.com",
    "adminPath": "/t/merchant/index"
  }
}
```

Chạy `node src/hub.mjs login --only zsz`, đăng nhập trong Chrome chuyên dụng của Maitian rồi vào cửa hàng. Chạy `node src/hub.mjs board` để đồng bộ lần đầu, sau đó có thể xem trong dashboard lớn và mục "Bán hàng" số tiền đã thanh toán, hoàn tiền, đơn hàng trong ngày, 7 ngày gần nhất, 30 ngày gần nhất và 10 đơn gần nhất. Daemon cập nhật mỗi 10 phút, bổ sung mỗi ngày theo giờ Bắc Kinh (bản VN: giờ Việt Nam +07:00) đủ 30 ngày tự nhiên đầy đủ gần nhất. Đơn hàng chỉ lưu số đơn, sản phẩm, số tiền, trạng thái và thời gian đặt. Ở chế độ bán hàng, Xiaoe không tham gia đăng khóa học.

Hoàn tiền của ngày đã kết thúc lấy từ thống kê hàng ngày. Cần hoàn tiền trong ngày thì có thể điền trong `site.refundQuery` phần body của request JSON mà trang quản trị "biểu đồ xu hướng hoàn tiền" của cửa hàng hiện tại đang truy vấn (chỉ cần body của request, không cần header hay Cookie). Khi đồng bộ sẽ tự thay ngày, lấy theo trường "số tiền hoàn". Khi thiếu báo cáo trong ngày hoặc thiếu dữ liệu, hoàn tiền và số tiền thanh toán ròng hiển thị là "–". Mỗi database bán hàng gắn với một cửa hàng, khi đổi cửa hàng hãy dùng đường dẫn database `MAITIAN_DB` riêng.

</details>

<details>
<summary><b>Nối website của chính bạn (tùy chọn, phát triển thêm)</b></summary>

Không cấu hình `config.site` thì tắt toàn bộ mục này, trên trang web không hiển thị thẻ website, trang "Chuyển đổi" chỉ giải thích cách nối. Muốn xem chuyển đổi:

1. Skill đăng bài sẽ gắn `utm_campaign=<chủ đề>-<số thứ tự>` lên link của Bilibili, YouTube, X; website của bạn ghi lại tham số này từ lần truy cập đầu tiên của khách, khi đăng ký và đặt hàng thì lưu cùng.
2. Website cung cấp hai API chỉ đọc cho Maitian (dùng trạng thái đăng nhập quản trị trong Chrome chuyên dụng để gọi), các trường xem chú thích ở đầu [`src/site.mjs`](src/site.mjs).
3. Trong `config.site` điền địa chỉ website và đường dẫn API. Cũng có thể sửa trực tiếp trong trang web "Hệ thống → Tích hợp", bấm "Kiểm tra kết nối", lưu là có hiệu lực (không cần khởi động lại daemon).

Tác giả dùng website khóa học của mình làm ví dụ; cấu trúc website của bạn khác thì sửa `src/site.mjs` và trang chuyển đổi là được.

</details>

<details>
<summary><b>Truy cập từ xa (tùy chọn)</b></summary>

`scripts/install-launchd.sh --tunnel` sẽ cài một tunnel cloudflared, địa chỉ đẩy lên Feishu (bản VN: Telegram).

- **Tên miền cố định (khuyên dùng)**: Sau khi giao tên miền cho Cloudflare, chạy `cloudflared tunnel login`, `cloudflared tunnel create maitian`, `cloudflared tunnel route dns maitian maitian.tên-miền-của-bạn`, thêm `"tunnel": { "name": "maitian", "hostname": "maitian.tên-miền-của-bạn" }` trong `config.json`. Địa chỉ không bao giờ đổi, nên thêm một lớp đăng nhập bằng mã xác minh email trong Cloudflare Zero Trust (Access → ứng dụng Self-hosted), rồi điền tên miền nhóm và AUD Tag của ứng dụng trong `web.access` của `config.json`: Maitian sẽ xác minh chứng chỉ đăng nhập do Access cấp, trên điện thoại nhập email nhận mã xác minh là vào được, không cần mang theo `?key=` nữa.
- **Đăng nhập bằng mã xác minh Feishu (khuyên dùng, không cần cấu hình)** (bản VN: Telegram thay Feishu, giá trị config vẫn là `"login": "feishu"`): Thêm `"login": "feishu"` trong `web` của `config.json`. Mở Maitian từ xa sẽ tới trang đăng nhập trước, bấm "Gửi mã xác minh", mã 6 số đẩy lên nhóm Feishu, nhập xong thiết bị này nhớ 30 ngày; mã xác minh có hiệu lực 5 phút, chỉ dùng được một lần, sai 5 lần thì hủy, trong 60 giây chỉ gửi được một lần. Khẩu lệnh `?key=` vẫn dùng được làm dự phòng. Webhook Feishu và công tắc này cũng có thể sửa, bấm "Kiểm tra gửi" trong trang web "Hệ thống → Tích hợp", lưu là có hiệu lực.
- **Tunnel nhanh (mặc định)**: Không cấu hình `tunnel` thì dùng `https://xxx.trycloudflare.com`, không cần tài khoản, nhưng mỗi lần khởi động lại địa chỉ sẽ đổi.

</details>

## Tiện ích trên điện thoại (tùy chọn)

Hiển thị thường trực trên màn hình chính / màn hình khóa iPhone: follower toàn nền tảng, follower tăng hôm nay, lượt xem tập mới nhất, lượt đăng ký và doanh thu 7 ngày gần nhất của website, chạm một cái là mở Maitian.

1. Trong `web` của `config.json` thêm `"widgetToken": "<một chuỗi ký tự ngẫu nhiên>"` (mật khẩu chỉ đọc, chỉ đọc được các con số tổng hợp ở `/api/widget`); muốn hiển thị avatar và tên ký trên tiện ích thì thêm `"avatar": "data/avatar.jpg"`, `"owner": "Tên của bạn"` (cỡ trung, cỡ lớn còn hiển thị ảnh bìa tập mới nhất)
2. Đăng nhập Maitian trên điện thoại rồi mở `/widget`, làm theo hướng dẫn trên trang để cài [Scriptable](https://apps.apple.com/app/scriptable/id1405459188), copy script (địa chỉ và mật khẩu đã điền sẵn). Thứ copy được là một loader: mỗi lần làm mới sẽ kéo `scripts/widget/maitian-widget.js` mới nhất từ `/api/widget/code` của Maitian về chạy, sau này đổi kiểu dáng thì trên điện thoại tự có hiệu lực, kéo không được thì dùng bản đã lưu lần trước
3. Thêm tiện ích Scriptable trên màn hình chính (nhỏ / vừa / lớn), màn hình khóa cũng thêm được (dải dài / tròn / một dòng), chọn Script đó

Ngoài ra, trong Safari chọn "Chia sẻ → Thêm vào Màn hình chính" có thể dùng Maitian như một App (toàn màn hình, có icon mầm non).

## Dữ liệu và quyền riêng tư

- `config.json`, `data/` (database, log), `chrome-profile/` (trạng thái đăng nhập từng nền tảng) đều không đưa vào git.
- Maitian chỉ đọc dữ liệu trang quản trị của chính tài khoản bạn, không làm tự động tương tác, không chạm vào tài khoản của người khác.
- Ở cuối trình hướng dẫn cài đặt, trong thông báo lỗi (mỗi ngày tối đa một lần) và trang "Chuyển đổi" khi chưa nối website, có một link tới website kiến thức và nhóm trao đổi của tác giả, kèm tham số utm, chỉ để website kiến thức biết khách tới từ Maitian; bản thân Maitian không gửi lên bất kỳ dữ liệu nào. Không muốn thấy thì thêm `"learnLinks": false` trong `config.json`.

## Tác giả

<p align="center"><a href="https://www.mdldm.club/ai-course-promotion?utm_source=github&utm_medium=readme&utm_campaign=maitian-readme"><img src="docs/readme/author.png" alt="麦当 mdldm · Blogger dạy AI Agent / AI Coding từ con số 0 · Website kiến thức mdldm.club" /></a></p>

Tôi là 麦当, làm hướng dẫn AI Agent / AI Coding từ con số 0. Maitian được dựng từng chút một theo đúng quy trình đăng bài của chính tôi, vừa đăng video vừa sửa.

- 📚 **Website kiến thức [mdldm.club](https://www.mdldm.club/ai-course-promotion?utm_source=github&utm_medium=readme&utm_campaign=maitian-readme)**: Khóa học AI Agent từ con số 0 + livestream hàng tuần. Maitian dựng như thế nào, dữ liệu thu ra sao, nối với project của chính bạn như thế nào — trong khóa học nói kỹ hơn.
- 🎬 Bilibili / Xiaohongshu / Douyin / Video Channels: tìm "麦当mdldm"
- ▶️ [YouTube](https://www.youtube.com/channel/UCOz23ZQMefLAgDdnraGV2RQ) · 𝕏 [@czzzzzzJ_](https://x.com/czzzzzzJ_)

### Nhóm trao đổi

Muốn cùng trò chuyện về Maitian, vận hành đa nền tảng, quét mã WeChat để vào nhóm (nhóm 1–5 đã đầy, hiện đang mở nhóm 6):

<p align="center"><img src="docs/readme/qr-group.jpg" width="260" alt="Nhóm WeChat: Nhóm Maitian 6 của 麦当 mdldm" /></p>

> Mã nhóm WeChat có hiệu lực 7 ngày (mã này quét được trước ngày 27 tháng 11), tôi sẽ thay định kỳ; quét không vào được thì mở một Issue gọi tôi một tiếng.

Thấy hữu ích thì bấm ⭐ Star, đó là động lực để tôi tiếp tục sửa; gặp vấn đề thì mở thẳng [Issue](https://github.com/CzzzzzzJ/mdldm-maitian/issues).

## Star History

<a href="https://www.star-history.com/?repos=czzzzzzj%2Fmdldm-maitian&type=date&releases=&legend=top-left">
 <picture>
   <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/chart?repos=czzzzzzj/mdldm-maitian&type=date&theme=dark&legend=top-left" />
   <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/chart?repos=czzzzzzj/mdldm-maitian&type=date&legend=top-left" />
   <img alt="Star History Chart" src="https://api.star-history.com/chart?repos=czzzzzzj/mdldm-maitian&type=date&legend=top-left" />
 </picture>
</a>

## License

MIT
