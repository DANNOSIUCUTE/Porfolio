export type Lang = 'en' | 'vi';

export type ReportCategory =
  | 'detection'
  | 'security-research'
  | 'home-lab'
  | 'incident-analysis';

export const ui = {
  en: {
    siteTagline: 'IT Security Engineer & SOC Analyst Portfolio',
    nav: {
      experience: 'Experience',
      reports: 'Projects',
      credentials: 'Credentials',
      skills: 'Skills',
      education: 'Education',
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
      metaTargetRole: 'Target Role',
      metaActiveTrack: 'Certification',
      metaFocus: 'Core Focus',
      metaLocation: 'Location',
    },
    experienceSection: {
      heading: 'Experience',
      lead: 'Applied web application security testing, alert triage, and engineering support.',
      websiteLabel: 'Website',
      techStackLabel: 'Tech Stack',
    },
    reportsSection: {
      heading: 'Projects & Technical Reports',
      lead: 'Real-world defensive detection engineering and academic security research documented from source repositories.',
      filters: {
        all: 'All',
        detection: 'Detection & ML',
        'security-research': 'Security Research',
        'home-lab': 'Home Lab',
        'incident-analysis': 'Incident Analysis',
      },
      categories: {
        detection: 'Detection & ML',
        'security-research': 'Security Research',
        'home-lab': 'Home Lab',
        'incident-analysis': 'Incident Analysis',
      },
      readReport: 'Read report',
      viewRepo: 'Source on GitHub',
      sampleBadge: 'Sample Template',
      emptyState: 'No reports match this category yet.',
    },
    reportPage: {
      backToPortfolio: 'Back to portfolio',
      published: 'Timeline',
      readingTime: 'Reading time',
      category: 'Category',
      tools: 'Tools & Stack',
      mitre: 'MITRE ATT&CK',
      repository: 'Repository',
      sampleNoticeTitle: 'Sample Template Report',
      sampleNoticeBody:
        'This entry is a pre-populated template demonstrating standard SOC documentation structure.',
    },
    credentialsSection: {
      heading: 'Credentials, Languages & Repositories',
      lead: 'Ongoing SOC certification progress, verified language credentials, and public engineering repositories.',
      certsHeading: 'Certifications & Training',
      languagesHeading: 'Languages, Soft Skills & Repositories',
      softSkillsLabel: 'Soft Skills',
      reposLabel: 'GitHub Repositories',
      statusLabels: {
        'in-progress': 'In Progress',
        completed: 'Completed',
        planned: 'Next Target',
      },
      modulesCompleted: 'Completed modules',
      modulesRemaining: 'Remaining modules',
      verifyCredential: 'Verify on Credly',
    },
    skillsSection: {
      heading: 'Technical Capabilities',
      lead: 'Operational security tools, network inspection, detection engineering, and systems administration.',
    },
    educationSection: {
      heading: 'Education',
      courseworkLabel: 'Relevant Coursework',
    },
    contactSection: {
      heading: 'Direct Contact',
      lead: 'Open to SOC Analyst, Cybersecurity Fresher, and IT Security Engineer opportunities.',
      emailLabel: 'Email',
      phoneLabel: 'Phone',
      cvLabel: 'Curriculum Vitae (PDF)',
      profilesLabel: 'GitHub',
    },
    footer: {
      builtWith: 'Static Astro build · Enforced HTTP Security Headers',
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
    siteTagline: 'Portfolio Chuyên viên Phân tích An ninh mạng & Kỹ sư ATTT',
    nav: {
      experience: 'Kinh nghiệm',
      reports: 'Dự án',
      credentials: 'Chứng chỉ',
      skills: 'Kỹ năng',
      education: 'Học vấn',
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
      metaTargetRole: 'Vị trí mục tiêu',
      metaActiveTrack: 'Chứng chỉ chuyên ngành',
      metaFocus: 'Trọng tâm kỹ thuật',
      metaLocation: 'Khu vực',
    },
    experienceSection: {
      heading: 'Kinh nghiệm làm việc',
      lead: 'Thực chiến kiểm thử bảo mật ứng dụng web, xác minh cảnh báo và phối hợp khắc phục sự cố.',
      websiteLabel: 'Website',
      techStackLabel: 'Công nghệ sử dụng',
    },
    reportsSection: {
      heading: 'Dự án & Báo cáo kỹ thuật',
      lead: 'Các hệ thống phát hiện xâm nhập và nghiên cứu bảo mật thực tế, tổng hợp chi tiết từ mã nguồn GitHub.',
      filters: {
        all: 'Tất cả',
        detection: 'Phát hiện & ML',
        'security-research': 'Nghiên cứu bảo mật',
        'home-lab': 'Home Lab',
        'incident-analysis': 'Phân tích sự cố',
      },
      categories: {
        detection: 'Phát hiện & ML',
        'security-research': 'Nghiên cứu bảo mật',
        'home-lab': 'Home Lab',
        'incident-analysis': 'Phân tích sự cố',
      },
      readReport: 'Đọc báo cáo',
      viewRepo: 'Mã nguồn GitHub',
      sampleBadge: 'Bài mẫu tham khảo',
      emptyState: 'Chưa có báo cáo nào thuộc nhóm này.',
    },
    reportPage: {
      backToPortfolio: 'Quay lại trang chính',
      published: 'Thời gian',
      readingTime: 'Thời gian đọc',
      category: 'Phân loại',
      tools: 'Công cụ sử dụng',
      mitre: 'MITRE ATT&CK',
      repository: 'Mã nguồn',
      sampleNoticeTitle: 'Bài mẫu hướng dẫn cấu trúc',
      sampleNoticeBody: 'Đây là báo cáo mẫu dựng sẵn theo chuẩn tài liệu SOC.',
    },
    credentialsSection: {
      heading: 'Chứng chỉ, Ngoại ngữ & Mã nguồn',
      lead: 'Tiến độ đào tạo SOC, chứng chỉ ngoại ngữ đã đạt và các kho mã nguồn công khai.',
      certsHeading: 'Chứng chỉ & Khóa đào tạo',
      languagesHeading: 'Ngôn ngữ, Kỹ năng mềm & Kho mã nguồn',
      softSkillsLabel: 'Kỹ năng mềm',
      reposLabel: 'Kho mã nguồn GitHub',
      statusLabels: {
        'in-progress': 'Đang học',
        completed: 'Đã hoàn thành',
        planned: 'Mục tiêu kế tiếp',
      },
      modulesCompleted: 'Học phần đã xong',
      modulesRemaining: 'Học phần còn lại',
      verifyCredential: 'Xác minh trên Credly',
    },
    skillsSection: {
      heading: 'Năng lực kỹ thuật',
      lead: 'Công cụ vận hành an ninh, phân tích mạng, phát hiện tấn công bằng ML và quản trị hệ thống.',
    },
    educationSection: {
      heading: 'Học vấn',
      courseworkLabel: 'Các môn học liên quan',
    },
    contactSection: {
      heading: 'Liên hệ trực tiếp',
      lead: 'Sẵn sàng trao đổi cho vị trí SOC Analyst, Kỹ sư An ninh thông tin và Cybersecurity Fresher.',
      emailLabel: 'Email',
      phoneLabel: 'Điện thoại',
      cvLabel: 'Hồ sơ CV (PDF)',
      profilesLabel: 'GitHub',
    },
    footer: {
      builtWith: 'Static Astro build · Cấu hình HTTP Security Headers nghiêm ngặt',
      backToTop: 'Lên đầu trang',
    },
    notFound: {
      title: 'Không tìm thấy trang',
      description: 'Đường dẫn hoặc báo cáo bạn đang tìm không tồn tại.',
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
