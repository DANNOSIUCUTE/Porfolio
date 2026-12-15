---
lang: en
slugKey: web-based-remote-control
title: "Web-Based Remote Control & Management System — C2 & Endpoint Telemetry Study"
summary: "Real-time C# (.NET 8), ASP.NET Core, and SignalR remote administration system built for academic security research—analyzing WebSocket Hub-Spoke C2 patterns, Windows P/Invoke API abuse, and endpoint detection indicators."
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
readingTime: "6 min read"
repoUrl: "https://github.com/RINz-HCMUS/WebBased-Remote-Control"
metrics: "Sub-second WebSocket Control · .NET 8 Hub-Spoke · HCMUS Topic 04"
isSample: false
featured: true
---

> **Academic & Ethical Context:** Developed as Topic 04 for the Computer Networks Graduation Project (22MMT, University of Science — VNUHCM, co-authored with Võ Hữu Tuấn under advisor Mr. Đỗ Hoàng Cường). Engineered strictly for academic security research and authorized administration to study how remote administration tools (RATs) operate and how SOC teams detect them.

## 1. System Architecture (Hub-Spoke over SignalR WebSockets)

The system eliminates standalone desktop admin clients by centralizing orchestration in an **ASP.NET Core SignalR Hub** (`RemoteControlSystem/WebApp`) communicating over persistent WebSockets with multi-threaded background endpoint agents (`RemoteControlSystem/AgentApp`).

```text
┌─────────────────────────┐          ┌─────────────────────────────────┐          ┌──────────────────────────────┐
│ Admin Browser Dashboard │ ◄──────► │ WebApp (ASP.NET Core SignalR)   │ ◄──────► │ AgentApp (Target Windows PC) │
│ • Multi-device monitor  │  WSS /   │ • RemoteControlHub              │  WSS /   │ • Multi-threaded dispatcher  │
│ • Live media & shell UI │  HTTPS   │ • ConcurrentDictionary state    │  10s HB  │ • Native Windows API / WMI   │
└─────────────────────────┘          └─────────────────────────────────┘          └──────────────────────────────┘
```

- **State & Heartbeat Tracking:** `RemoteControlHub` maintains active `[AgentId : MachineInfo]` state using `ConcurrentDictionary`. Each `AgentApp` emits a **10-second heartbeat**, and the hub marks endpoints offline after a **60-second timeout** or via `OnDisconnectedAsync`.
- **Sub-Second Multi-Endpoint Dispatch:** Browser commands invoke hub methods routed directly to `TargetConnectionId`, enabling concurrent monitoring and command execution across multiple Windows hosts with sub-second latency.

## 2. Core Technical Capabilities Implemented

| Module | Underlying Implementation | Key Behavior |
| :--- | :--- | :--- |
| **Device Management** | `ConcurrentDictionary` + UTC heartbeat (`10s` interval / `60s` timeout) | Tracks online/offline status across multiple concurrent endpoints |
| **Process & App Control** | `System.Diagnostics.Process` (`MainWindowHandle != IntPtr.Zero`) | Enumerates background processes vs. GUI apps; starts or terminates targets |
| **File Explorer & Transfer** | `System.IO.DriveInfo` / `DirectoryInfo` + Base64 over SignalR | Browses remote drives and transfers files directly via WebSocket payloads (`Blob` reconstruction) |
| **Webcam Livestream** | `AForge.Video.DirectShow` on dedicated `ApartmentState.STA` thread | Streams JPEG-compressed Base64 frames without Win32 COM deadlock |
| **Screen Capture** | `System.Drawing.Graphics.CopyFromScreen()` + `Screen` | Captures real-time primary desktop frames via Windows GDI+ |
| **Live Keylogger** | P/Invoke `user32.dll` (`GetAsyncKeyState`, 10ms polling + `(keyState & 1) == 1`) | Captures keystrokes including modifier keys (`Shift`, `Ctrl`, `Alt`, `F1–F12`) tagged per Agent ID |
| **Hidden Remote Shell** | `ProcessStartInfo` (`CreateNoWindow = true`, `RedirectStandardOutput`) | Executes `cmd.exe` / PowerShell commands silently and streams stdout back to the browser |
| **Power Control** | `Process.Start("shutdown.exe", "/s /t 0")` | Issues remote restart or forced shutdown commands |

## 3. Defensive & SOC Detection Analysis

Building the complete client/hub pipeline exposed concrete network and host-based artifacts that Blue Team / SOC analysts can leverage to detect unauthorized RAT or C2 activity:

### Network & C2 Telemetry Indicators
- **Persistent WebSocket Beaconing:** Long-lived SignalR WebSocket connections (`ws://` / `wss://` upgrade headers) paired with predictable **10-second heartbeat intervals** create distinct periodicity in Zeek, Suricata, or proxy logs.
- **High-Entropy Base64 Streaming Spikes:** File transfers and screen/webcam streams encoded as Base64 inside WebSocket frames generate sustained asymmetric outbound byte bursts from workstation IPs toward non-standard internal or external web servers.

### Endpoint & Windows API Abuse Indicators (Sysmon / EDR)
- **Hidden Shell Spawning (`T1059.001` / `T1059.003`):** Sysmon Event ID `1` (Process Creation) reveals a non-interactive user-space `.NET` binary spawning `cmd.exe /c ...` or `powershell.exe` without a visible console window (`CreateNoWindow = true`).
- **Keylogging API Polling (`T1056.001`):** High-frequency `GetAsyncKeyState` calls (`10ms` loop across 255 virtual key codes) from `user32.dll` inside an unprivileged background process without a foreground UI window (`MainWindowHandle == 0`) are a strong behavioral heuristic for EDR inspection.
- **GDI+ Screen & DirectShow Capture (`T1113` / `T1125`):** Unexpected access to DirectShow COM video devices from a headless agent or frequent `CopyFromScreen` GDI+ captures paired with immediate network transmission.
