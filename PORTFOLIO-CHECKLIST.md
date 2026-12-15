# Checklist Chuẩn Bị Portfolio — Cyber Security Engineer / SOC Analyst (Intern & Fresher)

Tài liệu này tổng hợp toàn bộ những thứ bạn cần chuẩn bị để hoàn thiện portfolio xin thực tập / việc làm **Cyber Security Engineer / SOC Analyst**, kèm hướng dẫn điền dữ liệu thật vào bộ khung web Astro song ngữ (Anh/Việt) đã được dựng sẵn trong repository này.

---

## 1. Tổng quan khung Portfolio đã dựng sẵn

Bộ khung web trong thư mục này được thiết kế tối ưu riêng cho quy trình tuyển dụng ngành An ninh mạng:

- **HR quét nhanh trong 30 giây:** Trang chính (`/en/` và `/vi/`) hiển thị ngay Tên, Vị trí mục tiêu, Tóm tắt 3 dòng, nút tải CV PDF riêng cho EN/VI, nút copy Email, tiến độ chứng chỉ **Google Cybersecurity (5/9)** và bảng kỹ năng theo 4 mảng SOC.
- **SOC Tech Lead đọc sâu kỹ thuật:** Mỗi dự án / Home Lab dẫn tới một trang báo cáo Markdown hoàn chỉnh (`/en/reports/...` và `/vi/reports/...`) có bảng kiến trúc, log thô, rule phát hiện, bảng IoC và ánh xạ **MITRE ATT&CK**.
- **Chuẩn bảo mật khi deploy Vercel:** Tệp `vercel.json` đã cấu hình sẵn các HTTP Security Headers nghiêm ngặt (`Content-Security-Policy` với `script-src 'self'`, `HSTS`, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`).

> **Lưu ý quan trọng:** 3 bài Lab / Write-up hiện tại trong web đều được gắn nhãn **`Sample Template / Bài mẫu tham khảo`** (`isSample: true`). Đừng gửi link portfolio cho nhà tuyển dụng khi vẫn còn nhãn bài mẫu — hãy dùng chúng làm khung chuẩn rồi thay bằng lab thật bạn tự chạy!

---

## 2. Checklist 5 nhóm tài liệu bạn cần chuẩn bị

### Nhóm 1: Thông tin cá nhân, Bio & CV PDF song ngữ
- [ ] **Họ tên hiển thị & Tiêu đề vai trò:** Thống nhất cách viết tên giữa Portfolio, CV, LinkedIn và GitHub (ví dụ: `Nguyen Van A — Cyber Security Engineer / SOC Analyst Intern`).
- [ ] **Tóm tắt 3 dòng (Executive Summary):** Nêu rõ bạn là sinh viên năm cuối / Fresher, đang hoàn thành **Google Cybersecurity (5/9)**, và mạnh về mảng nào (ví dụ: giám sát log SIEM, phân tích gói tin mạng, xử lý cảnh báo Tier-1).
- [ ] **Email công việc riêng & sạch sẽ:** Tạo 1 email dạng `ten.ho.sec@gmail.com` (tránh email đặt tên thiếu nghiêm túc).
- [ ] **Bảo mật thông tin cá nhân (OPSEC) trên web công khai:** Portfolio là trang web public. **Không nên** đưa số CMND/CCCD, ngày sinh, địa chỉ nhà chi tiết hay số điện thoại cá nhân lên trang web chính (SĐT có thể giữ trong file CV PDF gửi riêng nếu cần, hoặc chỉ để Email + LinkedIn trên web).
- [ ] **2 bản CV PDF đặt tên rõ ràng:**
  - `public/cv/CV-EN.pdf` (ưu tiên cho hầu hết công ty công nghệ & Security).
  - `public/cv/CV-VI.pdf` (dùng cho doanh nghiệp nội địa / HR không chuyên kỹ thuật).
- [ ] **Cập nhật thông tin Học vấn từ CV thật:** Tên trường, chuyên ngành, niên khóa dự kiến tốt nghiệp, các môn nền tảng (Mạng máy tính, Hệ điều hành, Linux, Cơ sở dữ liệu, An toàn thông tin).

---

### Nhóm 2: Chứng chỉ & Nền tảng thực hành Blue Team
Nhà tuyển dụng SOC rất thích ứng viên trung thực về tiến độ học và có bằng chứng thực hành liên tục.

- [ ] **Google Cybersecurity Professional Certificate (Coursera) — Hiện tại 5/9:**
  - Phần tiến độ `5 / 9` và 5 học phần đã xong đã được điền sẵn trên portfolio.
  - Khi bạn học xong **Course 6 (*Sound the Alarm: Detection and Response*)** và **Course 7 (*Automate Cybersecurity Tasks with Python*)**, hãy cập nhật lại con số trong `src/data/profile.ts` — đây là 2 học phần ăn điểm nhất cho vị trí SOC Analyst!
- [ ] **Tạo & gắn link 2 tài khoản thực hành Blue Team miễn phí:**
  - [ ] **TryHackMe:** Tạo profile, làm các room miễn phí thuộc nhánh *SOC Level 1* (ví dụ: *Introductory Networking*, *Linux Fundamentals*, *Wireshark*, *Splunk Basics*, *Phishing Analysis*). Lấy link `https://tryhackme.com/p/<handle>`.
  - [ ] **LetsDefend:** Tạo tài khoản miễn phí, mỗi tuần xử lý thử 2–3 cảnh báo mô phỏng trong phần *Practice / Monitoring* và ghi chép lại thành bài Write-up trên portfolio.
- [ ] **Chuẩn bị GitHub (`https://github.com/DANNOSIUCUTE`):**
  - Tạo repo công khai lưu code/rule của các bài lab (ví dụ: `wazuh-home-lab`, `soc-python-triage-tools`) để dẫn link từ portfolio hoặc CV.
  - Cập nhật profile **LinkedIn** (ảnh đại diện lịch sự, tiêu đề rõ ràng, gắn link portfolio sau khi deploy).

---

### Nhóm 3: Lộ trình 2–4 tuần tạo 3 Home Lab & Write-up thật (Khuyên làm)
Bạn không cần 10 dự án. Với vị trí Intern/Fresher SOC, **3 báo cáo chất lượng cao tự tay làm** đã đủ vượt trội so với đa số ứng viên chỉ liệt kê tên công cụ trong CV.

#### Bài 1 (Tuần 1–2): Home Lab SIEM — Phát hiện SSH Brute-Force hoặc Windows Logon Failures
- [ ] Dựng 2 máy ảo trên VirtualBox/VMware (Wazuh hoặc Splunk Free + 1 máy Ubuntu/Windows 10).
- [ ] Tự chạy mô phỏng đăng nhập sai nhiều lần từ máy khác trong mạng Host-Only.
- [ ] Chụp/trích xuất log thật, viết lại rule phát hiện hoặc câu truy vấn SPL/Wazuh XML bạn tự kiểm chứng.
- [ ] Viết thành bài `home-lab` (dựa theo mẫu `wazuh-ssh-bruteforce-lab.md`), ghi rõ IP lab nội bộ và cách gia cố hệ thống.

#### Bài 2 (Tuần 2–3): Incident Analysis — Điều tra cảnh báo Phishing hoặc Malware trên LetsDefend / TryHackMe
- [ ] Chọn 1 bài tập điều tra sự cố miễn phí trên LetsDefend, TryHackMe hoặc file PCAP từ CyberDefenders (`Brutus`, `T1566`, v.v.).
- [ ] Ghi chép theo đúng khung 5 bước mà SOC Lead muốn thấy:
  1. **Alert Summary** (Cảnh báo gì, mức độ, True/False Positive).
  2. **Evidence & Log Analysis** (Header email, lệnh PowerShell/Bash, luồng PCAP).
  3. **MITRE ATT&CK Mapping** (ví dụ `T1566.001`, `T1059.001`).
  4. **IoC Table** (IP, Domain, Hash SHA-256 — nhớ *defang* URL/IP độc hại thật kiểu `hxxp://` hoặc `[.]` để an toàn).
  5. **Containment & Remediation** (Cô lập máy, chặn IoC, khuyến nghị khắc phục theo NIST SP 800-61).

#### Bài 3 (Tuần 3–4): Detection & Tooling — Script Python phân tích Log (gắn với Course 7 Google Cybersecurity)
- [ ] Viết 1 script Python nhỏ tự đọc file log (`/var/log/auth.log`, log Apache/Nginx `access.log`, hoặc xuất báo cáo CSV/JSON các IP bất thường).
- [ ] Đẩy code lên GitHub (`DANNOSIUCUTE`) và viết bài giải thích cách chạy + ví dụ output trên portfolio.

---

### Nhóm 4: Cách thay dữ liệu thật vào code trong repo này
Bạn chỉ cần chỉnh sửa 3 chỗ sau:

1. **Thông tin cá nhân, CV, Chứng chỉ, Kỹ năng, Học vấn:**
   - Mở file `src/data/profile.ts`
   - Sửa `name`, `isPlaceholderProfile: false`, `email`, `links` (`linkedin`, `tryhackme`, `letsdefend`), `education`, và cập nhật tiến độ `progress: { completed: 5, total: 9 }` khi bạn học thêm khóa mới.
2. **Thay 2 file CV PDF thật:**
   - Chép đè file CV tiếng Anh của bạn vào `public/cv/CV-EN.pdf`
   - Chép đè file CV tiếng Việt của bạn vào `public/cv/CV-VI.pdf`
3. **Thay các bài Lab & Write-up mẫu bằng bài thật:**
   - Sửa hoặc tạo file `.md` mới trong `src/content/reports/en/<ten-bai>.md` và bản tiếng Việt tương ứng `src/content/reports/vi/<ten-bai>.md`.
   - Giữ **cùng `slugKey`** ở cả 2 file EN và VI để nút chuyển ngôn ngữ trên đầu trang nhảy thẳng sang đúng bài dịch đó.
   - Đổi `isSample: false` trong phần đầu file Markdown (frontmatter) để tắt nhãn *Sample Template*.

---

### Nhóm 5: Checklist trước khi Push GitHub & Deploy lên Vercel
- [ ] Chạy thử local bằng `npm run dev` và kiểm tra giao diện trên cả Desktop lẫn màn hình điện thoại (responsive).
- [ ] Chuyển đổi qua lại **EN ↔ VI** và **Light ↔ Dark** trên cả trang chủ lẫn trang chi tiết bài viết để đảm bảo không bị mất chữ hay lỗi hiển thị code block.
- [ ] Bấm thử cả 2 nút **Download CV (EN)** và **Download CV (VI)** xem có tải đúng PDF thật của bạn không.
- [ ] Chạy `npm run build` để chắc chắn không có lỗi TypeScript hay Markdown schema.
- [ ] Push code lên GitHub (`git add . && git commit -m "..." && git push -u origin main`) rồi kết nối repository vào **Vercel** (chọn Framework Preset: **Astro**).
- [ ] Sau khi Vercel cấp link public (`https://<ten-du-an>.vercel.app`), vào trang **[securityheaders.com](https://securityheaders.com)** nhập domain của bạn để kiểm tra điểm HTTP Security Headers — đạt hạng **A / A+** là một điểm cộng thực tế rất hay để nhắc trong buổi phỏng vấn SOC!
