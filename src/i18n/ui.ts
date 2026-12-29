export type Lang = 'en' | 'vi';

export type ReportCategory =
  | 'detection'
  | 'security-research'
  | 'home-lab'
  | 'incident-analysis';

export const ui = {
  en: {
    siteTagline: 'IT Security Engineer Portfolio',
    nav: {
      experience: 'Experience',
      projects: 'Projects',
      skills: 'Capabilities',
      credentials: 'Credentials',
      contact: 'Contact',
      menuLabel: 'Toggle navigation menu',
    },
    theme: {
      switchToDark: 'Switch to dark mode',
      switchToLight: 'Switch to light mode',
    },
    langSwitch: {
      label: 'Language',
      en: 'EN',
      vi: 'VI',
    },
    hero: {
      downloadCvEn: 'Download CV (EN)',
      downloadCvVi: 'Download CV (VI)',
      copyEmail: 'Copy Email',
      copied: 'Copied',
      github: 'GitHub',
      contactCta: 'Contact',
      statusLabel: 'Availability',
      focusAreasLabel: 'Focus Areas',
      certificationLabel: 'Certification',
      locationLabel: 'Location',
    },
    experienceSection: {
      heading: 'Experience',
      lead: 'Applied web development, HTTP traffic inspection, and OWASP ZAP security testing.',
      techStackLabel: 'Technologies',
    },
    projectsSection: {
      heading: 'Featured Projects',
      lead: 'Defensive detection engineering, PDF forensics, and systems security research documented from source repositories.',
      filters: {
        all: 'All',
        'security-research': 'Security Research',
        detection: 'Detection & ML',
        'home-lab': 'Home Lab',
        'incident-analysis': 'Incident Analysis',
      },
      categories: {
        'security-research': 'Security Research',
        detection: 'Detection & ML',
        'home-lab': 'Home Lab',
        'incident-analysis': 'Incident Analysis',
      },
      readReport: 'Technical Report',
      viewRepo: 'Source Code',
      diagramCaption: 'Architecture overview',
    },
    reportPage: {
      backToPortfolio: 'Back to projects',
      tools: 'Tools & Stack',
      mitre: 'MITRE ATT&CK',
      viewRepo: 'Source Code on GitHub',
      diagramCaption: 'System architecture & telemetry flow',
    },
    skillsSection: {
      heading: 'Technical Capabilities',
      lead: 'Tools, protocols, and engineering domains supported by coursework, internship tasks, and shipped repositories.',
    },
    credentialsSection: {
      heading: 'Certifications & Credentials',
      lead: 'Verified security training and language credentials with test years.',
      certsHeading: 'Certifications',
      languagesHeading: 'Languages',
      softSkillsLabel: 'Soft Skills',
      statusLabels: {
        'in-progress': 'In Progress',
        completed: 'Completed',
        planned: 'Next Target',
      },
      modulesCompleted: 'Completed modules (9/9)',
      modulesToggle: 'View all 9 completed modules',
      verifyCredential: 'Verify on Credly',
    },
    educationSection: {
      heading: 'Education',
      courseworkLabel: 'Relevant Coursework',
    },
    contactSection: {
      heading: "Let's build something secure.",
      lead: 'Open to opportunities in Security Operations, Detection Engineering, and IT Security.',
      cvLabel: 'Curriculum Vitae (PDF)',
      profilesLabel: 'GitHub',
      opsecNote: 'Phone number is intentionally omitted from the public page and included inside the CV PDFs.',
    },
    footer: {
      builtWith: 'Static Astro build · Strict HTTP Security Headers',
      backToTop: 'Back to top',
    },
    notFound: {
      title: 'Page Not Found',
      description: 'The requested page or technical report could not be located.',
      goEn: 'Go to English Portfolio',
      goVi: 'Xem bản Tiếng Việt',
    },
  },
  vi: {
    siteTagline: 'Portfolio Kỹ sư An ninh thông tin',
    nav: {
      experience: 'Kinh nghiệm',
      projects: 'Dự án',
      skills: 'Năng lực',
      credentials: 'Chứng chỉ',
      contact: 'Liên hệ',
      menuLabel: 'Mở menu điều hướng',
    },
    theme: {
      switchToDark: 'Chuyển sang giao diện tối',
      switchToLight: 'Chuyển sang giao diện sáng',
    },
    langSwitch: {
      label: 'Ngôn ngữ',
      en: 'EN',
      vi: 'VI',
    },
    hero: {
      downloadCvEn: 'Tải CV (EN)',
      downloadCvVi: 'Tải CV (VI)',
      copyEmail: 'Sao chép Email',
      copied: 'Đã sao chép',
      github: 'GitHub',
      contactCta: 'Liên hệ',
      statusLabel: 'Trạng thái',
      focusAreasLabel: 'Trọng tâm chuyên môn',
      certificationLabel: 'Chứng chỉ',
      locationLabel: 'Khu vực',
    },
    experienceSection: {
      heading: 'Kinh nghiệm làm việc',
      lead: 'Phát triển web, phân tích lưu lượng HTTP và kiểm thử bảo mật bằng OWASP ZAP.',
      techStackLabel: 'Công nghệ sử dụng',
    },
    projectsSection: {
      heading: 'Dự án nổi bật',
      lead: 'Các hệ thống phát hiện tấn công, quét pháp y DFIR và nghiên cứu bảo mật tổng hợp từ mã nguồn GitHub.',
      filters: {
        all: 'Tất cả',
        'security-research': 'Nghiên cứu bảo mật',
        detection: 'Phát hiện & ML',
        'home-lab': 'Home Lab',
        'incident-analysis': 'Phân tích sự cố',
      },
      categories: {
        'security-research': 'Nghiên cứu bảo mật',
        detection: 'Phát hiện & ML',
        'home-lab': 'Home Lab',
        'incident-analysis': 'Phân tích sự cố',
      },
      readReport: 'Báo cáo kỹ thuật',
      viewRepo: 'Mã nguồn',
      diagramCaption: 'Sơ đồ kiến trúc',
    },
    reportPage: {
      backToPortfolio: 'Quay lại danh sách dự án',
      tools: 'Công cụ sử dụng',
      mitre: 'MITRE ATT&CK',
      viewRepo: 'Xem mã nguồn GitHub',
      diagramCaption: 'Kiến trúc hệ thống & luồng telemetry',
    },
    skillsSection: {
      heading: 'Năng lực kỹ thuật',
      lead: 'Công cụ, giao thức và kỹ năng được kiểm chứng qua môn học, kỳ thực tập và các dự án thực tế.',
    },
    credentialsSection: {
      heading: 'Chứng chỉ & Ngoại ngữ',
      lead: 'Chứng chỉ đào tạo an ninh mạng có xác minh công khai và kết quả ngoại ngữ kèm năm thi.',
      certsHeading: 'Chứng chỉ',
      languagesHeading: 'Ngôn ngữ',
      softSkillsLabel: 'Kỹ năng mềm',
      statusLabels: {
        'in-progress': 'Đang học',
        completed: 'Đã hoàn thành',
        planned: 'Mục tiêu kế tiếp',
      },
      modulesCompleted: 'Học phần đã hoàn thành (9/9)',
      modulesToggle: 'Xem chi tiết 9 học phần đã hoàn thành',
      verifyCredential: 'Xác minh trên Credly',
    },
    educationSection: {
      heading: 'Học vấn',
      courseworkLabel: 'Các môn học liên quan',
    },
    contactSection: {
      heading: 'Cùng xây dựng những hệ thống an toàn.',
      lead: 'Sẵn sàng trao đổi cho các cơ hội về Security Operations, Detection Engineering và Kỹ sư An ninh thông tin.',
      cvLabel: 'Hồ sơ CV (PDF)',
      profilesLabel: 'GitHub',
      opsecNote: 'Số điện thoại được ẩn khỏi trang công khai để giữ OPSEC và chỉ đính kèm trong file CV PDF.',
    },
    footer: {
      builtWith: 'Static Astro build · Strict HTTP Security Headers',
      backToTop: 'Lên đầu trang',
    },
    notFound: {
      title: 'Không tìm thấy trang',
      description: 'Đường dẫn hoặc báo cáo kỹ thuật bạn đang tìm không tồn tại.',
      goEn: 'Go to English Portfolio',
      goVi: 'Về trang Tiếng Việt',
    },
  },
} as const;

export function getAlternatePath(pathname: string, targetLang: Lang): string {
  const normalized = pathname.startsWith('/') ? pathname : `/${pathname}`;
  const segments = normalized.split('/').filter(Boolean);

  if (segments.length === 0) {
    return `/${targetLang}/`;
  }

  if (segments[0] === 'en' || segments[0] === 'vi') {
    segments[0] = targetLang;
    const joined = `/${segments.join('/')}`;
    return segments.length === 1 ? `${joined}/` : joined;
  }

  return `/${targetLang}/`;
}
