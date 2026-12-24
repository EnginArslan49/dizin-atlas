/**
 * Ortak footer bileşeni.
 * Marka, sayfa bağlantıları, sosyal medya hesapları ve
 * geliştirici bilgisini merkezi olarak oluşturur.
 */

import { createEl, svgIcon } from '../utils/dom.js';

const SOCIAL_LINKS = [
  {
    name: 'GitHub',
    href: 'https://github.com/EnginArslan49?tab=repositories',
    icon: 'github',
  },
  {
    name: 'E-posta',
    href: 'mailto:arslanengin3175@mail.com',
    icon: 'mail',
  },
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/49engn04',
    icon: 'instagram',
  },
  {
    name: 'YouTube',
    href: 'https://www.youtube.com/@ramkafe',
    icon: 'youtube',
  },
  {
    name: 'LinkedIn',
    href: 'https://www.linkedin.com/in/engin-arslan-49e04/',
    icon: 'linkedin',
  },
];

const FOOTER_PAGES = [
  { href: 'index.html', key: 'nav.home' },
  { href: 'how-to-use.html', key: 'nav.howToUse' },
  { href: 'faq.html', key: 'nav.faq' },
  { href: 'privacy.html', key: 'nav.privacy' },
  { href: 'about.html', key: 'nav.about' },
];

function buildSocialLinks() {
  const wrapper = createEl('div', { className: 'social-links' });

  SOCIAL_LINKS.forEach((item) => {
    const isMail = item.href.startsWith('mailto:');
    const a = createEl('a', {
      attrs: {
        href: item.href,
        'aria-label': `Engin ARSLAN ${item.name}`,
        title: item.name,
        ...(isMail ? {} : { target: '_blank', rel: 'noopener noreferrer' }),
      },
    });
    a.append(svgIcon(item.icon, 18));
    wrapper.append(a);
  });

  return wrapper;
}

function buildBrandBlock(t) {
  const col = createEl('div', { className: 'col-12 col-lg-5' });

  const brand = createEl('a', {
    className: 'footer-brand',
    attrs: { href: 'index.html' },
  });
  brand.append(
    createEl('img', {
      className: 'footer-brand__logo',
      attrs: {
        src: 'assets/images/favicon.svg',
        alt: '',
        'aria-hidden': 'true',
        width: '24',
        height: '24',
      },
    }),
    createEl('span', { className: 'footer-brand__name', text: 'DizinAtlas' }),
  );

  const desc = createEl('p', {
    className: 'footer-desc',
    text: t('footer.developerDescription'),
  });

  col.append(brand, desc);
  return col;
}

function buildPagesBlock(t) {
  const col = createEl('div', { className: 'col-6 col-lg-3' });
  col.append(createEl('h4', { text: t('footer.pages') }));

  const list = createEl('ul');
  FOOTER_PAGES.forEach((p) => {
    const li = createEl('li');
    const a = createEl('a', {
      attrs: { href: p.href },
      text: t(p.key),
    });
    li.append(a);
    list.append(li);
  });

  col.append(list);
  return col;
}

function buildSocialBlock(t) {
  const col = createEl('div', { className: 'col-6 col-lg-4' });
  col.append(createEl('h4', { text: t('footer.social') }));
  col.append(buildSocialLinks());
  return col;
}

export function createFooter({ t }) {
  const footer = createEl('footer', {
    className: 'app-footer',
    attrs: { role: 'contentinfo' },
  });

  const container = createEl('div', { className: 'container' });
  const row = createEl('div', { className: 'row g-4' });

  row.append(
    buildBrandBlock(t),
    buildPagesBlock(t),
    buildSocialBlock(t),
  );

  const bottom = createEl('div', { className: 'footer-bottom' });

  const copyright = createEl('span', {
    className: 'footer-copyright',
    text: `© ${new Date().getFullYear()} Engin ARSLAN — ${t('footer.rights')}`,
  });

  bottom.append(copyright);

  container.append(row, bottom);
  footer.append(container);

  return footer;
}