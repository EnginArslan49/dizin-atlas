/**
 * Sayfa başlığı, meta açıklaması, canonical, Open Graph,
 * Twitter Card ve JSON-LD yapılandırılmış verilerini
 * aktif dile ve sayfaya göre günceller.
 */

import { getLanguage, t } from './language-service.js';

const BASE_URL = 'https://engin-arslan49.github.io/dizin-atlas/';

const PAGE_PATHS = {
  index: '',
  'how-to-use': 'how-to-use.html',
  faq: 'faq.html',
  privacy: 'privacy.html',
  about: 'about.html',
};

const META_BY_PAGE = {
  index: {
    tr: {
      title: 'DizinAtlas – Yerel Dosya ve Klasör Ağacı Görüntüleyici',
      description: 'Yerel klasörlerinizi tarayıcınızda inceleyin, proje ağacınızı yapay zekâ araçlarına tek tıkla kopyalayın. Ücretsiz, açık kaynak ve gizlilik odaklı.',
    },
    en: {
      title: 'DizinAtlas – Local File and Folder Tree Viewer',
      description: 'Inspect local folders in your browser and copy your project tree to AI tools with one click. Free, open source and privacy-focused.',
    },
  },
  'how-to-use': {
    tr: {
      title: 'Nasıl Kullanılır? – DizinAtlas',
      description: 'DizinAtlas nasıl kullanılır? Klasör seçimi, sürükle-bırak, arama, filtreleme, kopyalama ve PNG indirme rehberi.',
    },
    en: {
      title: 'How to Use – DizinAtlas',
      description: 'How to use DizinAtlas: folder selection, drag and drop, search, filtering, copying and PNG export guide.',
    },
  },
  faq: {
    tr: {
      title: 'Sıkça Sorulan Sorular – DizinAtlas',
      description: 'DizinAtlas ücretsiz mi? Dosyalar sunucuya yükleniyor mu? Hangi tarayıcılar destekleniyor? Tüm soruların yanıtları.',
    },
    en: {
      title: 'Frequently Asked Questions – DizinAtlas',
      description: 'Is DizinAtlas free? Are files uploaded to a server? Which browsers are supported? Answers to all your questions.',
    },
  },
  privacy: {
    tr: {
      title: 'Gizlilik ve KVKK – DizinAtlas',
      description: 'DizinAtlas gizlilik yaklaşımı ve KVKK bilgilendirmesi. Dosyalarınız sunucuya yüklenmez, içerikler okunmaz.',
    },
    en: {
      title: 'Privacy & KVKK – DizinAtlas',
      description: 'DizinAtlas privacy approach and KVKK disclosure. Your files are never uploaded and contents are never read.',
    },
  },
  about: {
    tr: {
      title: 'Hakkında – DizinAtlas',
      description: 'DizinAtlas hakkında: amaç, teknik yaklaşım, geliştirici bilgileri ve açık kaynak lisans.',
    },
    en: {
      title: 'About – DizinAtlas',
      description: 'About DizinAtlas: purpose, technical approach, developer info and open source license.',
    },
  },
};

function getPageId() {
  const path = window.location.pathname.split('/').pop() || 'index.html';
  const cleaned = path.replace('.html', '');
  return cleaned === '' ? 'index' : cleaned;
}

function setMeta(selector, attr, value) {
  let el = document.head.querySelector(selector);
  if (!el) {
    el = document.createElement('meta');
    const nameMatch = selector.match(/meta\[name="([^"]+)"\]/);
    const propMatch = selector.match(/meta\[property="([^"]+)"\]/);
    if (nameMatch) el.setAttribute('name', nameMatch[1]);
    if (propMatch) el.setAttribute('property', propMatch[1]);
    document.head.appendChild(el);
  }
  el.setAttribute(attr, value);
}

function setCanonical(url) {
  let link = document.head.querySelector('link[rel="canonical"]');
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', url);
}

function setJsonLd(id, data) {
  const existing = document.getElementById(id);
  if (existing) existing.remove();
  const script = document.createElement('script');
  script.type = 'application/ld+json';
  script.id = id;
  script.textContent = JSON.stringify(data);
  document.head.appendChild(script);
}

