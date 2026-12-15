---
lang: vi
slugKey: danno-ids
title: "DannoIDS — Hệ thống phát hiện xâm nhập ứng dụng Web bằng Machine Learning"
summary: "Hệ thống Web IDS thời gian thực xây dựng bằng Python, LightGBM và bộ phân tích chuẩn hóa Zero-Trust 4 định dạng đầu vào thành 30 đặc trưng — đạt độ chính xác 98,06%, Macro F1 0,9586 với độ trễ <0,85 ms và tự động chặn IP qua Nginx."
date: "2026-10 — 2026-11"
category: "detection"
tools:
  - "Python"
  - "LightGBM"
  - "Scikit-learn"
  - "Zero-Trust Parser"
  - "Nginx WAF"
  - "REST API"
mitre:
  - "T1190"
  - "T1110"
  - "T1595"
readingTime: "6 phút đọc"
repoUrl: "https://github.com/DANNOSIUCUTE/DannoIDS"
metrics: "Độ chính xác 98,06% · Macro F1 0,9586 · Độ trễ <0,85 ms"
isSample: false
featured: true
---

## 1. Tổng quan & Bài toán thực tế

Các Web Application Firewall (WAF) truyền thống chỉ dựa trên biểu thức chính quy (Regex) cố định thường tốn nhiều công sức bảo trì rule, dễ bị qua mặt bởi kỹ thuật che giấu payload (như chèn bình luận `/**/` trong SQL, mã hóa URL hai lớp, chuỗi Unicode trong JSON) và dễ tạo cảnh báo giả (False Positive) trên lưu lượng hợp lệ.

**DannoIDS** giải quyết bài toán này bằng kiến trúc tách lớp gồm: **Bộ phân tích dữ liệu theo hướng Zero Trust** (`request_parser.py`), **pipeline trích xuất 30 đặc trưng** (`detector.py`) kết hợp **mô hình phân loại đa lớp LightGBM**, mở rộng với bộ theo dõi hành vi IP theo cửa sổ trượt 60 giây (`behavior_tracker.py`), giám sát log thời gian thực (`live_monitor.py`) và tích hợp chặn chủ động trên Nginx (`web_app.py`).

## 2. Kiến trúc 4 giai đoạn phát hiện & ngăn chặn

```text
Dữ liệu đầu vào (Raw URL / HTTP / cURL / Access Log)
  │
  ▼
Giai đoạn 1: Zero-Trust Parser & Chuẩn hóa (request_parser.py)
  • Giải mã đệ quy đa lớp URL & HTML entity (tối đa 3 lượt)
  • Tự nhận diện Raw JSON, HTTP theo RFC 7230 và cURL AST (không thực thi shell)
  • Đầu ra: NormalizedRequest { method, url, path, query, headers, body }
  │
  ▼
Giai đoạn 2: Trích xuất 30 đặc trưng thống nhất (detector.py)
  • Dùng chung extract_features() giữa huấn luyện và vận hành (không lệch phân phối)
  • Làm phẳng JSON body + che giá trị JWT token để giảm False Positive
  • 30 đặc trưng: 7 cấu trúc, 6 thống kê/entropy, 5 kỹ thuật che giấu, 12 heuristic tấn công
  │
  ▼
Giai đoạn 3: Bộ suy luận đa lớp LightGBM
  • 6 nhóm: Normal, SQLi, XSS, Command Injection, Path Traversal/LFI, Other
  • Giải thích Top LightGBM Drivers qua pred_contrib=True
  • Định vị chính xác thành phần chứa mối đe dọa (Body, Query, Path, Headers)
  │
  ▼
Giai đoạn 4: Theo dõi hành vi IP & Ngăn chặn chủ động (behavior_tracker.py / web_app.py)
  • Cửa sổ trượt 60s: Brute-Force, 404 Fuzzing, Scanner (Gobuster, Nikto), High-Rate Burst
  • Chấm điểm rủi ro IP (0–100) -> CLEAN / SUSPICIOUS / BLOCKED (Risk >= 70)
  • Tự động xuất nginx_blocklist.conf, cổng /api/auth_request và gửi cảnh báo Webhook SOC
```

## 3. Chuẩn hóa 4 định dạng đầu vào & Ma trận 30 đặc trưng

### Bốn định dạng đầu vào được hỗ trợ

