/**
 * Ortak header bileşeni.
 * Tüm etiketler dil sisteminden gelir.
 */

import { NAV_ITEMS, getActivePageId } from './navigation.js';
import { createEl, svgIcon } from '../utils/dom.js';

function buildBrand() {
  const brand = createEl('a', {
    className: 'app-brand navbar-brand',
    attrs: { href: 'index.html' },
  });

  const logo = createEl('img', {
    className: 'app-brand__logo',
    attrs: {
      src: 'assets/images/favicon.svg',
      alt: '',
      'aria-hidden': 'true',
    },
  });

  const text = createEl('span', { text: 'DizinAtlas' });
  brand.append(logo, text);
  return brand;
}

function buildNavList(t) {
  const activeId = getActivePageId();
  const list = createEl('ul', {
    className: 'navbar-nav app-nav mx-auto mb-2 mb-lg-0',
  });

  NAV_ITEMS.forEach((item) => {
    const li = createEl('li', { className: 'nav-item' });
    const key = item.id === 'how-to-use' ? 'nav.howToUse' : `nav.${item.id}`;
    const link = createEl('a', {
      className: `nav-link${item.id === activeId ? ' active' : ''}`,
      attrs: {
        href: item.href,
        ...(item.id === activeId ? { 'aria-current': 'page' } : {}),
      },
      text: t(key),
    });
    li.append(link);
    list.append(li);
  });

  return list;
}

function buildThemeButton(t) {
  const btn = createEl('button', {
    className: 'icon-btn',
    attrs: {
      type: 'button',
      'aria-label': t('header.themeToggle'),
      title: t('header.themeToggle'),
    },
  });

  const theme = document.documentElement.getAttribute('data-theme');
  btn.append(svgIcon(theme === 'dark' ? 'sun' : 'moon', 18));

  btn.addEventListener('click', () => {
    const next = document.documentElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try {
      window.localStorage.setItem('dizinatlas:theme', next);
    } catch (_) {}
    btn.replaceChildren(svgIcon(next === 'dark' ? 'sun' : 'moon', 18));
  });

  return btn;
}

function buildLangButton(t, currentLang, onSelect) {
  const wrapper = createEl('div', { className: 'dropdown' });

  const btn = createEl('button', {
    className: 'icon-btn',
    attrs: {
      type: 'button',
      'data-bs-toggle': 'dropdown',
      'aria-expanded': 'false',
      'aria-label': t('header.languageSelect'),
      title: t('header.languageSelect'),
    },
  });
  btn.append(svgIcon('globe', 18));

  const menu = createEl('ul', {
    className: 'dropdown-menu dropdown-menu-end',
    attrs: { 'aria-label': t('header.languageSelect') },
  });

  const langs = [
    { code: 'tr', label: 'Türkçe' },
    { code: 'en', label: 'English' },
  ];

  langs.forEach((lang) => {
    const li = createEl('li');
    const a = createEl('a', {
      className: `dropdown-item${lang.code === currentLang ? ' active' : ''}`,
      attrs: { href: '#', 'data-lang': lang.code },
      text: lang.label,
    });
    a.addEventListener('click', (e) => {
      e.preventDefault();
      if (typeof onSelect === 'function' && lang.code !== currentLang) {
        onSelect(lang.code);
      }
    });
    li.append(a);
    menu.append(li);
  });

  wrapper.append(btn, menu);
  return wrapper;
}

export function createHeader({ t, currentLang, onLangChange }) {
  const header = createEl('header', {
    className: 'app-header',
    attrs: { role: 'banner' },
  });

  const container = createEl('div', { className: 'container' });
  const nav = createEl('nav', {
    className: 'navbar navbar-expand-lg',
    attrs: { 'aria-label': t('header.mainNavigation') },
  });

  const brand = buildBrand();

  const toggler = createEl('button', {
    className: 'navbar-toggler',
    attrs: {
      type: 'button',
      'data-bs-toggle': 'collapse',
      'data-bs-target': '#mainNav',
      'aria-controls': 'mainNav',
      'aria-expanded': 'false',
      'aria-label': t('header.menuToggle'),
    },
  });
  toggler.append(createEl('span', { className: 'navbar-toggler-icon' }));

  const collapse = createEl('div', {
    className: 'collapse navbar-collapse',
    attrs: { id: 'mainNav' },
  });

  const navList = buildNavList(t);
  const actions = createEl('div', { className: 'app-header__actions' });
  actions.append(
    buildThemeButton(t),
    buildLangButton(t, currentLang, onLangChange),
  );

  collapse.append(navList, actions);
  nav.append(brand, toggler, collapse);
  container.append(nav);
  header.append(container);

  return header;
}