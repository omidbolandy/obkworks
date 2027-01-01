const SITE_URL = 'https://www.obkworks.tr';
const SITE_NAME = 'obkworks';
const DEFAULT_IMAGE = 'https://www.obkworks.tr/assets/obkworks_og_banner.png';

const defaultDescriptions = {
    en: 'Personal portfolio of obkworks featuring web development tools, Cisco and Windows Server networking labs, IT infrastructure calculators, and technical articles.',
    fa: 'نمونه کار شخصی obkworks شامل ابزارهای توسعه وب، آزمایشگاه های شبکه سیسکو و ویندوز سرور، ابزارهای محاسباتی زیرساخت فناوری اطلاعات و مقالات فنی.',
};

function absoluteUrl(path = '/') {
    return new URL(path, SITE_URL).href;
}

function upsertMeta(attribute, key, content) {
    let element = document.head.querySelector(`meta[${attribute}="${key}"]`);
    if (!element) {
        element = document.createElement('meta');
        element.setAttribute(attribute, key);
        document.head.appendChild(element);
    }
    element.setAttribute('content', content);
}

function upsertLink(rel, href, hreflang) {
    const selector = hreflang
        ? `link[rel="${rel}"][hreflang="${hreflang}"]`
        : `link[rel="${rel}"]`;
    let element = document.head.querySelector(selector);
    if (!element) {
        element = document.createElement('link');
        element.setAttribute('rel', rel);
        if (hreflang) element.setAttribute('hreflang', hreflang);
        document.head.appendChild(element);
    }
    element.setAttribute('href', href);
}

