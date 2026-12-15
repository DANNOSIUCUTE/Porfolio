---
lang: en
slugKey: danno-ids
title: "DannoIDS — Machine Learning Web Application Intrusion Detection System"
summary: "Real-time multi-class ML Web IDS built with Python, LightGBM, and a zero-trust 4-format parser extracting 30 lexical, entropy, and evasion features—achieving 98.06% accuracy at <0.85 ms latency with automated Nginx blocklist mitigation."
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
readingTime: "6 min read"
repoUrl: "https://github.com/DANNOSIUCUTE/DannoIDS"
metrics: "98.06% Accuracy · 0.9586 Macro F1 · <0.85 ms Latency"
isSample: false
featured: true
---

## 1. Overview & Problem Context

Conventional Web Application Firewalls (WAFs) built solely on rigid regular expressions require heavy rule maintenance and frequently miss obfuscated payloads (`/**/` inline SQL comments, double URL encoding, Unicode-escaped JSON) while triggering false positives on legitimate traffic.

**DannoIDS** addresses this gap with a decoupled two-stage inspection pipeline: a deterministic **Zero-Trust Input Parser** (`request_parser.py`) paired with a **30-dimensional feature extraction engine** (`detector.py`) and a **LightGBM multi-class classifier**, extended with sliding-window IP behavioral tracking (`behavior_tracker.py`), real-time log monitoring (`live_monitor.py`), and inline Nginx enforcement (`web_app.py`).

## 2. Four-Stage Detection & Mitigation Pipeline

```text
Raw Input (URL / HTTP / cURL / Access Log)
  │
  ▼
Stage 1: Zero-Trust Parser & Normalization (request_parser.py)
  • Multi-pass recursive URL & HTML entity decode (up to 3 passes)
  • Standalone Raw JSON detection & RFC 7230 HTTP / AST cURL parsing
  • Output: NormalizedRequest { method, url, path, query, headers, body }
  │
  ▼
Stage 2: Unified Feature Engineering (detector.py)
  • Shared extract_features() across training & serving (zero skew)
  • JSON body flattening + JWT token masking
  • 30 features: 7 structural, 6 entropy/statistical, 5 obfuscation, 12 threat heuristics
  │
  ▼
Stage 3: Multi-Class LightGBM Inference Engine
  • 6 classes: Normal, SQLi, XSS, Command Injection, Path Traversal/LFI, Other
  • Per-prediction Top LightGBM Drivers via native pred_contrib=True
  • Threat localization (Body, Query Parameter, URI Path, or Headers)
  │
  ▼
Stage 4: Behavioral IP & Active Mitigation (behavior_tracker.py / web_app.py)
  • 60s sliding window: Brute-Force, 404 Fuzzing, Scanner UA (Gobuster, Nikto), Bursts
  • Dynamic IP Risk Score (0–100) -> CLEAN / SUSPICIOUS / BLOCKED (Risk >= 70)
  • Auto-exports nginx_blocklist.conf, serves /api/auth_request & SOC webhook alerts
```

## 3. Universal Input Normalization & Feature Matrix

### Four Supported Input Formats

| Format Type | Mechanism | Purpose |
| :--- | :--- | :--- |
| **Raw URL / JSON** | URL decomposition & standalone `raw_json` detection | Inspects quick URLs and API JSON bodies |
| **Raw HTTP Request** | Full RFC 7230 parser (method, URI, headers, raw body) | Audits captured proxy or Burp/ZAP requests |
| **cURL Command** | Abstract syntax tokenizer (`shlex`, never executes shell) | Screens security PoCs safely, preserving `\u003c` escapes |
| **Access Log** | CLF, Combined, and custom Nginx/Apache access log parser | Audits offline logs or tails live server traffic |

### 30-Dimensional Feature Engineering

Every normalized request is mapped into 30 numerical features without training-serving skew:
1. **Structural (7):** `length`, `path_length`, `query_length`, `path_depth`, `max_param_length`, `avg_param_length`, `uppercase_ratio` (capturing mixed-case evasion such as `sElEcT`).
2. **Statistical & Entropy (6):** `special_char_count`, `special_ratio`, `num_digits`, `num_params`, `entropy` (Shannon entropy for encoded/shellcode payloads), and `non_ascii_count`.
3. **Raw Obfuscation Indicators (5):** `percent_encoding`, `has_encoded`, `double_encoded` (`%2527`), `has_null_byte` (`%00`, `\x00`), and `has_unicode_escape` (`\u0027`, `\u003c`).
4. **Threat Heuristics (12):** Clause-aware word-bounded SQL signatures (including `/**/` evasion), JS/DOM hooks, OS command primitives, path traversal (`../`, `..\`), single quotes, `is_brute`, path-scoped sensitive probes (`/admin`, `/.env`, `/.git`, `/wp-login`, `/phpmyadmin`), NoSQLi (`$where`, `$ne`), SSTI (`{{...}}`, `${...}`), XXE (`<!ENTITY`), and SSRF (`169.254.169.254`, `127.0.0.1`, `file://`).

## 4. Model Training & Measured Benchmarks

The classifier was trained and evaluated on **123,698 multi-source requests** combining real HTTP traffic from **SR-BH 2020** (42,587 CAPEC-cleaned requests), **OWASP CRS Regression Tests** (3,686 anti-evasion & anti-false-positive tests), PayloadsAllTheThings / payload-box corpora, benign REST/JSON/JWT traffic, and modern evasion variants.

| Evaluation Metric | Measured Result |
| :--- | :--- |
| **Model Architecture** | LightGBM Multi-Class Classifier (6 classes) |
| **Dataset Size** | 123,698 HTTP requests |
| **Training Duration** | 3.36 seconds |
| **Multi-Class Test Accuracy** | **98.06%** |
| **Binary Accuracy (Attack vs. Normal)** | **98.84%** |
| **Macro-Averaged F1-Score** | **0.9586** |
| **Average Inference Latency** | **< 0.85 ms / request** |
| **Single-Core CPU Throughput** | **> 1,100 requests / second** |

## 5. SOC Integration & Active Mitigation

Beyond single-request classification, DannoIDS ships operational tooling built for SOC analysts and reverse-proxy deployment:
- **60s Sliding-Window IP Tracker (`behavior_tracker.py`):** Correlates brute-force login attempts, 404 directory fuzzing, and scanner user-agents (`Gobuster`, `Nikto`) into an IP risk score (`0–100`).
- **Automated Nginx Blocklist & Inline WAF:** When an IP reaches `BLOCKED` (`Risk >= 70`), `nginx_blocklist.conf` updates automatically with `deny <ip>;` rules, and `/api/auth_request` provides synchronous inline Nginx `auth_request` gating (`200` allow vs. `403` block).
- **Explainability & False-Positive Loop:** Native `pred_contrib` surfaces the exact top feature drivers behind each decision, while `POST /api/feedback` logs analyst corrections to `false_positives.jsonl` for retraining via `build_dataset.py`.
