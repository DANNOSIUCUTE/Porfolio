---
lang: vi
slugKey: pdf-steganography-suite-v2
title: "PDF Steganography Suite v2 — Kho giấu tin & Quét pháp y PDF (DFIR)"
summary: "Bộ công cụ Python Red + Blue nâng cấp từ đồ án HCMUS sang kiến trúc Core Library, CLI và GUI PySide6 — kết hợp giấu tin chuẩn ISO 32000-1 /PieceInfo (Argon2id, HKDF-SHA256, AES-256-GCM) cùng bộ quét pháp y PDF 11 quy tắc phát hiện DFIR."
date: "2026-12"
category: "security-research"
tools:
  - "Python"
  - "pikepdf (libqpdf)"
  - "cryptography (Argon2id / AES-256-GCM)"
  - "PySide6"
  - "pytest"
mitre:
  - "T1027.003"
  - "T1027"
  - "T1070.004"
readingTime: "6 phút đọc"
repoUrl: "https://github.com/DANNOSIUCUTE/PDF-Steganography-Suite-v2"
metrics: "11 DFIR Detection Rules · Argon2id + AES-256-GCM · Core + CLI + PySide6 GUI"
isSample: false
featured: true
---

> **Bối cảnh học thuật & Đạo đức nghiên cứu:** Phát triển nâng cấp từ nguyên mẫu `STEGO_PDF_V1` thuộc đồ án môn *An toàn và Phục hồi dữ liệu* tại Trường ĐH Khoa học Tự nhiên — ĐHQG TP.HCM. Công cụ chỉ phục vụ mục đích học tập, nghiên cứu an toàn thông tin và phân tích pháp y số (DFIR).

## 1. Tổng quan & Kiến trúc module

**PDF Steganography Suite v2** (`pdfstego`) tái cấu trúc đồ án v1 thành bộ công cụ **Red + Blue** gồm 3 tầng tách biệt: **Core Library**, **CLI (`python -m pdfstego`)** và **Desktop GUI PySide6** chạy tác vụ nền bằng `QThread` (không đơ giao diện).

```text
pdfstego/
├── exceptions.py          # Hệ thống ngoại lệ rõ ràng (Auth, Integrity, UnsafePath, ZipBomb)
├── models.py              # Dataclasses cho bản ghi Vault & báo cáo Pháp y
├── utils.py               # Chống Path Traversal, bounded zlib, Shannon entropy, SHA-256
├── crypto.py              # Argon2id + HKDF-SHA256 + AES-256-GCM (AEAD)
├── carrier/
│   ├── base.py            # Strategy interface (BaseVault)
│   └── pieceinfo.py       # ISO 32000-1 §14.5 /PieceInfo chia mảnh theo trang & Hard Delete
├── scanner/
│   ├── analyzer.py        # Bộ quét pháp y PDF 11 quy tắc (điểm rủi ro 0–100)
│   └── report.py          # Xuất báo cáo JSON / Markdown / Text
├── cli.py                 # Giao diện dòng lệnh (hide, list, extract, delete, verify, scan)
└── gui/
    ├── workers.py         # QThread background workers
    └── app.py             # GUI PySide6 2 tab (Stego Vault & Forensic Scanner)
tests/                     # Bộ kiểm thử tự động bằng pytest
```

## 2. Nâng cấp bảo mật so với bản v1 (`STEGO_PDF_V1`)

| Tiêu chí | Bản v1 (Nguyên mẫu) | Bản v2 (`pdfstego`) |
| :--- | :--- | :--- |
| **Vị trí giấu tin** | `/Root/Names/Stego` (sai chuẩn ISO) | `/PieceInfo/<AppKey>/Private` + `/LastModified` (chuẩn ISO 32000-1 §14.5), chia mảnh theo trang |
| **Mã hóa & Metadata** | Plaintext JSON + chữ ký `STEGO_PDF_V1` | **Argon2id** + **HKDF-SHA256** + **AES-256-GCM**, không còn chữ ký plaintext |
| **Xóa dữ liệu** | Xóa logic (`deleted=True`), dữ liệu vẫn còn | **Hard Delete** + full clean rewrite (`object_stream_mode=generate`), không lưu incremental |
| **An toàn giải nén** | Không giới hạn (lỗ hổng Zip-bomb) | `bounded_decompress` + kiểm tra toàn vẹn SHA-256 từng bản ghi |
| **An toàn trích xuất** | Dễ bị Path Traversal | `safe_extract_path` chặn `..`, đường dẫn tuyệt đối, null byte và tên thiết bị Windows |
| **Quản lý bản ghi** | Lấy tên từ UI string, dễ trùng tên | Định danh duy nhất bằng UUID |
| **Phòng thủ / Pháp y** | Chưa có | Tích hợp **PDF Forensic Scanner** 11 DFIR detection rules bắt cả dấu vết v1 lẫn bất thường cấu trúc |

