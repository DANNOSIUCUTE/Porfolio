import type { Lang } from '../i18n/ui';

export interface BilingualText {
  en: string;
  vi: string;
}

export interface ExperienceItem {
  role: BilingualText;
  company: string;
  projectTitle: string;
  scope: BilingualText;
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
  period: BilingualText;
  summary: BilingualText;
  completedModules?: BilingualText[];
  verifyUrl?: string;
  credlyBadgeId?: string;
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

  headlineRole: {
    en: 'IT Security Engineer',
    vi: 'Kỹ sư An ninh thông tin',
  } satisfies BilingualText,

  headlineSubline: {
    en: 'Cybersecurity · Detection Engineering · Security Research',
    vi: 'An ninh mạng · Detection Engineering · Nghiên cứu bảo mật',
  } satisfies BilingualText,

  heroSummary: {
    en: 'Building security tools, investigating threats, and engineering defensive solutions across web applications and systems.',
    vi: 'Xây dựng công cụ bảo mật, phân tích mối đe dọa và triển khai giải pháp phòng thủ cho ứng dụng web và hệ thống.',
  } satisfies BilingualText,

  availability: {
    en: 'Open to SOC Analyst & IT Security Fresher Roles',
    vi: 'Sẵn sàng cho vị trí SOC Analyst & Kỹ sư An ninh thông tin',
  } satisfies BilingualText,

  metaDescription: {
    en: 'Cybersecurity portfolio of Tran Le Bao Duy — IT Security Engineer focused on SOC Operations, Detection Engineering, Web Application Security, and Security Research.',
    vi: 'Portfolio an ninh mạng của Trần Lê Bảo Duy — Kỹ sư An ninh thông tin định hướng SOC Operations, Detection Engineering, bảo mật ứng dụng web và nghiên cứu bảo mật.',
  } satisfies BilingualText,

  focusAreas: [
    { en: 'Security Operations', vi: 'Vận hành SOC (Security Operations)' },
    { en: 'Security Monitoring', vi: 'Giám sát an ninh (Security Monitoring)' },
    { en: 'Web Application Security', vi: 'Bảo mật ứng dụng Web (AppSec)' },
    { en: 'Detection Engineering', vi: 'Kỹ thuật phát hiện (Detection Engineering)' },
  ] satisfies BilingualText[],

  location: {
    en: 'Ho Chi Minh City, Vietnam',
    vi: 'TP. Hồ Chí Minh, Việt Nam',
  } satisfies BilingualText,

  certificationShort: {
    en: 'Google Cybersecurity (v.2) · Certified',
    vi: 'Google Cybersecurity (v.2) · Đã hoàn thành',
  } satisfies BilingualText,

  // Email kept public for recruiters; phone number intentionally kept inside CV PDFs only (OPSEC).
  email: 'baoduytranle1201@gmail.com',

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
        vi: 'Thực tập sinh IT',
      },
      company: 'CB Centres',
      projectTitle: 'EHUB CBCentres',
      scope: {
        en: 'Web Development & Application Security',
        vi: 'Phát triển Web & Kiểm thử bảo mật ứng dụng',
      },
      period: '07/2026 — 09/2026',
      website: 'https://ehubcbcentres.com',
      description: {
        en: 'Contributed to the development, maintenance, and web application security testing of the EHUB CBCentres online English learning platform.',
        vi: 'Tham gia phát triển, bảo trì và kiểm thử bảo mật ứng dụng web cho nền tảng học tiếng Anh trực tuyến EHUB CBCentres.',
      },
      highlights: [
        {
          en: 'Performed web application security testing using OWASP ZAP combined with manual testing techniques.',
          vi: 'Thực hiện kiểm thử bảo mật ứng dụng web bằng OWASP ZAP kết hợp kiểm thử thủ công.',
        },
        {
          en: 'Analyzed HTTP requests and responses to investigate potential XSS, SQL Injection, and input validation vulnerabilities.',
          vi: 'Phân tích HTTP Request/Response để điều tra nguy cơ XSS, SQL Injection và lỗ hổng kiểm tra dữ liệu đầu vào.',
        },
        {
          en: 'Validated security findings to distinguish True Positives from False Positives and documented confirmed issues.',
          vi: 'Xác minh phát hiện bảo mật (True Positive / False Positive) và lập tài liệu ghi nhận các vấn đề đã xác nhận.',
        },
        {
          en: 'Collaborated with the development team to investigate application issues and support security improvements.',
          vi: 'Phối hợp với đội phát triển điều tra sự cố ứng dụng và hỗ trợ cải thiện bảo mật.',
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
        en: 'Completed all 9 courses covering risk management, TCP/IP networks, Linux & SQL log querying, threat/vulnerability management, SIEM detection, incident response, and Python automation.',
        vi: 'Hoàn thành toàn bộ 9/9 học phần về quản trị rủi ro, an toàn mạng TCP/IP, truy vấn Linux & SQL, quản lý lỗ hổng, phát hiện trên SIEM, ứng phó sự cố và tự động hóa bằng Python.',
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
        en: 'Test year: 2022',
        vi: 'Năm thi: 2022',
      },
      summary: {
        en: 'Demonstrated proficiency in technical reading, incident reporting, and English communication (note: test taken in 2022).',
        vi: 'Đáp ứng tốt việc đọc tài liệu kỹ thuật, viết báo cáo sự cố và trao đổi bằng tiếng Anh (kỳ thi năm 2022).',
      },
    },
    {
      id: 'fce-b2',
      title: 'Cambridge English: First (FCE) — B2 Level',
      issuer: 'Cambridge Assessment English',
      status: 'completed',
      period: {
        en: 'Earned: 2019',
        vi: 'Năm cấp: 2019',
      },
      summary: {
        en: 'Upper-intermediate English language certification.',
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
        en: 'Bachelor of Information Technology — Computer Networks and Telecommunications (Cybersecurity Orientation)',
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