function applyBasicMeta({ title, description, pageUrl, imageUrl }) {
  document.title = title;
  setMeta('meta[name="description"]', 'content', description);
  setCanonical(pageUrl);

  setMeta('meta[property="og:title"]', 'content', title);
  setMeta('meta[property="og:description"]', 'content', description);
  setMeta('meta[property="og:url"]', 'content', pageUrl);
  setMeta('meta[property="og:type"]', 'content', 'website');
  setMeta('meta[property="og:site_name"]', 'content', 'DizinAtlas');
  setMeta('meta[property="og:image"]', 'content', imageUrl);
  setMeta('meta[property="og:locale"]', 'content', getLanguage() === 'tr' ? 'tr_TR' : 'en_US');

  setMeta('meta[name="twitter:card"]', 'content', 'summary_large_image');
  setMeta('meta[name="twitter:title"]', 'content', title);
  setMeta('meta[name="twitter:description"]', 'content', description);
  setMeta('meta[name="twitter:image"]', 'content', imageUrl);
}

function injectSoftwareApplicationJsonLd() {
  const lang = getLanguage();
  const description = lang === 'tr'
    ? 'Yerel dosya ve klasör ağaçlarını tarayıcıda inceleyen, proje dizinini yapay zekâ araçlarına aktaran ücretsiz açık kaynak web aracı.'
    : 'A free open source web tool to inspect local file and folder trees in the browser and export project structure to AI tools.';

  setJsonLd('ld-software', {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'DizinAtlas',
    description,
    applicationCategory: 'DeveloperApplication',
    operatingSystem: 'Web Browser',
    url: BASE_URL,
    license: 'https://opensource.org/licenses/MIT',
    author: {
      '@type': 'Person',
      name: 'Engin ARSLAN',
      url: 'https://github.com/EnginArslan49',
    },
    offers: {
      '@type': 'Offer',
      price: '0',
      priceCurrency: 'USD',
    },
    featureList: [
      'Local folder scanning',
      'Interactive directory tree',
      'Search and filter',
      'Copy tree structure',
      'PNG export',
      'Turkish and English interface',
      'Light and dark theme',
    ],
  });
}

function injectFaqJsonLd() {
  const items = [];
  for (let i = 1; i <= 8; i += 1) {
    const q = t(`pages.faq.q${i}`);
    const a = t(`pages.faq.a${i}`);
    if (q && a) {
      items.push({
        '@type': 'Question',
        name: q,
        acceptedAnswer: { '@type': 'Answer', text: a },
      });
    }
  }

  setJsonLd('ld-faq', {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items,
  });
}

function injectHowToJsonLd() {
  const lang = getLanguage();
  const steps = [];
  for (let i = 1; i <= 5; i += 1) {
    steps.push({
      '@type': 'HowToStep',
      position: i,
      name: t(`pages.howToUse.step${i}Title`),
      text: t(`pages.howToUse.step${i}Text`),
    });
  }

  setJsonLd('ld-howto', {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: lang === 'tr' ? 'DizinAtlas Nasıl Kullanılır?' : 'How to Use DizinAtlas',
    description: lang === 'tr'
      ? 'DizinAtlas ile yerel klasör ağacını inceleme adımları.'
      : 'Steps to inspect a local folder tree with DizinAtlas.',
    step: steps,
  });
}

export function applyPageSeo() {
  const lang = getLanguage();
  const pageId = getPageId();
  const meta = (META_BY_PAGE[pageId] || META_BY_PAGE.index)[lang]
    || META_BY_PAGE.index.tr;

  const path = PAGE_PATHS[pageId] || '';
  const pageUrl = BASE_URL + path;
  const imageUrl = BASE_URL + 'assets/images/logo.svg';

  applyBasicMeta({
    title: meta.title,
    description: meta.description,
    pageUrl,
    imageUrl,
  });

  injectSoftwareApplicationJsonLd();

  if (pageId === 'faq') injectFaqJsonLd();
  if (pageId === 'how-to-use') injectHowToJsonLd();

  const skipLink = document.querySelector('.skip-link');
  if (skipLink) {
    skipLink.textContent = lang === 'tr' ? 'İçeriğe atla' : 'Skip to content';
  }
}