/**
 * Ortak footer bileşeni.
 * Geliştirici bilgisi, sayfa bağlantıları ve sosyal medya
 * hesaplarını merkezi olarak oluşturur.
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

export function createFooter({ t }) {
  const footer = createEl('footer', {
    className: 'app-footer',
    attrs: { role: 'contentinfo' },
  });

  const container = createEl('div', { className: 'container' });
  const row = createEl('div', { className: 'row g-4' });

  const brandCol = createEl('div', { className: 'col-12 col-md-6' });
  const brandTitle = createEl('h4', { text: 'DizinAtlas' });
  const brandDesc = createEl('p', {
    className: 'mb-0',
    text: t('footer.developerDescription'),
  });
  brandCol.append(brandTitle, brandDesc);

  const navCol = createEl('div', { className: 'col-12 col-md-3' });
  const navTitle = createEl('h4', { text: t('footer.pages') });
  const navList = createEl('ul');
  FOOTER_PAGES.forEach((p) => {
    const li = createEl('li');
    const a = createEl('a', {
      attrs: { href: p.href },
      text: t(p.key),
    });
    li.append(a);
    navList.append(li);
  });
  navCol.append(navTitle, navList);

  const socialCol = createEl('div', { className: 'col-12 col-md-3' });
  const socialTitle = createEl('h4', { text: t('footer.social') });
  const social = buildSocialLinks();
  socialCol.append(socialTitle, social);

  row.append(brandCol, navCol, socialCol);

  const bottom = createEl('div', { className: 'footer-bottom' });
  const copy = createEl('span', {
    text: `© ${new Date().getFullYear()} Engin ARSLAN — ${t('footer.rights')}`,
  });
  bottom.append(copy);

  container.append(row, bottom);
  footer.append(container);

  return footer;
}