function upsertJsonLd(id, value) {
    let script = document.head.querySelector(`script[data-seo-schema="${id}"]`);
    if (!script) {
        script = document.createElement('script');
        script.type = 'application/ld+json';
        script.setAttribute('data-seo-schema', id);
        document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(value);
}

function localizedValue(value, locale, fallback = '') {
    if (!value) return fallback;
    if (typeof value === 'string') return value;
    return value[locale] || value.en || value.fa || fallback;
}

function getBreadcrumbs(route, locale) {
    const homeLabel = locale === 'fa' ? 'خانه' : 'Home';
    const items = [{ name: homeLabel, item: absoluteUrl('/') }];
    const segments = route.path.split('/').filter(Boolean);

    if (segments[0]?.toLowerCase() === 'articles') {
        items.push({ name: locale === 'fa' ? 'مقالات' : 'Articles', item: absoluteUrl('/Articles') });
    } else if (segments[0]?.toLowerCase() === 'projects') {
        items.push({ name: locale === 'fa' ? 'پروژه ها' : 'Projects', item: absoluteUrl('/Projects') });
    }

    if (route.name === 'ArticleDetails') {
        items.push({ name: localizedValue(route.meta.breadcrumb, locale, route.meta.title), item: absoluteUrl(route.fullPath) });
    } else if (route.name !== 'home' && route.name !== 'Articles' && route.name !== 'Projects') {
        items.push({ name: localizedValue(route.meta.breadcrumb, locale, route.meta.title), item: absoluteUrl(route.fullPath) });
    }

    return items.map((item, index) => ({ '@type': 'ListItem', position: index + 1, name: item.name, item: item.item }));
}

export function updateSeo(route, locale = 'en', options = {}) {
    const normalizedLocale = locale === 'fa' ? 'fa' : 'en';
    const canonicalUrl = absoluteUrl(route.fullPath || route.path || '/');
    const title = options.title || localizedValue(route.meta.title, normalizedLocale, SITE_NAME);
    const description = options.description || localizedValue(route.meta.description, normalizedLocale, defaultDescriptions[normalizedLocale]);
    const image = options.image || DEFAULT_IMAGE;

    document.title = title;
    document.documentElement.lang = normalizedLocale;
    document.documentElement.dir = normalizedLocale === 'fa' ? 'rtl' : 'ltr';

    upsertMeta('name', 'description', description);
    upsertMeta('property', 'og:type', options.type || 'website');
    upsertMeta('property', 'og:title', title);
    upsertMeta('property', 'og:description', description);
    upsertMeta('property', 'og:url', canonicalUrl);
    upsertMeta('property', 'og:site_name', SITE_NAME);
    upsertMeta('property', 'og:locale', normalizedLocale === 'fa' ? 'fa_IR' : 'en_US');
    upsertMeta('property', 'og:image', image);
    upsertMeta('name', 'twitter:card', 'summary_large_image');
    upsertMeta('name', 'twitter:title', title);
    upsertMeta('name', 'twitter:description', description);
    upsertMeta('name', 'twitter:image', image);

    upsertLink('canonical', canonicalUrl);
    upsertLink('alternate', canonicalUrl, 'en');
    upsertLink('alternate', canonicalUrl, 'fa');
    upsertLink('alternate', canonicalUrl, 'x-default');

    upsertJsonLd('person', {
    '@context': 'https://schema.org',
    '@type': 'Person',
    '@id': `${SITE_URL}/#person`,
    name: 'Omid Bolandy Natag',
    alternateName: ['امید بلندی نتاج', 'obkworks'],
    url: SITE_URL,
    image: DEFAULT_IMAGE,
    jobTitle: 'Network Specialist & Frontend Developer',
    sameAs: [
        'https://github.com/omidbolandy',
        'https://www.linkedin.com/in/omid-bolandy',
        'https://t.me/obkWorksBot',
        'https://automation.obkworks.tr',
        'https://docs.obkworks.tr',
        'https://downloads.obkworks.tr',
        'https://company.obkworks.tr',
        'https://store.obkworks.tr',
        'https://helpdesk.obkworks.tr',
        'https://topology.obkworks.tr',
        'https://sla.obkworks.tr',
        'https://netops.obkworks.tr',
        'https://invoice.obkworks.tr',
        'https://hub.obkworks.tr',
        'https://vault.obkworks.tr',
        'https://poe.obkworks.tr',
        'https://ups.obkworks.tr',
    ],
    knowsAbout: [
        'Cisco Networking',
        'Windows Server',
        'Vue.js',
        'Tailwind CSS',
        'IT Infrastructure',
    ],
});

    upsertJsonLd('breadcrumb', {
        '@context': 'https://schema.org',
        '@type': 'BreadcrumbList',
        itemListElement: getBreadcrumbs(route, normalizedLocale),
    });
}

function injectWebSite() {
    upsertJsonLd('website', {
        '@context': 'https://schema.org',
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: SITE_NAME,
        publisher: { '@id': `${SITE_URL}/#person` },
        potentialAction: {
            '@type': 'SearchAction',
            target: {
                '@type': 'EntryPoint',
                urlTemplate: `${SITE_URL}/search?q={search_term_string}`,
            },
            'query-input': 'required name=search_term_string',
        },
    });
}

function injectRelatedTools() {
    upsertJsonLd('software-apps', {
        '@context': 'https://schema.org',
        '@graph': [
            {
                '@type': 'WebApplication',
                '@id': 'https://topology.obkworks.tr/#app',
                name: 'Network Topology Tool',
                url: 'https://topology.obkworks.tr',
                applicationCategory: 'NetworkingApplication',
                operatingSystem: 'Web',
                description: [
                    { '@language': 'fa', '@value': 'ابزار طراحی و مستندسازی توپولوژی شبکه' },
                    { '@language': 'en', '@value': 'Network topology design and documentation tool' },
                ],
                author: { '@id': `${SITE_URL}/#person` },
                isPartOf: { '@id': `${SITE_URL}/#person` },
            },
            {
                '@type': 'WebApplication',
                '@id': 'https://sla.obkworks.tr/#app',
                name: 'SLA Calculator',
                url: 'https://sla.obkworks.tr',
                applicationCategory: 'BusinessApplication',
                operatingSystem: 'Web',
                description: [
                    { '@language': 'fa', '@value': 'ابزار محاسبه و مدیریت SLA' },
                    { '@language': 'en', '@value': 'SLA calculation and management tool' },
                ],
                author: { '@id': `${SITE_URL}/#person` },
                isPartOf: { '@id': `${SITE_URL}/#person` },
            },
            {
                '@type': 'WebApplication',
                '@id': 'https://netops.obkworks.tr/#app',
                name: 'NetOps Documentation Tool',
                url: 'https://netops.obkworks.tr',
                applicationCategory: 'NetworkingApplication',
                operatingSystem: 'Web',
                description: [
                    { '@language': 'fa', '@value': 'ابزار مستندسازی و مدیریت زیرساخت شبکه؛ ثبت و نگهداری اطلاعات دستگاه‌های شبکه و جزئیات پیکربندی هرکدام' },
                    { '@language': 'en', '@value': 'Network infrastructure documentation and management tool for recording devices and their configuration details' },
                ],
                author: { '@id': `${SITE_URL}/#person` },
                isPartOf: { '@id': `${SITE_URL}/#person` },
            },
            {
                '@type': 'WebApplication',
                '@id': 'https://invoice.obkworks.tr/#app',
                name: 'Invoice Tool',
                url: 'https://invoice.obkworks.tr',
                applicationCategory: 'BusinessApplication',
                operatingSystem: 'Web',
                description: [
                    { '@language': 'fa', '@value': 'ابزار صدور و مدیریت فاکتور' },
                    { '@language': 'en', '@value': 'Invoice generation and management tool' },
                ],
                author: { '@id': `${SITE_URL}/#person` },
                isPartOf: { '@id': `${SITE_URL}/#person` },
            },
            {
                '@type': 'WebApplication',
                '@id': 'https://vault.obkworks.tr/#app',
                name: 'Network Device Password Vault',
                url: 'https://vault.obkworks.tr',
                applicationCategory: 'SecurityApplication',
                operatingSystem: 'Web',
                description: [
                    { '@language': 'fa', '@value': 'گاوصندوق محلی رمز عبور شبکه در مرورگر با رمزنگاری اختیاری AES-256-GCM' },
                    { '@language': 'en', '@value': 'A local browser vault for network device credentials with optional AES-256-GCM encryption' },
                ],
                author: { '@id': `${SITE_URL}/#person` },
                isPartOf: { '@id': `${SITE_URL}/#website` },
            },
            {
                '@type': 'WebApplication',
                '@id': 'https://poe.obkworks.tr/#app',
                name: 'PoE Budget Calculator',
                url: 'https://poe.obkworks.tr',
                applicationCategory: 'NetworkingApplication',
                operatingSystem: 'Web',
                description: [
                    { '@language': 'fa', '@value': 'محاسبه بودجه توان PoE با استانداردهای IEEE و درنظرگرفتن افت کابل' },
                    { '@language': 'en', '@value': 'Calculate IEEE PoE power budgets while accounting for cable losses' },
                ],
                author: { '@id': `${SITE_URL}/#person` },
                isPartOf: { '@id': `${SITE_URL}/#website` },
            },
            {
                '@type': 'WebApplication',
                '@id': 'https://ups.obkworks.tr/#app',
                name: 'UPS Runtime Calculator',
                url: 'https://ups.obkworks.tr',
                applicationCategory: 'UtilitiesApplication',
                operatingSystem: 'Web',
                description: [
                    { '@language': 'fa', '@value': 'برآورد زمان پشتیبانی UPS، ظرفیت باتری و محدودیت توان بار' },
                    { '@language': 'en', '@value': 'Estimate UPS runtime, battery capacity, and load power limits' },
                ],
                author: { '@id': `${SITE_URL}/#person` },
                isPartOf: { '@id': `${SITE_URL}/#website` },
            },
            {
                '@type': 'WebSite',
                '@id': 'https://hub.obkworks.tr/#website',
                name: 'obk Hub — obk Works',
                url: 'https://hub.obkworks.tr',
                description: [
                    { '@language': 'fa', '@value': 'درگاه مرکزی معرفی وب‌اپ‌های obk Works و پورتال‌های تخصصی WordPress' },
                    { '@language': 'en', '@value': 'A central directory for obk Works web apps and specialist WordPress portals' },
                ],
                publisher: { '@id': `${SITE_URL}/#person` },
                isPartOf: { '@id': `${SITE_URL}/#website` },
            },
        ],
    });
}

export function injectStaticSeo() {
    injectWebSite();
    injectRelatedTools();
}

export function updateArticleSeo(route, locale, article, title, description) {
    let image = DEFAULT_IMAGE;
    if (article?.image) image = article.image.startsWith('http') ? article.image : absoluteUrl(article.image);

    updateSeo(route, locale, {
        title: `${title} | ${SITE_NAME}`,
        description,
        image,
        type: 'article',
    });

    upsertJsonLd('article', {
        '@context': 'https://schema.org',
        '@type': 'Article',
        headline: title,
        description,
        author: {
            '@type': 'Person',
            name: 'Omid Bolandy Natag',
            alternateName: ['امید بلندی نتاج', 'obkworks'],
            url: SITE_URL,
        },
        publisher: { '@id': `${SITE_URL}/#person` },
        datePublished: article.date,
        image,
        inLanguage: locale === 'fa' ? 'fa-IR' : 'en-US',
        mainEntityOfPage: absoluteUrl(route.fullPath),
    });
}
