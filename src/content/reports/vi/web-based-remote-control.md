---
lang: vi
slugKey: web-based-remote-control
title: "Hệ thống Điều khiển & Quản lý Máy tính Từ xa qua Web — Nghiên cứu C2 & Dấu vết Endpoint"
summary: "Đồ án RAT thời gian thực xây dựng bằng C# (.NET 8), ASP.NET Core và SignalR phục vụ nghiên cứu bảo mật học thuật — phân tích mô hình giao tiếp C2 qua WebSocket, lạm dụng Windows API (P/Invoke) và chỉ dấu phát hiện cho SOC."
date: "2026-03"
category: "security-research"
tools:
  - "C# (.NET 8)"
  - "ASP.NET Core"
  - "SignalR / WebSockets"
  - "Windows API (P/Invoke)"
  - "AForge.Video"
  - "GDI+"
mitre:
  - "T1059.001"
  - "T1059.003"
  - "T1056.001"
  - "T1113"
  - "T1125"
readingTime: "6 phút đọc"
repoUrl: "https://github.com/RINz-HCMUS/WebBased-Remote-Control"
metrics: "Độ trễ dưới 1 giây · .NET 8 Hub-Spoke · Đồ án HCMUS 22MMT"
isSample: false
featured: true
---

> **Bối cảnh học thuật & Miễn trừ trách nhiệm:** Đồ án Topic 04 môn Chuyên đề Tốt nghiệp Mạng máy tính (lớp 22MMT, Trường ĐH Khoa học Tự nhiên — ĐHQG TP.HCM, thực hiện cùng Võ Hữu Tuấn dưới sự hướng dẫn của thầy Đỗ Hoàng Cường). Dự án được xây dựng thuần túy cho mục đích nghiên cứu học thuật về cơ chế vận hành của công cụ điều khiển từ xa (RAT) và các dấu hiệu phát hiện trên thiết bị đầu cuối.

## 1. Mô hình Kiến trúc Hub-Spoke qua SignalR WebSocket

Hệ thống loại bỏ hoàn toàn phần mềm điều khiển riêng trên máy quản trị bằng cách đặt bộ điều phối tại **ASP.NET Core SignalR Hub** (`RemoteControlSystem/WebApp`), kết nối hai chiều theo thời gian thực với các **Client Agent chạy nền** (`RemoteControlSystem/AgentApp`) đa luồng trên máy Windows.

```text
┌─────────────────────────┐          ┌─────────────────────────────────┐          ┌──────────────────────────────┐
│ Trình duyệt Quản trị    │ ◄──────► │ WebApp (ASP.NET Core SignalR)   │ ◄──────► │ AgentApp (Máy Windows đích)  │
│ • Quản lý đa thiết bị   │  WSS /   │ • RemoteControlHub              │  WSS /   │ • Bộ xử lý lệnh đa luồng     │
│ • Shell, Webcam & File  │  HTTPS   │ • ConcurrentDictionary quản lý  │  10s HB  │ • Windows API (P/Invoke)/WMI │
└─────────────────────────┘          └─────────────────────────────────┘          └──────────────────────────────┘
```

- **Quản lý trạng thái & Heartbeat:** `RemoteControlHub` dùng `ConcurrentDictionary` lưu cặp `[AgentId : Thông tin máy]`. Mỗi `AgentApp` duy trì gói tin **Heartbeat mỗi 10 giây**; Hub đánh dấu ngắt kết nối nếu quá **60 giây** không nhận phản hồi hoặc qua sự kiện `OnDisconnectedAsync`.
- **Điều khiển đa điểm dưới 1 giây:** Lệnh từ trình duyệt được Hub ánh xạ thẳng tới `TargetConnectionId` của từng Agent, hỗ trợ thao tác đồng thời nhiều máy đích với độ trễ dưới 1 giây.

## 2. Các mô-đun kỹ thuật đã triển khai

