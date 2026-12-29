import {themes as prismThemes} from 'prism-react-renderer';
import type {Config} from '@docusaurus/types';
import type * as Preset from '@docusaurus/preset-classic';

const config: Config = {
  title: 'Hakata',
  tagline: 'Desktop text translator for your own OpenAI-compatible API',
  favicon: 'img/favicon.ico',

  future: {
    v4: true,
  },

  url: 'https://docs.gethakata.com',
  baseUrl: '/',
  trailingSlash: false,

  organizationName: 'hakata-project',
  projectName: 'hakata-docs',

  onBrokenLinks: 'throw',
  onBrokenAnchors: 'throw',

  markdown: {
    hooks: {
      onBrokenMarkdownLinks: 'throw',
      onBrokenMarkdownImages: 'throw',
    },
  },

  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'ru', 'ja', 'zh-Hans'],
    localeConfigs: {
      en: {
        label: 'English',
        htmlLang: 'en',
      },
      ru: {
        label: 'Русский',
        htmlLang: 'ru',
      },
      ja: {
        label: '日本語',
        htmlLang: 'ja',
      },
      'zh-Hans': {
        label: '简体中文',
        htmlLang: 'zh-Hans',
      },
    },
  },

  presets: [
    [
      'classic',
      {
        docs: {
          sidebarPath: './sidebars.ts',
          routeBasePath: 'docs',
        },
        blog: false,
        theme: {
          customCss: './src/css/custom.css',
        },
      } satisfies Preset.Options,
    ],
  ],

  themeConfig: {
    colorMode: {
      defaultMode: 'dark',
      disableSwitch: false,
      respectPrefersColorScheme: true,
    },
    navbar: {
      title: 'Hakata',
      logo: {
        alt: 'Hakata logo',
        src: 'img/logo.svg',
      },
      items: [
        {
          type: 'docSidebar',
          sidebarId: 'docsSidebar',
          position: 'left',
          label: 'Docs',
        },
        {
          to: '/docs/reference/keyboard-shortcuts',
          label: 'Shortcuts',
          position: 'left',
        },
        {
          href: 'https://gethakata.com',
          label: 'Website',
          position: 'right',
        },
        {
          href: 'https://github.com/hakata-project/hakata/releases',
          label: 'Releases',
          position: 'right',
        },
        {
          href: 'https://github.com/hakata-project/hakata',
          label: 'GitHub',
          position: 'right',
        },
        {
          type: 'localeDropdown',
          position: 'right',
        },
      ],
    },
    footer: {
      style: 'dark',
      links: [
        {
          title: 'Documentation',
          items: [
            {
              label: 'Welcome & Overview',
              to: '/docs/intro',
            },
            {
              label: 'Installation',
              to: '/docs/getting-started/installation',
            },
            {
              label: 'Quick Translate',
              to: '/docs/quick-translate/overview-and-triggers',
            },
            {
              label: 'Troubleshooting',
              to: '/docs/reference/troubleshooting',
            },
          ],
        },
        {
          title: 'Downloads',
          items: [
            {
              label: 'Latest Releases',
              href: 'https://github.com/hakata-project/hakata/releases',
            },
          ],
        },
        {
          title: 'Project',
          items: [
            {
              label: 'Website',
              href: 'https://gethakata.com',
            },
            {
              label: 'GitHub Repository',
              href: 'https://github.com/hakata-project/hakata',
            },
            {
              label: 'AGPL-3.0 License',
              href: 'https://github.com/hakata-project/hakata/blob/main/LICENSE',
            },
          ],
        },
      ],
      copyright: 'Hakata User Documentation · AGPL-3.0-or-later',
    },
    prism: {
      theme: prismThemes.github,
      darkTheme: prismThemes.vsDark,
      additionalLanguages: ['bash', 'csharp', 'json', 'powershell'],
    },
  } satisfies Preset.ThemeConfig,
};

export default config;
