---
lang: en
slugKey: pdf-steganography-suite-v2
title: "PDF Steganography Suite v2 — Vault & DFIR Forensic Scanner"
summary: "Red + Blue Python toolkit evolved from an HCMUS coursework prototype into a modular Core Library, CLI, and PySide6 GUI—combining an ISO 32000-1 /PieceInfo encrypted vault (Argon2id, HKDF-SHA256, AES-256-GCM) with an 11-rule PDF forensic scanner."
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
readingTime: "6 min read"
repoUrl: "https://github.com/DANNOSIUCUTE/PDF-Steganography-Suite-v2"
metrics: "11 DFIR Detection Rules · Argon2id + AES-256-GCM · Core + CLI + PySide6 GUI"
isSample: false
featured: true
---

> **Academic & Ethical Context:** Evolved from the `STEGO_PDF_V1` prototype originally developed for the *Data Safety and Recovery* course at the University of Science (VNUHCM). Built strictly for defensive cybersecurity study, academic research, and authorized digital forensics / incident response (DFIR).

## 1. Overview & Architecture

**PDF Steganography Suite v2** (`pdfstego`) refactors the single-script v1 prototype into a tested, modular **Red + Blue** toolkit supporting three interfaces: a reusable **Core Library**, a **CLI (`python -m pdfstego`)**, and a non-blocking **PySide6 Desktop GUI** powered by `QThread` workers.

```text
pdfstego/
├── exceptions.py          # Typed security errors (Auth, Integrity, UnsafePath, ZipBomb)
├── models.py              # Dataclasses for Vault records & Forensic reports
├── utils.py               # Path-traversal guard, bounded zlib, Shannon entropy, SHA-256
├── crypto.py              # Argon2id + HKDF-SHA256 + AES-256-GCM (AEAD)
├── carrier/
│   ├── base.py            # Strategy interface (BaseVault)
│   └── pieceinfo.py       # ISO 32000-1 §14.5 /PieceInfo page-sharded vault & Hard Delete
├── scanner/
│   ├── analyzer.py        # 11-rule PDF Forensics & Stego Scanner (0–100 risk score)
│   └── report.py          # Export reports as JSON / Markdown / Text
├── cli.py                 # Command-line workflow (hide, list, extract, delete, verify, scan)
└── gui/
    ├── workers.py         # QThread background workers
    └── app.py             # 2-tab PySide6 interface (Stego Vault & Forensic Scanner)
tests/                     # Automated pytest test suite
```

## 2. Security Hardening Upgrades (v1 → v2)

| Dimension | v1 Prototype (`STEGO_PDF_V1`) | v2 Suite (`pdfstego`) |
| :--- | :--- | :--- |
| **Storage Carrier** | `/Root/Names/Stego` (non-standard ISO) | `/PieceInfo/<AppKey>/Private` + `/LastModified` (ISO 32000-1 §14.5), sharded across pages |
| **Cryptography & Metadata** | Plaintext JSON + `STEGO_PDF_V1` marker | **Argon2id** + **HKDF-SHA256** + **AES-256-GCM**, no plaintext signature |
| **Deletion Semantics** | Logical delete (`deleted=True`), data persists | **Hard Delete** + full clean rewrite (`object_stream_mode=generate`), no incremental history |
| **Decompression Safety** | Unbounded zlib (Zip-bomb exposure) | `bounded_decompress` + per-record SHA-256 integrity checks |
| **Extraction Safety** | Vulnerable to Zip Slip / Path Traversal | `safe_extract_path` blocks `..`, absolute paths, null bytes, and Windows reserved device names |
| **Record Addressing** | UI string names (collision-prone) | Unique UUID identifiers |
| **Blue Team Defense** | None | Integrated **11-rule PDF Forensic Scanner** detecting both v1 markers and generic anomalies |

## 3. Blue Team PDF Forensic Scanner (0–100 Risk Scoring)

The scanner (`pdfstego/scanner/analyzer.py`) inspects raw bytes, PDF structure warnings from `libqpdf`, dictionary keys, entropy distributions, and `/PieceInfo` objects to compute a `0–100` risk score and export findings in JSON, Markdown, or plain text:

| Detection Rule | Severity | Weight | What It Detects |
| :--- | :--- | :---: | :--- |
| `LEGACY_STEGO_SIGNATURE` | CRITICAL | `+50` | `STEGO_PDF_V1` / `STEGO_PDF_` signatures in raw bytes or decoded streams |
| `EOF_TRAILING_DATA` | HIGH / MED / LOW | `+35/+20/+10` | Hidden payloads appended past the final `%%EOF` marker |
| `NON_STANDARD_NAMES_KEYS` | HIGH | `+35` | Unexpected entries under `/Root/Names` (e.g., `/Stego`) |
| `NON_STANDARD_CATALOG_KEYS` | HIGH | `+30` | Unknown non-ISO 32000-1 keys inside `/Root` |
| `ORPHAN_OBJECTS` | HIGH / LOW | `+30/+10` | Unreferenced objects or streams unreachable from the trailer |
| `PDF_STRUCTURE_WARNINGS` | HIGH / MED | `+30/+15` | Structural anomalies reported by `libqpdf` |
| `INCREMENTAL_UPDATES` | MEDIUM / LOW | `+20/+10` | Multiple `%%EOF` versions retaining prior object revisions |
| `SUSPICIOUS_COMMENTS` | MEDIUM | `+20` | Abnormally long PDF comments outside stream bodies |
| `HIGH_ENTROPY_STREAM` | MEDIUM | `+20` | Non-image, non-font streams exhibiting elevated decoded entropy |
| `PIECEINFO_MISSING_LASTMODIFIED` | MEDIUM | `+15` | `/PieceInfo` dictionaries violating §14.5 by omitting `/LastModified` |
| `PIECEINFO_INSPECTION` | MED / LOW / INFO | `+25/+12/0` | Heuristic inspection for high-entropy blobs stored inside `/PieceInfo` |

## 4. CLI & Desktop GUI Workflow

```powershell
# Hide a file into a new PDF with page-level sharding
python -m pdfstego hide input.pdf secret.txt -o output.pdf -p "StrongPassphrase!"

# List stored vault entries and extract safely
python -m pdfstego list output.pdf -p "StrongPassphrase!"
python -m pdfstego extract output.pdf secret.txt .\extracted -p "StrongPassphrase!"

# Permanently remove an entry (Hard Delete + clean rewrite) and verify structure
python -m pdfstego delete output.pdf secret.txt -p "StrongPassphrase!"
python -m pdfstego verify output.pdf

# Run the DFIR forensic scanner and export a Markdown report
python -m pdfstego scan output.pdf --format markdown -o report.md
```

The 2-tab **PySide6 GUI** (`python pdf_stego_gui.py`) exposes both the **Stego Vault** (drag-and-drop PDF & payload, `App Key`, shard sizing, Hard Delete, clean rewrite, `qpdf` check) and the **Forensic Scanner** (risk score readout, finding details, JSON/Markdown export), backed by automated `pytest` checks.