| Mô-đun | Công nghệ / API sử dụng | Cơ chế hoạt động chính |
| :--- | :--- | :--- |
| **Quản lý Đa thiết bị** | `ConcurrentDictionary` + UTC Heartbeat (`10s` / timeout `60s`) | Theo dõi trạng thái Online/Offline đồng thời nhiều thiết bị đầu cuối |
| **Quản lý Tiến trình & Ứng dụng** | `System.Diagnostics.Process` (`MainWindowHandle != IntPtr.Zero`) | Phân tách ứng dụng có giao diện (GUI) với tiến trình nền; khởi chạy hoặc buộc dừng tiến trình |
| **Quản lý & Truyền Tệp** | `System.IO.DriveInfo` / `DirectoryInfo` + Base64 qua SignalR | Duyệt ổ đĩa, upload/download tệp trực tiếp qua WebSocket mà không cần FTP phụ trợ |
| **Livestream Webcam** | `AForge.Video.DirectShow` cô lập trên luồng `ApartmentState.STA` | Nén khung hình JPEG sang Base64 gửi về trình duyệt, tránh deadlock COM Interop Win32 |
| **Chụp ảnh Màn hình** | `System.Drawing.Graphics.CopyFromScreen()` + `Screen` | Ghi nhận ảnh màn hình desktop hiện tại thông qua Windows GDI+ |
| **Theo dõi Bàn phím (Keylogger)** | P/Invoke `user32.dll` (`GetAsyncKeyState`, chu kỳ `10ms` + `(keyState & 1) == 1`) | Ghi nhận phím bấm kể cả phím tổ hợp (`Shift`, `Ctrl`, `Alt`, `F1–F12`), tách riêng theo ID từng Agent |
| **Terminal Từ xa (Hidden Shell)** | `ProcessStartInfo` (`CreateNoWindow = true`, `RedirectStandardOutput`) | Thực thi lệnh `cmd.exe` / PowerShell ẩn cửa sổ và trả `stdout` về trình duyệt |
| **Điều khiển Nguồn** | `Process.Start("shutdown.exe", "/s /t 0")` | Khởi động lại hoặc tắt cưỡng chế thiết bị đích |

## 3. Phân tích Góc nhìn Phòng thủ & Dấu vết cho SOC Analyst

Quá trình tự xây dựng trọn vẹn cả phía Hub lẫn Agent giúp làm rõ các chỉ dấu hành vi mà đội ngũ SOC / Blue Team có thể dùng để phát hiện kết nối C2 và lạm dụng Windows API:

### Chỉ dấu Lưu lượng mạng & Kênh C2
- **WebSocket Beaconing chu kỳ cố định:** Kết nối SignalR kéo dài kèm nhịp **Heartbeat 10 giây/lần** tạo ra mẫu lưu lượng định kỳ dễ phát hiện trên log Proxy, Zeek hoặc Suricata.
- **Lưu lượng Base64 bất thường:** Dữ liệu truyền tệp và luồng ảnh màn hình/webcam được mã hóa Base64 qua WebSocket tạo các đợt tăng đột biến băng thông chiều đi (outbound) từ máy trạm người dùng.

### Chỉ dấu trên Thiết bị đầu cuối (Sysmon / EDR)
- **Khởi tạo Shell ẩn (`T1059.001` / `T1059.003`):** Sysmon Event ID `1` ghi nhận tiến trình `.NET` chạy nền sinh tiến trình con `cmd.exe /c` hoặc `powershell.exe` với cờ `CreateNoWindow = true`.
- **Thăm dò API bàn phím (`T1056.001`):** Tần suất gọi `GetAsyncKeyState` (`user32.dll`) mỗi `10ms` cho 255 mã phím ảo từ một tiến trình không có cửa sổ giao diện (`MainWindowHandle == 0`) là dấu hiệu hành vi đặc trưng để EDR cảnh báo.
- **Truy cập GDI+ & DirectShow bất thường (`T1113` / `T1125`):** Tiến trình chạy ngầm không rõ nguồn gốc truy cập thiết bị camera qua DirectShow COM hoặc liên tục gọi `CopyFromScreen` rồi đẩy dữ liệu ra mạng.
