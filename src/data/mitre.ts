import type { Lang } from '../i18n/ui';

export interface MitreTechniqueInfo {
  id: string;
  name: string;
  url: string;
}

const MITRE_TECHNIQUES: Record<string, { en: string; vi: string }> = {
  T1190: {
    en: 'Exploit Public-Facing Application',
    vi: 'Khai thác ứng dụng công khai (Web Attack)',
  },
  T1110: {
    en: 'Brute Force',
    vi: 'Tấn công dò mật khẩu (Brute Force)',
  },
  'T1110.001': {
    en: 'Brute Force: Password Guessing',
    vi: 'Tấn công dò mật khẩu (Password Guessing)',
  },
  T1595: {
    en: 'Active Scanning',
    vi: 'Quét rà hệ thống chủ động (Scanner)',
  },
  'T1059.001': {
    en: 'Command & Scripting Interpreter: PowerShell',
    vi: 'Thực thi lệnh PowerShell',
  },
  'T1059.003': {
    en: 'Command & Scripting Interpreter: Windows Command Shell',
    vi: 'Thực thi lệnh Windows CMD',
  },
  'T1056.001': {
    en: 'Input Capture: Keylogging',
    vi: 'Ghi nhận thao tác bàn phím (Keylogging)',
  },
  T1113: {
    en: 'Screen Capture',
    vi: 'Chụp ảnh màn hình (Screen Capture)',
  },
  T1125: {
    en: 'Video Capture',
    vi: 'Thu hình từ Webcam (Video Capture)',
  },
  'T1027.003': {
    en: 'Obfuscated Files or Information: Steganography',
    vi: 'Che giấu dữ liệu bằng kỹ thuật Steganography',
  },
  T1027: {
    en: 'Obfuscated Files or Information',
    vi: 'Làm rối / Mã hóa tệp tin và thông tin',
  },
  'T1070.004': {
    en: 'Indicator Removal: File Deletion',
    vi: 'Xóa dấu vết tệp tin (Hard Delete / DFIR)',
  },
};

export function getMitreInfo(id: string, lang: Lang): MitreTechniqueInfo {
  const entry = MITRE_TECHNIQUES[id];
  const name = entry ? entry[lang] : `MITRE ATT&CK ${id}`;
  const pathSegment = id.replace(/\./g, '/');
  return {
    id,
    name,
    url: `https://attack.mitre.org/techniques/${pathSegment}/`,
  };
}
