import { getPermalink, getBlogPermalink } from './utils/permalinks';

export const headerData = {
  links: [
    { text: 'About', href: getPermalink('/about') },
    { text: 'Resume', href: getPermalink('/resume') },
    { text: 'Blog', href: getBlogPermalink() },
  ],
  actions: [{ text: '한국어', href: '/ko' }],
};

export const headerDataKo = {
  links: [
    { text: '소개', href: '/ko/about' },
    { text: '이력서', href: '/ko/resume' },
    { text: '블로그', href: getBlogPermalink() },
  ],
  actions: [{ text: 'English', href: '/' }],
};

export const footerData = {
  links: [
    {
      title: 'Sitemap',
      links: [
        { text: 'About', href: getPermalink('/about') },
        { text: 'Resume', href: getPermalink('/resume') },
        { text: 'Blog', href: getBlogPermalink() },
      ],
    },
    {
      title: 'Connect',
      links: [
        { text: 'Email', href: 'mailto:minahcheon@metaintelligence.co.kr' },
        { text: 'MetaIntelligence', href: 'https://metaintelligence.co.kr' },
      ],
    },
  ],
  secondaryLinks: [],
  socialLinks: [
    {
      ariaLabel: 'Email',
      icon: 'tabler:mail',
      href: 'mailto:minahcheon@metaintelligence.co.kr',
    },
  ],
  footNote: `
    Made by <a class="text-blue-600 underline dark:text-muted" href="https://github.com/minahcheon">Cheon Min-Ah</a> · All rights reserved.
  `,
};

export const footerDataKo = {
  links: [
    {
      title: '사이트맵',
      links: [
        { text: '소개', href: '/ko/about' },
        { text: '이력서', href: '/ko/resume' },
        { text: '블로그', href: getBlogPermalink() },
      ],
    },
    {
      title: '연락처',
      links: [
        { text: '이메일', href: 'mailto:minahcheon@metaintelligence.co.kr' },
        { text: '메타인텔리전스', href: 'https://metaintelligence.co.kr' },
      ],
    },
  ],
  secondaryLinks: [],
  socialLinks: [
    {
      ariaLabel: 'Email',
      icon: 'tabler:mail',
      href: 'mailto:minahcheon@metaintelligence.co.kr',
    },
  ],
  footNote: `
    Made by <a class="text-blue-600 underline dark:text-muted" href="https://github.com/minahcheon">천민아</a> · All rights reserved.
  `,
};
