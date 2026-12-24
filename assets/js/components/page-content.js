/**
 * İçerik sayfaları (About, How to Use, Privacy, FAQ).
 * Tüm metinler locales/*.json dosyalarından gelir.
 */

import { createEl, svgIcon } from '../utils/dom.js';

const DEVELOPER_AVATAR_URL = 'https://avatars.githubusercontent.com/u/155812612?v=4';

function createHero({ title, lead }) {
  const hero = createEl('header', { className: 'doc-hero' });
  hero.append(
    createEl('h1', { className: 'doc-hero__title', text: title }),
    createEl('p', { className: 'doc-hero__lead', text: lead }),
  );
  return hero;
}

function createSectionHeader(title, iconName) {
  const wrap = createEl('div', { className: 'doc-section__title' });
  if (iconName) {
    const icon = createEl('span', { className: 'doc-section__icon' });
    icon.append(svgIcon(iconName, 18));
    wrap.append(icon);
  }
  wrap.append(createEl('span', { text: title }));
  return wrap;
}

export function renderAboutPage({ t }) {
  const container = createEl('div', { className: 'container page-content doc-container' });

  container.append(createHero({
    title: t('pages.about.title'),
    lead: t('pages.about.lead'),
  }));

  const purpose = createEl('section', { className: 'doc-section' });
  purpose.append(
    createSectionHeader(t('pages.about.purposeTitle'), 'target'),
    createEl('p', { className: 'doc-text', text: t('pages.about.purposeText') }),
  );

  const featureIcons = ['folder', 'listTree', 'search', 'copy', 'globe', 'sun'];
  const features = createEl('section', { className: 'doc-section' });
  features.append(createSectionHeader(t('pages.about.featuresTitle'), 'sparkles'));

  const featureGrid = createEl('div', { className: 'feature-grid' });
  for (let i = 1; i <= 6; i += 1) {
    const card = createEl('div', { className: 'feature-card' });
    const icon = createEl('span', { className: 'feature-card__icon' });
    icon.append(svgIcon(featureIcons[i - 1], 18));
    card.append(
      icon,
      createEl('p', { className: 'feature-card__text', text: t(`pages.about.feature${i}`) }),
    );
    featureGrid.append(card);
  }
  features.append(featureGrid);

  const tech = createEl('section', { className: 'doc-section' });
  tech.append(
    createSectionHeader(t('pages.about.techTitle'), 'cpu'),
    createEl('p', { className: 'doc-text', text: t('pages.about.techText') }),
  );

  const devSection = createEl('section', { className: 'doc-section' });
  devSection.append(createSectionHeader(t('pages.about.developerTitle'), 'user'));

  const devCard = createEl('div', { className: 'dev-card' });
  const devBody = createEl('div', { className: 'dev-card__body' });

  const avatar = createEl('img', {
    className: 'dev-card__avatar',
    attrs: {
      src: DEVELOPER_AVATAR_URL,
      alt: 'Engin ARSLAN',
      width: '56',
      height: '56',
      loading: 'lazy',
      decoding: 'async',
    },
  });

  const identity = createEl('div');
  identity.append(
    createEl('h3', { className: 'dev-card__name', text: 'Engin ARSLAN' }),
    createEl('p', { className: 'dev-card__role', text: 'Full-Stack Developer' }),
  );

  devBody.append(avatar, identity);
  devCard.append(devBody);

  devCard.append(createEl('p', { className: 'dev-card__text', text: t('pages.about.developerText') }));

  const githubLink = createEl('a', {
    className: 'btn btn-outline-primary align-self-start',
    attrs: {
      href: 'https://github.com/EnginArslan49/dizin-atlas',
      target: '_blank',
      rel: 'noopener noreferrer',
    },
  });
  githubLink.append(
    svgIcon('github', 16),
    createEl('span', { text: t('pages.about.githubButton') }),
  );
  devCard.append(githubLink);

  devSection.append(devCard);

  container.append(purpose, features, tech, devSection);
  return container;
}

