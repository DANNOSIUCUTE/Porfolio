import type { Lang } from '../i18n/ui';

export interface BilingualText {
  en: string;
  vi: string;
}

export interface ExperienceItem {
  role: BilingualText;
  company: string;
  projectTitle: string;
  period: string;
  website?: string;
  description: BilingualText;
  highlights: BilingualText[];
  techStack: string[];
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  status: 'in-progress' | 'completed' | 'planned';
  progress?: {
    completed: number;
    total: number;
  };
  period: BilingualText;
  summary: BilingualText;
  completedModules?: BilingualText[];
  remainingModules?: BilingualText[];
  verifyUrl?: string;
  credlyBadgeId?: string;
}

export interface RepositoryItem {
  name: string;
  owner: string;
  focus: BilingualText;
  url: string;
}

export interface LanguageItem {
  name: BilingualText;
  level: BilingualText;
}

export interface SkillDomain {
  domain: BilingualText;
  items: string[];
}

export interface EducationEntry {
  institution: BilingualText;
  degree: BilingualText;
  period: string;
  gpa?: string;
  coursework: BilingualText;
}

export const profile = {
  name: {
    en: 'Tran Le Bao Duy',
    vi: 'Trần Lê Bảo Duy',
  } satisfies BilingualText,

  roleTitle: {
    en: 'IT Security Engineer · Cybersecurity Fresher · SOC Analyst',
    vi: 'Chuyên viên Phân tích An ninh mạng · Kỹ sư An ninh thông tin',
  } satisfies BilingualText,

  availability: {
    en: 'Open to SOC Analyst & IT Security Fresher Roles',
    vi: 'Sẵn sàng cho vị trí SOC Analyst & Kỹ sư An ninh thông tin',
  } satisfies BilingualText,

  executiveSummary: {
    en: 'Cybersecurity graduate with a background in Computer Networks and Telecommunications. Hands-on experience in security log analysis, network traffic analysis, web attack detection, and vulnerability assessment using ELK Stack, Wireshark, Nmap, OWASP ZAP, and Python across Windows/Linux environments. Seeking to develop expertise in SOC operations, security monitoring, threat detection, and incident response.',
    vi: 'Cử nhân chuyên ngành Mạng máy tính & An toàn thông tin, có kinh nghiệm thực hành phân tích log, lưu lượng mạng, tấn công web và đánh giá lỗ hổng. Sử dụng tốt ELK Stack, Wireshark, Nmap, OWASP ZAP, Python trên môi trường Windows/Linux. Định hướng phát triển chuyên sâu trong vận hành SOC, giám sát an ninh và ứng phó sự cố.',
  } satisfies BilingualText,

  location: {
    en: 'Ho Chi Minh City, Vietnam',
    vi: 'TP. Hồ Chí Minh, Việt Nam',
  } satisfies BilingualText,

  targetRoleShort: {
    en: 'SOC Analyst / IT Security Engineer',
    vi: 'SOC Analyst / Kỹ sư An ninh thông tin',
  } satisfies BilingualText,

  activeTrackShort: {
    en: 'Google Cybersecurity (v.2) · Certified',
    vi: 'Google Cybersecurity (v.2) · Đã hoàn thành',
  } satisfies BilingualText,

  focusShort: {
    en: 'ELK SIEM, Web AppSec, ML Detection',
    vi: 'ELK SIEM, Web AppSec, ML Detection',
  } satisfies BilingualText,

  email: 'baoduytranle1201@gmail.com',
  phoneRaw: '0383640250',
  phoneDisplay: '0383 640 250',

  cvPaths: {
    en: '/cv/CV-EN.pdf',
    vi: '/cv/CV-VI.pdf',
  },

  cvDownloadNames: {
    en: 'TranLeBaoDuy-CV-EN.pdf',
    vi: 'TranLeBaoDuy-CV-VI.pdf',
  },

  links: {
    github: 'https://github.com/DANNOSIUCUTE',
  },

  experience: [
    {
      role: {
        en: 'IT Intern',
        vi: 'Thực tập sinh IT & Bảo mật Web',
      },
      company: 'CB Centres',
      projectTitle: 'EHUB CBCentres',
      period: '07/2026 — 09/2026',
      website: 'https://ehubcbcentres.com',
      description: {
        en: 'CBCentres is a foreign language education and training company. Contributed to the development, maintenance, and web application security testing of the EHUB CBCentres digital learning platform for English learners.',
        vi: 'Nền tảng học tập trực tuyến dành cho người học tiếng Anh tại CB Centres, cung cấp tài liệu học tập, bài tập, đề thi thử và các chức năng quản lý quá trình học tập của học viên.',
      },
      highlights: [
        {
          en: 'Performed web application security testing using OWASP ZAP combined with manual testing techniques.',
          vi: 'Thực hiện kiểm thử bảo mật ứng dụng web bằng OWASP ZAP kết hợp các phương pháp kiểm thử thủ công.',
        },
        {
          en: 'Analyzed HTTP requests and responses to investigate potential XSS, SQL Injection, and input validation vulnerabilities.',
          vi: 'Phân tích HTTP Request và Response nhằm điều tra các nguy cơ XSS, SQL Injection và lỗ hổng trong cơ chế kiểm tra dữ liệu đầu vào.',
        },
        {
          en: 'Validated security findings to distinguish True Positives from False Positives and documented confirmed issues.',
          vi: 'Xác minh các phát hiện bảo mật, phân biệt lỗ hổng thực tế (True Positive) và cảnh báo sai (False Positive), đồng thời ghi nhận các vấn đề đã được xác nhận.',
        },
        {
          en: 'Collaborated with the development team to investigate application issues and support security improvements.',
          vi: 'Phối hợp với nhóm phát triển để điều tra sự cố ứng dụng và hỗ trợ cải thiện bảo mật.',
        },
        {
          en: 'Integrated frontend components with existing backend services and APIs.',
          vi: 'Tích hợp các thành phần Frontend với dịch vụ Backend và API hiện có.',
        },
      ],
      techStack: ['OWASP ZAP', 'HTTP/HTTPS', 'PHP', 'JavaScript', 'Git/GitHub'],
    },
  ] as ExperienceItem[],

  certifications: [
    {
      id: 'google-cybersecurity',
      title: 'Google Cybersecurity Professional Certificate (v.2)',
      issuer: 'Google · Coursera',
      status: 'completed',
      period: {
        en: 'Completed — 2026 (9/9 Courses)',
        vi: 'Hoàn thành — 2026 (9/9 Học phần)',
      },
      summary: {
        en: 'Completed all 9 courses of the Google Cybersecurity program covering risk management, TCP/IP networks, Linux & SQL log querying, threat/vulnerability management, SIEM detection, incident response, and Python automation.',
        vi: 'Đã hoàn thành toàn bộ 9/9 học phần của chương trình Google Cybersecurity gồm quản trị rủi ro, an toàn mạng TCP/IP, truy vấn Linux & SQL, quản lý lỗ hổng, phát hiện trên SIEM, ứng phó sự cố và tự động hóa bằng Python.',
      },
      verifyUrl: 'https://www.credly.com/badges/0f7d71f7-6e21-4e92-a395-e627887535c3/public_url',
      credlyBadgeId: '0f7d71f7-6e21-4e92-a395-e627887535c3',
      completedModules: [
        { en: '1. Foundations of Cybersecurity', vi: '1. Foundations of Cybersecurity' },
        { en: '2. Play It Safe: Manage Security Risks', vi: '2. Play It Safe: Manage Security Risks' },
        { en: '3. Connect and Protect: Networks and Network Security', vi: '3. Connect and Protect: Networks and Network Security' },
        { en: '4. Tools of the Trade: Linux and SQL', vi: '4. Tools of the Trade: Linux and SQL' },
        { en: '5. Assets, Threats, and Vulnerabilities', vi: '5. Assets, Threats, and Vulnerabilities' },
        { en: '6. Sound the Alarm: Detection and Response', vi: '6. Sound the Alarm: Detection and Response' },
        { en: '7. Automate Cybersecurity Tasks with Python', vi: '7. Automate Cybersecurity Tasks with Python' },
        { en: '8. Put It to Work: Prepare for Cybersecurity Jobs', vi: '8. Put It to Work: Prepare for Cybersecurity Jobs' },
        { en: '9. Accelerate Your Job Search with AI', vi: '9. Accelerate Your Job Search with AI' },
      ],
    },
    {
      id: 'ielts-7',
      title: 'IELTS Academic — Band 7.0',
      issuer: 'IELTS',
      status: 'completed',
      period: {
        en: '2022',
        vi: '2022',
      },
      summary: {
        en: 'Proficient technical reading, incident reporting, and cross-team communication in English.',
        vi: 'Đáp ứng tốt khả năng đọc tài liệu kỹ thuật, viết báo cáo sự cố và trao đổi chuyên môn bằng tiếng Anh.',
      },
    },
    {
      id: 'fce-b2',
      title: 'Cambridge English: First (FCE) — B2 Level',
      issuer: 'Cambridge Assessment English',
      status: 'completed',
      period: {
        en: '2019',
        vi: '2019',
      },
      summary: {
        en: 'Upper-intermediate English proficiency certification.',
        vi: 'Chứng chỉ tiếng Anh trình độ B2.',
      },
    },
  ] as CertificationItem[],

  languages: [
    {
      name: { en: 'Vietnamese', vi: 'Tiếng Việt' },
      level: { en: 'Native', vi: 'Bản ngữ' },
    },
    {
      name: { en: 'English', vi: 'Tiếng Anh' },
      level: { en: 'IELTS 7.0 (2022) · FCE B2 (2019)', vi: 'IELTS 7.0 (2022) · FCE B2 (2019)' },
    },
  ] as LanguageItem[],

  softSkills: [
    {
      en: 'Teamwork & Cross-team Communication',
      vi: 'Làm việc nhóm và giao tiếp',
    },
    {
      en: 'Analytical Problem-Solving',
      vi: 'Tư duy giải quyết vấn đề',
    },
    {
      en: 'Ownership & Proactive Learning',
      vi: 'Tinh thần trách nhiệm và chủ động học hỏi công nghệ mới',
    },
  ] as BilingualText[],

  repositories: [
    {
      name: 'GitHub Profile',
      owner: '@DANNOSIUCUTE',
      focus: {
        en: 'Personal repositories, ML web security tooling, and coursework projects',
        vi: 'Trang GitHub cá nhân lưu trữ mã nguồn công cụ phát hiện và dự án học thuật',
      },
      url: 'https://github.com/DANNOSIUCUTE',
    },
    {
      name: 'PDF-Steganography-Suite-v2',
      owner: 'DANNOSIUCUTE/PDF-Steganography-Suite-v2',
      focus: {
        en: 'ISO 32000-1 PDF vault (Argon2id / AES-256-GCM) & 11-rule DFIR forensic scanner',
        vi: 'Bộ công cụ giấu tin PDF chuẩn ISO 32000-1 (Argon2id / AES-256-GCM) & 11 DFIR detection rules',
      },
      url: 'https://github.com/DANNOSIUCUTE/PDF-Steganography-Suite-v2',
    },
    {
      name: 'DannoIDS',
      owner: 'DANNOSIUCUTE/DannoIDS',
      focus: {
        en: 'Real-time ML Web Application IDS (LightGBM, 30-feature parser, Nginx WAF)',
        vi: 'Hệ thống Web IDS thời gian thực ứng dụng LightGBM và bộ phân tích 30 đặc trưng',
      },
      url: 'https://github.com/DANNOSIUCUTE/DannoIDS',
    },
    {
      name: 'WebBased-Remote-Control',
      owner: 'RINz-HCMUS/WebBased-Remote-Control',
      focus: {
        en: 'Academic C# (.NET 8) SignalR RAT for C2 & Windows API security research',
        vi: 'Đồ án RAT nền web C# (.NET 8) phục vụ nghiên cứu giao tiếp C2 & Windows API',
      },
      url: 'https://github.com/RINz-HCMUS/WebBased-Remote-Control',
    },
  ] as RepositoryItem[],

  skillDomains: [
    {
      domain: {
        en: 'Security Operations',
        vi: 'Vận hành an ninh',
      },
      items: [
        'Security Log Analysis',
        'Incident Detection & Analysis',
        'Alert Validation (TP / FP)',
        'Vulnerability Assessment',
        'Web Attack Detection (OWASP Top 10)',
        'IDS / IPS',
      ],
    },
    {
      domain: {
        en: 'Security Tools & Networking',
        vi: 'Công cụ bảo mật & Mạng',
      },
      items: [
        'ELK Stack (Elasticsearch, Logstash, Kibana)',
        'Wireshark',
        'Nmap',
        'OWASP ZAP',
        'TCP/IP',
        'HTTP/HTTPS',
        'DNS',
        'Network Traffic Analysis',
      ],
    },
    {
      domain: {
        en: 'Detection & Machine Learning',
        vi: 'Phát hiện tấn công & ML',
      },
      items: [
        'Python (LightGBM, Scikit-learn)',
        'Feature Engineering',
        'Anomaly & Attack Detection',
      ],
    },
    {
      domain: {
        en: 'Programming & Scripting',
        vi: 'Lập trình & Tự động hóa',
      },
      items: [
        'Python',
        'C++',
        'Bash',
        'PowerShell',
        'Golang (Working Knowledge)',
        'C# (Working Knowledge)',
      ],
    },
    {
      domain: {
        en: 'Systems & Infrastructure',
        vi: 'Hệ thống & Hạ tầng',
      },
      items: [
        'Linux (Ubuntu, Kali)',
        'Windows',
        'Docker',
        'Git / GitHub',
        'VMware',
        'Postman',
      ],
    },
  ] as SkillDomain[],

  education: [
    {
      institution: {
        en: 'University of Science (VNUHCM)',
        vi: 'Trường Đại học Khoa học Tự nhiên — ĐHQG TP.HCM',
      },
      degree: {
        en: 'Bachelor of IT — Computer Networks and Telecommunications (Cybersecurity Orientation)',
        vi: 'Cử nhân Công nghệ thông tin — Chuyên ngành Mạng máy tính viễn thông (Định hướng An toàn thông tin)',
      },
      period: '2022 — 2026',
      gpa: 'Major GPA: 8.21 / 10',
      coursework: {
        en: 'Network Programming, Advanced Computer Networks, Cryptography, Network Analysis, Linux Administration and Applications, Cybersecurity, Distributed Systems, Data Safety and Recovery',
        vi: 'Lập trình mạng, Mạng máy tính nâng cao, Cơ sở mật mã học, Phân tích mạng, Quản trị và ứng dụng Linux, An toàn thông tin, Hệ thống phân tán, An toàn và phục hồi dữ liệu',
      },
    },
  ] as EducationEntry[],
};

export function pickText(text: BilingualText, lang: Lang): string {
  return text[lang];
}