## 3. Bộ quét pháp y PDF (Blue Team — Điểm rủi ro 0–100)

Mô-đun `pdfstego/scanner/analyzer.py` kiểm tra byte thô, cảnh báo cấu trúc từ `libqpdf`, khóa từ điển `/Root`, độ hỗn loạn entropy và dữ liệu trong `/PieceInfo` để chấm điểm rủi ro `0–100` và xuất báo cáo JSON / Markdown / Text:

| Quy tắc phát hiện (Rule) | Mức độ | Điểm | Dấu hiệu nhận diện |
| :--- | :--- | :---: | :--- |
| `LEGACY_STEGO_SIGNATURE` | CRITICAL | `+50` | Chữ ký `STEGO_PDF_V1` / `STEGO_PDF_` ở byte thô hoặc stream đã giải mã |
| `EOF_TRAILING_DATA` | HIGH / MED / LOW | `+35/+20/+10` | Dữ liệu giấu sau marker `%%EOF` cuối cùng |
| `NON_STANDARD_NAMES_KEYS` | HIGH | `+35` | Key bất thường trong `/Root/Names` (ví dụ `/Stego`) |
| `NON_STANDARD_CATALOG_KEYS` | HIGH | `+30` | Key lạ không thuộc chuẩn ISO 32000-1 trong `/Root` |
| `ORPHAN_OBJECTS` | HIGH / LOW | `+30/+10` | Object/stream mồ côi không truy cập được từ trailer |
| `PDF_STRUCTURE_WARNINGS` | HIGH / MED | `+30/+15` | Cảnh báo bất thường cấu trúc do `libqpdf` phát hiện |
| `INCREMENTAL_UPDATES` | MEDIUM / LOW | `+20/+10` | Nhiều phiên bản `%%EOF` giữ lại lịch sử sửa đổi cũ |
| `SUSPICIOUS_COMMENTS` | MEDIUM | `+20` | Comment PDF dài bất thường ngoài vùng stream |
| `HIGH_ENTROPY_STREAM` | MEDIUM | `+20` | Stream không phải ảnh/font nhưng có entropy giải mã cao |
| `PIECEINFO_MISSING_LASTMODIFIED` | MEDIUM | `+15` | `/PieceInfo` thiếu `/LastModified` (sai chuẩn §14.5) |
| `PIECEINFO_INSPECTION` | MED / LOW / INFO | `+25/+12/0` | Đánh giá heuristic dữ liệu entropy cao bên trong `/PieceInfo` |

## 4. Sử dụng CLI & Giao diện PySide6

```powershell
# Giấu tệp vào PDF (tạo PDF mới, phân tán mảnh qua các trang)
python -m pdfstego hide input.pdf secret.txt -o output.pdf -p "MatKhauManh!"

# Liệt kê và trích xuất an toàn
python -m pdfstego list output.pdf -p "MatKhauManh!"
python -m pdfstego extract output.pdf secret.txt .\extracted -p "MatKhauManh!"

# Xóa vĩnh viễn (Hard Delete + clean rewrite) và kiểm tra cấu trúc qpdf
python -m pdfstego delete output.pdf secret.txt -p "MatKhauManh!"
python -m pdfstego verify output.pdf

# Quét pháp y DFIR và xuất báo cáo Markdown
python -m pdfstego scan output.pdf --format markdown -o report.md
```

Giao diện đồ họa **PySide6** (`python pdf_stego_gui.py`) gồm 2 tab (**Stego Vault** hỗ trợ kéo-thả, tùy chỉnh `App Key`, kích thước mảnh, Hard Delete, kiểm tra `qpdf` và **Forensic Scanner** hiển thị điểm rủi ro 0–100, chi tiết JSON, xuất báo cáo Markdown/JSON), đi kèm bộ kiểm thử tự động `pytest`.
