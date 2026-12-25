// Korean is the default language (site root); English lives under /en.

export const headerData = {
  links: [
    { text: '홈', href: '/' },
    { text: '소개', href: '/about' },
    { text: '이력서', href: '/resume' },
  ],
  actions: [{ text: 'English', href: '/en' }],
};

export const headerDataEn = {
  links: [
    { text: 'Home', href: '/en' },
    { text: 'About', href: '/en/about' },
    { text: 'Resume', href: '/en/resume' },
  ],
  actions: [{ text: '한국어', href: '/' }],
};

export const footerData = {
  links: [
    {
      title: '사이트맵',
      links: [
        { text: '홈', href: '/' },
        { text: '소개', href: '/about' },
        { text: '이력서', href: '/resume' },
      ],
    },
    {
      title: '연락처',
      links: [
        { text: '이메일', href: 'mailto:minah.cheon@gmail.com' },
        { text: 'GitHub', href: 'https://github.com/minahcheon' },
      ],
    },
  ],
  secondaryLinks: [],
  socialLinks: [
    {
      ariaLabel: 'Email',
      icon: 'tabler:mail',
      href: 'mailto:minah.cheon@gmail.com',
    },
  ],
  footNote: `
    Made by <a class="text-blue-600 underline dark:text-muted" href="https://github.com/minahcheon">천민아</a> · All rights reserved.
  `,
};

export const footerDataEn = {
  links: [
    {
      title: 'Sitemap',
      links: [
        { text: 'Home', href: '/en' },
        { text: 'About', href: '/en/about' },
        { text: 'Resume', href: '/en/resume' },
      ],
    },
    {
      title: 'Connect',
      links: [
        { text: 'Email', href: 'mailto:minah.cheon@gmail.com' },
        { text: 'GitHub', href: 'https://github.com/minahcheon' },
      ],
    },
  ],
  secondaryLinks: [],
  socialLinks: [
    {
      ariaLabel: 'Email',
      icon: 'tabler:mail',
      href: 'mailto:minah.cheon@gmail.com',
    },
  ],
  footNote: `
    Made by <a class="text-blue-600 underline dark:text-muted" href="https://github.com/minahcheon">Min-Ah Cheon</a> · All rights reserved.
  `,
};
