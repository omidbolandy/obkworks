import { projects } from '../../src/data/projectsData.js';
import i18n from '../../src/i18n.js';
import { getArticleKnowledge } from './articleKnowledge.js';

const SITE_URL = 'https://www.obkworks.tr';

function getTranslation(locale, key) {
  if (!key) return '';

  const messages = i18n.global.getLocaleMessage(locale);

  return key.split('.').reduce((value, part) => {
    if (value && typeof value === 'object') {
      return value[part];
    }

    return undefined;
  }, messages) || '';
}

function getProjectCategory(project, locale) {
  const categoryKey = {
    frontEnd: 'projectsPage.frontEnd.title',
    networking: 'projectsPage.networking.title',
    itInfrastructureTools: 'projectsPage.itInfrastructureTools.title',
  }[project.category];

  return getTranslation(locale, categoryKey) || project.category || '';
}

export function getProjectKnowledge(locale = 'en') {
  const language = locale === 'fa' ? 'fa' : 'en';

  return projects.map((project) => ({
    type: 'project',
    id: project.id,
    title: getTranslation(language, project.titleKey) || project.id,
    description: getTranslation(language, project.descriptionKey),
    category: getProjectCategory(project, language),
    keywords: Array.isArray(project.keywords)
      ? project.keywords.filter(
          (keyword) => typeof keyword === 'string' && keyword.trim()
        )
      : [],
    url: `${SITE_URL}${project.path}`,
  }));
}

const TOOLS = [
  {
    id: 'obk-netops',
    url: 'https://netops.obkworks.tr',
    title: { en: 'obk NetOps', fa: 'obk NetOps' },
    description: {
      en: 'Network infrastructure management tool giving a clear overview of network status.',
      fa: 'ابزار مدیریت زیرساخت شبکه که دید روشنی از وضعیت شبکه ارائه می‌دهد.',
    },
    features: {
      en: ['Overview of network infrastructure status'],
      fa: ['نمایش کلی وضعیت زیرساخت شبکه'],
    },
    keywords: ['netops', 'network', 'infrastructure', 'شبکه', 'زیرساخت'],
  },
  {
    id: 'sla-tracker',
    url: 'https://sla.obkworks.tr',
    title: { en: 'SLA Tracker', fa: 'SLA Tracker' },
    description: {
      en: 'A tool for tracking service level agreements (SLA).',
      fa: 'ابزاری برای پیگیری سطح سرویس (SLA).',
    },
    features: {
      en: [
        'Tracks service uptime',
        'Logs downtime incidents',
        'Calculates monthly SLA performance',
        'Exports clear PDF reports',
      ],
      fa: [
        'پیگیری آپتایم سرویس',
        'ثبت قطعی‌ها (downtime)',
        'محاسبه عملکرد ماهانه SLA',
        'خروجی گزارش PDF',
      ],
    },
    keywords: ['sla', 'uptime', 'downtime', 'tracker', 'سطح سرویس'],
  },
  {
    id: 'topology-tool',
    url: 'https://topology.obkworks.tr',
    title: {
      en: 'Network Topology Diagram Tool',
      fa: 'ابزار دیاگرام توپولوژی شبکه',
    },
    description: {
      en: 'An in-browser tool to design and share network topology diagrams.',
      fa: 'ابزاری آنلاین برای طراحی و اشتراک‌گذاری دیاگرام توپولوژی شبکه در مرورگر.',
    },
    features: {
      en: [
        'Bilingual network diagrams',
        'Ready-made templates',
        'Adjustable layout',
        'Export to PNG, PDF, or JSON',
      ],
      fa: [
        'نقشه‌های شبکه دوزبانه',
        'قالب‌های آماده',
        'چیدمان قابل تنظیم',
        'خروجی PNG، PDF یا JSON',
      ],
    },
    keywords: ['topology', 'network diagram', 'vue flow', 'توپولوژی', 'دیاگرام شبکه'],
  },
  {
    id: 'invoice-generator',
    url: 'https://invoice.obkworks.tr',
    title: { en: 'Invoice Generator', fa: 'ابزار ساخت فاکتور' },
    description: {
      en: 'An online tool for creating IT quotes and invoices.',
      fa: 'ابزاری آنلاین برای ساخت پیش‌فاکتور و فاکتور IT.',
    },
    features: {
      en: ['Supports Persian and English', 'Exports to PDF and Excel'],
      fa: ['پشتیبانی از فارسی و انگلیسی', 'خروجی PDF و Excel'],
    },
    keywords: ['invoice', 'quote', 'pdf', 'excel', 'فاکتور', 'پیش فاکتور'],
  },
];

export function getToolsKnowledge(locale = 'en') {
  const language = locale === 'fa' ? 'fa' : 'en';

  return TOOLS.map((tool) => ({
    type: 'tool',
    id: tool.id,
    title: tool.title[language],
    description: tool.description[language],
    features: tool.features[language],
    keywords: tool.keywords,
    url: tool.url,
  }));
}

export function getResumeKnowledge(locale = 'en') {
  const language = locale === 'fa' ? 'fa' : 'en';

  const skillCategories = [
    'network',
    'virtualization',
    'web',
    'tools',
    'remoteManagement',
    'officeAutomation',
  ];

  return {
    name: getTranslation(language, 'home.hero.name').trim(),
    title: getTranslation(language, 'home.hero.title'),
    introduction: getTranslation(language, 'home.hero.description'),

    about: {
      title: getTranslation(language, 'home.about.title'),
      parts: [
        getTranslation(language, 'home.about.textPart1'),
        getTranslation(language, 'home.about.textPart2'),
        getTranslation(language, 'home.about.textPart3'),
        getTranslation(language, 'home.about.textPart4'),
      ].filter(Boolean),
    },

    education: {
      degree: getTranslation(language, 'home.education.degree'),
      university: getTranslation(language, 'home.education.university'),
      location: getTranslation(language, 'home.education.location'),
      duration: getTranslation(language, 'home.education.duration'),
      masterDuration: getTranslation(language, 'home.education.masterDuration'),
      masterDegree: getTranslation(language, 'home.education.masterDegree'),
    },

    skills: skillCategories.map((category) => ({
      category: getTranslation(
        language,
        `home.skills.categories.${category}.title`
      ),
      technologies: getTranslation(
        language,
        `home.skills.categories.${category}.text`
      ),
    })),

    roadmap: {
      title: getTranslation(language, 'home.roadmap.title'),
      description: getTranslation(language, 'home.roadmap.description'),
      steps: getTranslation(language, 'home.roadmap.steps'),
    },
  };
}

export function getSiteKnowledge(locale = 'en') {
  return {
    language: locale === 'fa' ? 'fa' : 'en',
    siteUrl: SITE_URL,
    contactUrl: `${SITE_URL}/contact`,
    resume: getResumeKnowledge(locale),
    projects: getProjectKnowledge(locale),
    tools: getToolsKnowledge(locale),
    articles: getArticleKnowledge(locale),
  };
}