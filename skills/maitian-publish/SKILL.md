---
name: maitian-publish
description: Quy trình đăng bài của Maitian VN: đưa một video đã dựng xong thành素材 đăng bài cho từng nền tảng (TikTok/Facebook/YouTube/X/Instagram/Threads, website tự có tùy chọn), giao cho Maitian đăng theo lịch, lấy link và đo hiệu quả. Từ khóa kích hoạt: đăng bài, soạn đăng bài, thành phẩm đăng nền tảng, phân phối đa nền tảng, vào đăng bài, publish.
---

# Maitian VN · Quy trình đăng bài

> Dùng chung với [Maitian](https://github.com/CzzzzzzJ/mdldm-maitian) (lên lịch và đo dữ liệu) và [Trợ lý đăng bài Maitian](https://chromewebstore.google.com/detail/eaaipbilkhibicihiollecmbpneikpnj) (extension Chrome, điền form từng nền tảng).
> Đây là bản Việt Nam. Các nền tảng Trung Quốc (Bilibili / Douyin / Xiaohongshu / Channels) đã tắt mặc định trong `config.json` (`disabled`), code vẫn giữ để rollback, nhưng skill này không viết素材 cho chúng nữa.
> Sở thích riêng của bạn (giọng văn, tên tài khoản, link dẫn, mẫu ảnh bìa) viết trong skill cá nhân của bạn, mở đầu ghi "đọc maitian-publish trước, rồi làm theo file này để ghi đè".

## Ba bên phân công

| Ai | Làm gì |
|---|---|
| Skill này (trợ lý AI) | Xem video, viết caption từng nền tảng, chốt ảnh bìa, tạo project đăng bài và kiểm tra, giao cho Maitian |
| Trợ lý đăng bài Maitian (extension) | Mở trang đăng của từng nền tảng, tải video và ảnh bìa, điền caption, hẹn giờ |
| Maitian | Khi nào chạy, chạy tới đâu, chống đăng trùng, chờ bạn bấm đăng, tới giờ lấy link, mỗi ngày đo lượt xem/follower, gửi thông báo Telegram |

## Quy trình (theo thứ tự, không bỏ bước)

```
① Xem video → ② Viết file素材 đăng bài (md) → ③ Chốt ảnh bìa → ④ Tạo project đăng bài → ⑤ Tạo publish.json và kiểm tra
→ ⑥ hub plan đưa vào lịch đăng → ⑦ hub run điền form → ⑧ Bạn bấm đăng TikTok/Facebook → ⑨ Lấy link, điền lại
```

### ① Xem video

Tìm file thành phẩm (đường dẫn, thời lượng, độ phân giải). Có phụ đề hoặc lời thoại thì lấy thành phẩm làm chuẩn để sửa lỗi: tên sản phẩm, tên người, chữ chuyển giọng sai đều sửa cho đúng. Ghi lại mốc thời gian các chương.

### ② Viết file素材 đăng bài (md)

Một tập một file md, tên chương và tên trường in đậm phải viết đúng như dưới đây, vì `make-publish` dựa vào đó để lấy caption:

```markdown
# Tên series · Tập N｜Tiêu đề tập này

> Số thứ tự：N
> Hẹn đăng：2026-11-27 19:30          ← không hẹn giờ thì xóa dòng này
> Video thành phẩm：/path/to/thanh-pham.mp4

## Ba、TikTok
**Caption：**
…… (câu mở đầu gây tò mò, nội dung chính, CTA nhẹ)
……
#hashtag1 #hashtag2 #fyp #viral

## Bốn、Facebook
**Caption：**
……
Link: https://...

## Năm、YouTube
**Tiêu đề：**
……（≤100 ký tự）
**Mô tả：**
……（mở đầu giới thiệu → link → các chương → kết thúc）
**Thẻ tag：**
tag1, tag2, tag3

## Sáu、X
Cả mục này chính là bài đăng (≤280 ký tự, hoặc dài hơn nếu dùng Premium)

## Bảy、Instagram       ← tùy chọn
Cả mục này chính là caption (≤2200 ký tự, hashtag ≤30 cái, viết ở cuối; link không bấm được, ghi "link ở bio")

## Tám、Threads       ← tùy chọn
**Chủ đề：** một chủ đề (tùy chọn, chỉ 1 cái)
Phần còn lại của mục này chính là bài đăng (≤500 ký tự, ≤5 link; dòng bắt đầu bằng "> " sẽ không được đăng)

## Chín、Website          ← tùy chọn: chỉ viết khi đã nối website của mình
**Series：** Tên series
**Miễn phí / VIP：** Miễn phí
**Tiêu đề：**
**Mô tả：**
**Mô tả chi tiết：**
```

Quy tắc từng nền tảng (đúc kết thực chiến):

- **TikTok**: caption ≤2200 ký tự (kể cả hashtag), hashtag mạnh, CTA nhẹ ("follow để xem tập sau", "bình luận số 1 nếu bạn cũng vậy"), link để ở bio, không nhét link vào caption. Video dọc 9:16, tối đa 60 phút. Hashtag ưu tiên tiếng Việt + tiếng Anh phổ biến ở Việt Nam (ví dụ `#learnontiktok #xuhuong #fyp`), hashtag đầu tiên là tên tài khoản.
- **Facebook**: caption viết dài được, được để link, kêu gọi hành động rõ ràng ("xem chi tiết tại link", "nhắn tin cho page"). Reels dọc 9:16, tối đa 90 phút. Link mang `utm_source=facebook&utm_medium=video&utm_campaign=<chủ đề>-<số tập>`.
- **YouTube**: tiêu đề ≤100 ký tự, mô tả có các chương + link + hashtag, không dùng `<` `>`. Shorts dọc 9:16, video dài tối đa theo giới hạn tài khoản. Link mang `utm_source=youtube`.
- **X**: ≤280 ký tự (Premium thì dài hơn), link được tính 23 ký tự. Link mang `utm_source=x`.
- **Instagram**: caption ≤2200 ký tự, hashtag ≤30 cái ở cuối; video đăng web sẽ thành Reels, ngang giữ nguyên tỉ lệ, dùng ảnh bìa 16:9; video tối đa 20 phút, file tối đa 1GB — quá giới hạn thì xuất trước một bản `thanh-pham-ig.mp4` bỏ vào project (`make-publish` sẽ nhắc và tự dùng bản đó cho IG).
- **Threads**: cùng tài khoản với Instagram. Một bài tối đa 500 ký tự, 5 link, 1 chủ đề (viết ở dòng "**Chủ đề：**", hashtag #xx trong nội dung sẽ không thành chủ đề); dùng đủ bản video thành phẩm (video tối đa 5 phút); được để link website/kho code, link website mang `utm_source=threads`. Đăng web không tự hẹn giờ: tập nào có hẹn giờ sẽ dừng ở trạng thái "chờ bạn đăng".
- **Link và UTM**: chỉ đặt link ở nền tảng cho phép (TikTok để bio, Facebook/YouTube/X/Instagram/Threads được đặt link). Mọi link về website đều mang `utm_source=tiktok|youtube|facebook|instagram|x|threads&utm_medium=video&utm_campaign=<chủ đề>-<số tập>`, Maitian dựa vào `utm_campaign` để quy đổi chuyển đổi về đúng tập.
- **Cấm từ ngữ Trung Quốc** trong caption và hashtag: không dùng từ, tên nền tảng hay câu chữ tiếng Trung; hashtag ưu tiên tiếng Việt + tiếng Anh phổ biến ở Việt Nam.
- Mỗi nền tảng có tag/topic thì tag đầu tiên là tên tài khoản (`make-publish --require <tên tài khoản>` sẽ kiểm tra).
- Viết như đang kể cho bạn bè nghe: vì sao làm, vài ví dụ thật, những lỗi đã gặp; ít emoji, ít liệt kê khô.

### ③ Chốt ảnh bìa (cửa kiểm soát)

Viết xong caption thì đưa trước 2–3 bộ chữ ảnh bìa để người dùng chọn, chốt xong mới làm ảnh. Yêu cầu ảnh bìa: chữ chính đủ lớn (xem thumbnail trên điện thoại vẫn đọc được), làm 2 tấm: dọc 3:4 và ngang 4:3; ảnh 16:9 cho YouTube/Facebook/TikTok tạo từ tấm 4:3 bằng cách chèn nền mờ 2 bên:

```bash
ffmpeg -v error -y -i bia/cover-4x3.png -filter_complex "[0]scale=1920:1080:force_original_aspect_ratio=increase,crop=1920:1080,boxblur=40:2,eq=brightness=-0.06[bg];[0]scale=-2:1080[fg];[bg][fg]overlay=(W-w)/2:0" -q:v 3 bia/cover-16x9.jpg
```

### ④ Tạo project đăng bài

```
<rootPath>/<Series>/<Tập>/
  thanh-pham.mp4            đặt tên thống nhất là tên này (trong publish.json là "thanh-pham.mp4", make-publish tìm file "成片.mp4" — xem lưu ý dưới)
  phu-de.srt                tùy chọn
  noi-dung-dang-bai.md      bản sao lưu của ②
  bia/cover-3x4.png  cover-4x3.png  cover-16x9.jpg
```

> Tên file: `make-publish` chấp nhận cả tên Việt Nam (`thanh-pham.mp4`, `noi-dung-dang-bai.md`, thư mục `bia/`, `phu-de.srt`) lẫn tên gốc (`成片.mp4`, `发布素材.md`, `封面/`, `字幕.srt`). Dùng tên Việt Nam cho project mới.

- Xuất xong chuẩn hóa âm lượng về -16 LUFS (chỉ mã hóa lại âm thanh), và **bắt buộc faststart** (`-movflags +faststart`), nếu không TikTok/Facebook sẽ báo không có dữ liệu video hoặc không hiện form đăng.
- Copy sang NAS thì dùng `cp -X`; file lớn báo `fcopyfile failed` thì dùng `cat nguồn > đích`, copy xong đối chiếu kích thước.

### ⑤ Tạo publish.json và kiểm tra

```bash
node <maitian>/src/make-publish.mjs "<noi-dung-dang-bai.md>" "<thư mục project>" --require <tên tài khoản>
node <maitian>/src/validate.mjs "<thư mục project>"
```

Có ❌ thì sửa file md rồi tạo lại, đến khi "✅ Kiểm tra đạt"; ⚠️ thì đọc từng dòng. Nền tảng nào tập này không đăng thì trong `publish.json` thêm `"skip": "lý do"`.

### ⑥ Đưa vào lịch đăng

```bash
node <maitian>/src/hub.mjs plan "<thư mục project>"
```

Trên trang quản lý Maitian sẽ thấy tập này (mục "Kế hoạch đăng"), các nền tảng đều ở trạng thái "Đã lên kế hoạch". Không plan tay cũng được: tiến trình nền quét `rootPath` mỗi 30 phút, project nào hẹn giờ trong tương lai sẽ tự vào lịch.

### ⑦ Chạy đăng

```bash
node <maitian>/src/hub.mjs run "<thư mục project>"     # chạy nền
```

Maitian kiểm tra đăng nhập trước, rồi đăng theo từng đợt (tránh nhiều nền tảng cùng tải làm nghẽn băng thông), chống đăng trùng. X, YouTube, Instagram, Threads đọc lại khớp rồi tự gửi; **TikTok, Facebook chỉ điền form rồi dừng**, gửi thông báo Telegram để bạn tự bấm đăng.

- **Đăng nhập**: trước khi chạy kiểm tra một lượt nền tảng cần chạy, nền tảng nào chưa đăng nhập thì báo Telegram ngay, các nền tảng khác vẫn chạy; bạn quét mã xong trong 20 phút Maitian sẽ tự chạy bù. Tiến trình nền cũng kiểm tra lại vào tối hôm trước lúc 20h.
- **Tự gửi bị kẹt** (trang đã điền xong mà Maitian chưa bấm): dùng `hub submit <id> <instagram|threads|youtube|x>` để gửi riêng một lần. Lệnh này kiểm tra trùng trước, yêu cầu trong Chrome chuyên dụng chỉ có đúng một trang đăng đã điền sẵn, rồi chụp màn hình lưu, đối chiếu, bấm một lần, ghi trạng thái. Đừng tự viết script khác để bấm, dễ đăng trùng.
- **Instagram kiểm tra trùng**: Reels đang hẹn giờ không nằm trong danh sách trang chính, Maitian sẽ vào trang "nội dung đã hẹn" (`instagram.com/scheduled_content/`) để lật tới tuần hẹn giờ đó mà đối chiếu.
- **Website tự có không có hẹn giờ**: tạo khóa xong là lên sóng. Muốn hội viên xem trước thì thêm `--now` (`hub run <thư mục> --only zsz --now`), nếu không Maitian sẽ đợi tới 30 phút trước giờ hẹn mới tạo khóa.

### ⑧ Bạn bấm đăng (TikTok + Facebook)

Trước khi bấm kiểm tra: chỗ nào tích được "nội dung gốc" thì tích; giờ hẹn có đúng không. Bấm xong vào trang quản lý video xem lại giờ hẹn mà nền tảng ghi nhận — thỉnh thoảng nền tảng tự đổi sang giờ khác, lúc lấy link Maitian cũng sẽ đối chiếu và báo.

### ⑨ Lấy link, điền lại

Tới giờ tiến trình nền tự lấy link, ghi lại vào `发布记录.json` và dòng "Đã đăng" ở đầu file素材 đăng bài. Làm tay: `hub sync <id>`. Nền tảng nào không nhận ra (ví dụ tiêu đề bị sửa) thì dùng `hub mark <id> <nền tảng> published --url <link>`.

## Lằn ranh an toàn

- Chỉ thao tác tài khoản của chính bạn; không tự động bình luận, thích, nhắn tin, theo dõi.
- **Một video mỗi nền tảng chỉ đăng một lần**, lỗi thì vào nền tảng kiểm tra chắc chắn chưa đăng rồi mới chạy lại.
- **TikTok và Facebook chỉ điền form, không tự bấm đăng** — nút Đăng cuối cùng luôn do bạn bấm.
- Không lưu mật khẩu nền tảng trong code hay config. Chỉ dùng Chrome profile đã đăng nhập sẵn.