| Định dạng | Cơ chế xử lý | Mục đích sử dụng |
| :--- | :--- | :--- |
| **Raw URL / JSON** | Tách scheme, path, query hoặc nhận diện `raw_json` độc lập | Kiểm tra nhanh URL và payload API JSON |
| **Raw HTTP Request** | Phân tích đầy đủ theo chuẩn RFC 7230 (method, URI, headers, body) | Kiểm tra request thu được từ proxy / Burp / OWASP ZAP |
| **cURL Command** | Bộ tách cú pháp trừu tượng (`shlex`, tuyệt đối không chạy shell) | Kiểm tra an toàn các PoC dạng cURL, giữ nguyên escape `\u003c` |
| **Log Nginx / Apache** | Hỗ trợ Common Log Format, Combined Log Format và định dạng tùy chỉnh | Kiểm toán file log ngoại tuyến hoặc theo dõi `tail -f` trực tiếp |

### 30 đặc trưng từ vựng, entropy và kỹ thuật che giấu

1. **Cấu trúc & Hình thái (7):** `length`, `path_length`, `query_length`, `path_depth`, `max_param_length`, `avg_param_length`, `uppercase_ratio` (phát hiện kỹ thuật trộn chữ hoa/thường như `sElEcT`).
2. **Thống kê & Entropy (6):** `special_char_count`, `special_ratio`, `num_digits`, `num_params`, `entropy` (Shannon Entropy nhận diện chuỗi mã hóa/shellcode) và `non_ascii_count`.
3. **Chỉ dấu che giấu trên dữ liệu thô (5):** `percent_encoding`, `has_encoded`, `double_encoded` (`%2527`), `has_null_byte` (`%00`, `\x00`) và `has_unicode_escape` (`\u0027`, `\u003c`).
4. **Heuristic & Chữ ký tấn công (12):** Từ khóa SQL theo ngữ cảnh mệnh đề (bắt cả `/**/`), vector JS/DOM, lệnh hệ điều hành, leo thư mục (`../`, `..\`), dấu nháy đơn, `is_brute`, đường dẫn nhạy cảm (`/admin`, `/.env`, `/.git`, `/wp-login`, `/phpmyadmin`), NoSQLi (`$where`, `$ne`), SSTI (`{{...}}`, `${...}`), XXE (`<!ENTITY`) và SSRF (`169.254.169.254`, `127.0.0.1`, `file://`).

## 4. Tập dữ liệu huấn luyện & Kết quả Benchmark

Mô hình được huấn luyện và đánh giá trên **123.698 HTTP Request** từ nhiều nguồn thực tế: **SR-BH 2020** (42.587 request đã làm sạch theo chuẩn CAPEC), **OWASP CRS Regression Tests** (3.686 ca kiểm thử chống né tránh và giảm báo động giả), bộ payload PayloadsAllTheThings, lưu lượng REST/JSON/JWT hợp lệ và các biến thể tấn công hiện đại.

| Chỉ số đánh giá | Kết quả đo thực tế |
| :--- | :--- |
| **Kiến trúc mô hình** | LightGBM Multi-Class Classifier (6 nhóm) |
| **Kích thước tập dữ liệu** | 123.698 HTTP Request |
| **Thời gian huấn luyện** | 3,36 giây |
| **Độ chính xác đa lớp (Test Accuracy)** | **98,06%** |
| **Độ chính xác nhị phân (Attack vs. Normal)** | **98,84%** |
| **Macro F1-Score** | **0,9586** |
| **Độ trễ suy luận trung bình** | **< 0,85 ms / request** |
| **Thông lượng xử lý (1 nhân CPU)** | **> 1.100 request / giây** |

## 5. Vận hành SOC & Ngăn chặn chủ động

- **Theo dõi hành vi IP cửa sổ trượt 60 giây (`behavior_tracker.py`):** Gom nhóm hành vi dò mật khẩu Brute-force, quét 404 hàng loạt và User-Agent công cụ rà quét (`Gobuster`, `Nikto`) để tính điểm rủi ro IP (`0–100`).
- **Tự động cập nhật danh sách chặn Nginx & Inline WAF:** Khi IP đạt ngưỡng `BLOCKED` (`Risk >= 70`), hệ thống tự động ghi chỉ thị `deny <ip>;` vào `nginx_blocklist.conf`, đồng thời cung cấp endpoint `/api/auth_request` cho phép Nginx chặn đồng bộ (`200` cho phép / `403` từ chối).
- **Khả năng giải thích & Vòng phản hồi False Positive:** Sử dụng `pred_contrib` hiển thị nhóm đặc trưng đóng góp chính vào cảnh báo và cung cấp API `POST /api/feedback` ghi nhận báo động sai vào `false_positives.jsonl` để tái huấn luyện.