export function renderHowToUsePage({ t }) {
  const container = createEl('div', { className: 'container page-content doc-container' });

  container.append(createHero({
    title: t('pages.howToUse.title'),
    lead: t('pages.howToUse.lead'),
  }));

  const stepsSection = createEl('section', { className: 'doc-section' });
  const stepsList = createEl('div', { className: 'steps-list' });

  for (let i = 1; i <= 5; i += 1) {
    const card = createEl('article', { className: 'step-card' });

    const num = createEl('span', { className: 'step-card__num', text: String(i) });
    const body = createEl('div', { className: 'step-card__body' });

    body.append(
      createEl('h2', { className: 'step-card__title', text: t(`pages.howToUse.step${i}Title`) }),
      createEl('p', { className: 'step-card__text', text: t(`pages.howToUse.step${i}Text`) }),
    );

    card.append(num, body);
    stepsList.append(card);
  }
  stepsSection.append(stepsList);

  const exampleSection = createEl('section', { className: 'doc-section' });
  exampleSection.append(
    createSectionHeader(t('pages.howToUse.exampleTitle'), 'terminal'),
    createEl('p', { className: 'doc-text', text: t('pages.howToUse.exampleText') }),
  );

  const codeBlock = createEl('pre', { className: 'code-sample' });
  codeBlock.append(createEl('code', {
    text: `MyProject/
├── Controllers/
│   ├── HomeController.cs
│   └── UserController.cs
├── Models/
│   └── User.cs
├── Views/
│   └── Home/
│       └── Index.cshtml
└── Program.cs

— ${t('tree.signature')}`,
  }));
  exampleSection.append(codeBlock);

  container.append(stepsSection, exampleSection);
  return container;
}

export function renderPrivacyPage({ t }) {
  const container = createEl('div', { className: 'container page-content doc-container' });

  container.append(createHero({
    title: t('pages.privacy.title'),
    lead: t('pages.privacy.lead'),
  }));

  const sections = [
    ['introTitle', 'introText', 'shield'],
    ['noUploadTitle', 'noUploadText', 'cloudOff'],
    ['noReadTitle', 'noReadText', 'fileOff'],
    ['noWriteTitle', 'noWriteText', 'lock'],
    ['storageTitle', 'storageText', 'database'],
    ['permissionTitle', 'permissionText', 'key'],
    ['kvkkTitle', 'kvkkText', 'scale'],
  ];

  const grid = createEl('div', { className: 'privacy-grid' });
  sections.forEach(([titleKey, textKey, iconName]) => {
    const card = createEl('section', { className: 'privacy-card' });

    const head = createEl('div', { className: 'privacy-card__head' });
    const iconWrap = createEl('span', { className: 'privacy-card__icon' });
    iconWrap.append(svgIcon(iconName, 20));
    head.append(iconWrap, createEl('h2', {
      className: 'privacy-card__title',
      text: t(`pages.privacy.${titleKey}`),
    }));

    card.append(
      head,
      createEl('p', { className: 'privacy-card__text', text: t(`pages.privacy.${textKey}`) }),
    );
    grid.append(card);
  });

  container.append(grid);
  return container;
}

export function renderFaqPage({ t }) {
  const container = createEl('div', { className: 'container page-content doc-container' });

  container.append(createHero({
    title: t('pages.faq.title'),
    lead: t('pages.faq.lead'),
  }));

  const list = createEl('div', { className: 'faq-list' });

  for (let i = 1; i <= 8; i += 1) {
    const item = createEl('details', { className: 'faq-item' });

    const summary = createEl('summary', { className: 'faq-item__question' });
    summary.append(
      createEl('span', { className: 'faq-item__q', text: t(`pages.faq.q${i}`) }),
      svgIcon('chevronDown', 18),
    );

    const answer = createEl('div', { className: 'faq-item__answer' });
    answer.append(createEl('p', { text: t(`pages.faq.a${i}`) }));

    item.append(summary, answer);
    list.append(item);
  }

  container.append(list);
  return container;
}