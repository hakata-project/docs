import React, {useState} from 'react';
import Link from '@docusaurus/Link';
import Layout from '@theme/Layout';
import Translate, {translate} from '@docusaurus/Translate';
import useBaseUrl from '@docusaurus/useBaseUrl';
import clsx from 'clsx';
import styles from './index.module.css';

type Capability = {
  tag: string;
  title: string;
  description: string;
  to: string;
  linkLabel: string;
};

type PlatformInfo = {
  id: string;
  name: string;
  requirement: string;
  details: string;
  to: string;
  linkLabel: string;
};

type QuickLink = {
  label: string;
  to: string;
};

export default function Home(): React.JSX.Element {
  const [previewTheme, setPreviewTheme] = useState<'dark' | 'light'>('dark');
  const darkShotUrl = useBaseUrl('/img/screenshot-dark.png');
  const lightShotUrl = useBaseUrl('/img/screenshot-light.png');

  const capabilities: Capability[] = [
    {
      tag: translate({
        id: 'homepage.capabilities.providers.tag',
        message: 'Providers',
        description: 'Tag for Providers capability card',
      }),
      title: translate({
        id: 'homepage.capabilities.providers.title',
        message: 'Your own OpenAI-compatible API',
        description: 'Title for Providers capability card',
      }),
      description: translate({
        id: 'homepage.capabilities.providers.description',
        message:
          'Connect OpenAI, OpenRouter, Gemini, DeepSeek, local Ollama or LM Studio, or any /chat/completions endpoint. Assign different providers and models to each quality tier.',
        description: 'Description for Providers capability card',
      }),
      to: '/docs/getting-started/providers',
      linkLabel: translate({
        id: 'homepage.capabilities.providers.linkLabel',
        message: 'Configure providers',
        description: 'Link label for Providers capability card',
      }),
    },
    {
      tag: translate({
        id: 'homepage.capabilities.workspace.tag',
        message: 'Workspace',
        description: 'Tag for Workspace capability card',
      }),
      title: translate({
        id: 'homepage.capabilities.workspace.title',
        message: 'Alternatives, Word Insights & Diffs',
        description: 'Title for Workspace capability card',
      }),
      description: translate({
        id: 'homepage.capabilities.workspace.description',
        message:
          'Compare up to five alternative phrasings, inspect underlined word nuances in place, ask the model to adjust a phrase, or run a back-translation with diff highlighting.',
        description: 'Description for Workspace capability card',
      }),
      to: '/docs/translation/main-workspace',
      linkLabel: translate({
        id: 'homepage.capabilities.workspace.linkLabel',
        message: 'Explore Main Workspace',
        description: 'Link label for Workspace capability card',
      }),
    },
    {
      tag: translate({
        id: 'homepage.capabilities.quickTranslate.tag',
        message: 'Quick Translate',
        description: 'Tag for Quick Translate capability card',
      }),
      title: translate({
        id: 'homepage.capabilities.quickTranslate.title',
        message: 'Translate from anywhere',
        description: 'Title for Quick Translate capability card',
      }),
      description: translate({
        id: 'homepage.capabilities.quickTranslate.description',
        message:
          'Trigger a compact cursor popup or direct paste via global hotkey (Ctrl+Alt+T) or double Ctrl+C. Capture surrounding text as context (Ctrl+Alt+J) for accurate replies.',
        description: 'Description for Quick Translate capability card',
      }),
      to: '/docs/quick-translate/overview-and-triggers',
      linkLabel: translate({
        id: 'homepage.capabilities.quickTranslate.linkLabel',
        message: 'Set up Quick Translate',
        description: 'Link label for Quick Translate capability card',
      }),
    },
    {
      tag: translate({
        id: 'homepage.capabilities.control.tag',
        message: 'Control',
        description: 'Tag for Control capability card',
      }),
      title: translate({
        id: 'homepage.capabilities.control.title',
        message: '155 languages, Presets & Glossary',
        description: 'Title for Control capability card',
      }),
      description: translate({
        id: 'homepage.capabilities.control.description',
        message:
          'Pick from 155 languages with automatic detection and routing rules. Save tone, formality, and context into presets (Ctrl+1–9) and enforce terminology with per-pair glossaries.',
        description: 'Description for Control capability card',
      }),
      to: '/docs/translation/options-and-presets',
      linkLabel: translate({
        id: 'homepage.capabilities.control.linkLabel',
        message: 'Options & Presets',
        description: 'Link label for Control capability card',
      }),
    },
    {
      tag: translate({
        id: 'homepage.capabilities.speech.tag',
        message: 'Speech',
        description: 'Tag for Speech capability card',
      }),
      title: translate({
        id: 'homepage.capabilities.speech.title',
        message: 'Dictation & Read-Aloud',
        description: 'Title for Speech capability card',
      }),
      description: translate({
        id: 'homepage.capabilities.speech.description',
        message:
          'Record up to 5 minutes per take via /audio/transcriptions or listen to translations via /audio/speech with an encrypted local audio cache and audio file export.',
        description: 'Description for Speech capability card',
      }),
      to: '/docs/speech-and-history/speech-and-dictation',
      linkLabel: translate({
        id: 'homepage.capabilities.speech.linkLabel',
        message: 'Speech & Dictation',
        description: 'Link label for Speech capability card',
      }),
    },
    {
      tag: translate({
        id: 'homepage.capabilities.privacy.tag',
        message: 'Privacy',
        description: 'Tag for Privacy capability card',
      }),
      title: translate({
        id: 'homepage.capabilities.privacy.title',
        message: 'SecretGuard & Encrypted Storage',
        description: 'Title for Privacy capability card',
      }),
      description: translate({
        id: 'homepage.capabilities.privacy.description',
        message:
          'A zero-network local scanner flags API keys, tokens, and credentials before anything leaves your machine. Settings, history, and cached audio are encrypted with AES-256-GCM.',
        description: 'Description for Privacy capability card',
      }),
      to: '/docs/security-and-updates/secret-guard',
      linkLabel: translate({
        id: 'homepage.capabilities.privacy.linkLabel',
        message: 'SecretGuard & Privacy',
        description: 'Link label for Privacy capability card',
      }),
    },
  ];

  const platforms: PlatformInfo[] = [
    {
      id: 'windows',
      name: translate({
        id: 'homepage.platforms.windows.name',
        message: 'Windows',
        description: 'Windows platform card title',
      }),
      requirement: translate({
        id: 'homepage.platforms.windows.requirement',
        message: 'Windows 10 or newer (x64)',
        description: 'Windows platform system requirement',
      }),
      details: translate({
        id: 'homepage.platforms.windows.details',
        message:
          'Self-contained Velopack installer (Hakata-win-Setup.exe) with automatic in-place updates, or a portable .zip archive. No .NET runtime install or admin rights needed.',
        description: 'Windows platform details',
      }),
      to: '/docs/getting-started/installation',
      linkLabel: translate({
        id: 'homepage.platforms.windows.linkLabel',
        message: 'Windows installation',
        description: 'Windows platform link label',
      }),
    },
    {
      id: 'linux',
      name: translate({
        id: 'homepage.platforms.linux.name',
        message: 'Linux',
        description: 'Linux platform card title',
      }),
      requirement: translate({
        id: 'homepage.platforms.linux.requirement',
        message: 'AppImage (x64) · X11 & native Wayland',
        description: 'Linux platform system requirement',
      }),
      details: translate({
        id: 'homepage.platforms.linux.details',
        message:
          'Self-contained and self-updating AppImage. Includes native Wayland support with KDE Plasma 6 KWin integration and a built-in GNOME 49/50 shell extension.',
        description: 'Linux platform details',
      }),
      to: '/docs/quick-translate/wayland-and-macos',
      linkLabel: translate({
        id: 'homepage.platforms.linux.linkLabel',
        message: 'Wayland & Linux setup',
        description: 'Linux platform link label',
      }),
    },
    {
      id: 'macos',
      name: translate({
        id: 'homepage.platforms.macos.name',
        message: 'macOS',
        description: 'macOS platform card title',
      }),
      requirement: translate({
        id: 'homepage.platforms.macos.requirement',
        message: 'macOS 15 or newer (Apple Silicon & Intel)',
        description: 'macOS platform system requirement',
      }),
      details: translate({
        id: 'homepage.platforms.macos.details',
        message:
          'Self-contained .pkg installers and -Portable.zip archives with native CoreAudio speech, Keychain-sealed encryption, and Cmd shortcut ergonomics.',
        description: 'macOS platform details',
      }),
      to: '/docs/getting-started/installation',
      linkLabel: translate({
        id: 'homepage.platforms.macos.linkLabel',
        message: 'macOS installation',
        description: 'macOS platform link label',
      }),
    },
  ];

  const quickLinks: QuickLink[] = [
    {
      label: translate({
        id: 'homepage.hero.quickLinks.installation',
        message: 'Installation',
        description: 'Hero quick link label for Installation',
      }),
      to: '/docs/getting-started/installation',
    },
    {
      label: translate({
        id: 'homepage.hero.quickLinks.firstRun',
        message: 'First-Run Setup',
        description: 'Hero quick link label for First-Run Setup',
      }),
      to: '/docs/getting-started/first-run-setup',
    },
    {
      label: translate({
        id: 'homepage.hero.quickLinks.providers',
        message: 'Providers',
        description: 'Hero quick link label for Providers',
      }),
      to: '/docs/getting-started/providers',
    },
    {
      label: translate({
        id: 'homepage.hero.quickLinks.shortcuts',
        message: 'Keyboard Shortcuts',
        description: 'Hero quick link label for Keyboard Shortcuts',
      }),
      to: '/docs/reference/keyboard-shortcuts',
    },
    {
      label: translate({
        id: 'homepage.hero.quickLinks.troubleshooting',
        message: 'Troubleshooting',
        description: 'Hero quick link label for Troubleshooting',
      }),
      to: '/docs/reference/troubleshooting',
    },
  ];

  return (
    <Layout
      title={translate({
        id: 'homepage.meta.title',
        message: 'Hakata User Documentation',
        description: 'The homepage HTML title',
      })}
      description={translate({
        id: 'homepage.meta.description',
        message:
          'User guide for Hakata, a cross-platform desktop text translator powered by your own OpenAI-compatible API or local models.',
        description: 'The homepage meta description',
      })}
    >
      <div className={styles.pageRoot}>
        <header className={styles.hero}>
          <div className="container">
            <div className={styles.heroInner}>
              <div>
                <div className={styles.badgeRow}>
                  <span className={clsx(styles.badge, styles.badgeAccent)}>
                    <Translate id="homepage.hero.badge.byom" description="Hero accent badge">
                      Bring Your Own Model
                    </Translate>
                  </span>
                  <span className={styles.badge}>
                    <Translate
                      id="homepage.hero.badge.platforms"
                      description="Supported operating systems badge"
                    >
                      Windows · Linux · macOS
                    </Translate>
                  </span>
                  <span className={styles.badge}>AGPL-3.0</span>
                </div>
                <h1 className={styles.heroTitle}>
                  <Translate id="homepage.hero.title" description="Hero main heading">
                    Desktop text translation on your own terms.
                  </Translate>
                </h1>
                <p className={styles.heroLead}>
                  <Translate
                    id="homepage.hero.lead"
                    description="Hero lead paragraph"
                    values={{endpoint: <code>/chat/completions</code>}}
                  >
                    {
                      'Hakata is a cross-platform desktop translator built on Avalonia UI and .NET 10. Point it at OpenAI, OpenRouter, Gemini, DeepSeek, local Ollama or LM Studio, or any OpenAI-compatible {endpoint} server — with no forced subscriptions or per-word markups.'
                    }
                  </Translate>
                </p>
                <div className={styles.ctaRow}>
                  <Link className={styles.primaryBtn} to="/docs/intro">
                    <Translate id="homepage.hero.cta.docs" description="Hero primary CTA">
                      Read the Documentation
                    </Translate>
                  </Link>
                  <Link className={styles.secondaryBtn} to="/docs/getting-started/installation">
                    <Translate id="homepage.hero.cta.install" description="Hero installation CTA">
                      Installation Guide
                    </Translate>
                  </Link>
                  <Link
                    className={styles.secondaryBtn}
                    href="https://github.com/hakata-project/hakata/releases"
                  >
                    <Translate id="homepage.hero.cta.download" description="Hero download CTA">
                      Download Hakata
                    </Translate>
                  </Link>
                </div>
                <p className={styles.heroMeta}>
                  <Translate
                    id="homepage.hero.meta"
                    description="Hero summary feature line"
                  >
                    Local-first encrypted history, SecretGuard pre-send scanning, Quick Translate
                    overlay, voice dictation, and multi-profile isolation.
                  </Translate>
                </p>
                <nav
                  className={styles.badgeRow}
                  aria-label={translate({
                    id: 'homepage.hero.quickLinks.ariaLabel',
                    message: 'Quick start links',
                    description: 'Aria label for hero quick start links navigation',
                  })}
                  style={{marginTop: '1rem', marginBottom: 0}}
                >
                  {quickLinks.map((item) => (
                    <Link key={item.to} className={styles.badge} to={item.to}>
                      {item.label} →
                    </Link>
                  ))}
                </nav>
              </div>

              <div className={styles.showcaseCard}>
                <div className={styles.showcaseHeader}>
                  <span className={styles.showcaseLabel}>
                    <Translate
                      id="homepage.showcase.label"
                      description="Showcase card header showing active preview theme"
                      values={{
                        theme:
                          previewTheme === 'dark'
                            ? translate({
                                id: 'homepage.showcase.theme.dark',
                                message: 'Dark',
                                description: 'Dark theme name in showcase label',
                              })
                            : translate({
                                id: 'homepage.showcase.theme.light',
                                message: 'Light',
                                description: 'Light theme name in showcase label',
                              }),
                      }}
                    >
                      {'Hakata Main Workspace ({theme} theme)'}
                    </Translate>
                  </span>
                  <div
                    className={styles.themeToggleGroup}
                    role="group"
                    aria-label={translate({
                      id: 'homepage.showcase.themeToggle.ariaLabel',
                      message: 'Screenshot theme preview',
                      description: 'Aria label for theme preview toggle button group',
                    })}
                  >
                    <button
                      type="button"
                      className={clsx(
                        styles.themeToggleBtn,
                        previewTheme === 'dark' && styles.themeToggleBtnActive,
                      )}
                      onClick={() => setPreviewTheme('dark')}
                    >
                      <Translate
                        id="homepage.showcase.toggle.dark"
                        description="Dark theme toggle button"
                      >
                        Dark
                      </Translate>
                    </button>
                    <button
                      type="button"
                      className={clsx(
                        styles.themeToggleBtn,
                        previewTheme === 'light' && styles.themeToggleBtnActive,
                      )}
                      onClick={() => setPreviewTheme('light')}
                    >
                      <Translate
                        id="homepage.showcase.toggle.light"
                        description="Light theme toggle button"
                      >
                        Light
                      </Translate>
                    </button>
                  </div>
                </div>
                <div className={styles.screenshotFrame}>
                  <img
                    className={styles.screenshotImg}
                    src={previewTheme === 'dark' ? darkShotUrl : lightShotUrl}
                    alt={
                      previewTheme === 'dark'
                        ? translate({
                            id: 'homepage.showcase.img.alt.dark',
                            message: 'Hakata desktop translator main window in dark theme',
                            description: 'Alt text for dark theme workspace screenshot',
                          })
                        : translate({
                            id: 'homepage.showcase.img.alt.light',
                            message: 'Hakata desktop translator main window in light theme',
                            description: 'Alt text for light theme workspace screenshot',
                          })
                    }
                  />
                </div>
              </div>
            </div>
          </div>
        </header>

        <main>
          <section className={styles.section}>
            <div className="container">
              <div className={styles.sectionHeader}>
                <div className={styles.sectionEyebrow}>
                  <Translate
                    id="homepage.capabilities.eyebrow"
                    description="Core capabilities section eyebrow"
                  >
                    Core Capabilities
                  </Translate>
                </div>
                <h2 className={styles.sectionTitle}>
                  <Translate
                    id="homepage.capabilities.title"
                    description="Core capabilities section title"
                  >
                    Built for everyday reading, writing, and fast replies
                  </Translate>
                </h2>
                <p className={styles.sectionSubtitle}>
                  <Translate
                    id="homepage.capabilities.subtitle"
                    description="Core capabilities section subtitle"
                  >
                    Every workflow in Hakata is designed around control over your models, tone,
                    terminology, and local data.
                  </Translate>
                </p>
              </div>
              <div className={styles.cardGrid}>
                {capabilities.map((item) => (
                  <article key={item.to} className={styles.featureCard}>
                    <span className={styles.cardTag}>{item.tag}</span>
                    <h3 className={styles.cardTitle}>{item.title}</h3>
                    <p className={styles.cardBody}>{item.description}</p>
                    <Link
                      to={item.to}
                      style={{marginTop: 'auto', paddingTop: '0.35rem', fontSize: '0.88rem', fontWeight: 600}}
                    >
                      {item.linkLabel} →
                    </Link>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className={clsx(styles.section, styles.sectionMuted)}>
            <div className="container">
              <div className={styles.sectionHeader}>
                <div className={styles.sectionEyebrow}>
                  <Translate
                    id="homepage.platforms.eyebrow"
                    description="Cross-platform section eyebrow"
                  >
                    Cross-Platform
                  </Translate>
                </div>
                <h2 className={styles.sectionTitle}>
                  <Translate
                    id="homepage.platforms.title"
                    description="Cross-platform section title"
                  >
                    Self-contained builds for desktop systems
                  </Translate>
                </h2>
                <p className={styles.sectionSubtitle}>
                  <Translate
                    id="homepage.platforms.subtitle"
                    description="Cross-platform section subtitle"
                  >
                    Prebuilt packages include the runtime so you can install or run Hakata without
                    setting up .NET separately.
                  </Translate>
                </p>
              </div>
              <div className={styles.platformGrid}>
                {platforms.map((platform) => (
                  <article key={platform.id} className={styles.platformCard}>
                    <h3 className={styles.platformTitle}>{platform.name}</h3>
                    <div className={styles.platformReq}>{platform.requirement}</div>
                    <p className={styles.platformNotes}>{platform.details}</p>
                    <div style={{marginTop: '0.85rem', fontSize: '0.88rem', fontWeight: 600}}>
                      <Link to={platform.to}>{platform.linkLabel} →</Link>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          <section className={styles.section}>
            <div className="container">
              <div className={styles.bottomCta}>
                <div>
                  <h2 className={styles.bottomCtaTitle}>
                    <Translate
                      id="homepage.bottomCta.title"
                      description="Bottom CTA heading"
                    >
                      Ready to set up your first provider?
                    </Translate>
                  </h2>
                  <p className={styles.bottomCtaBody}>
                    <Translate
                      id="homepage.bottomCta.body"
                      description="Bottom CTA description"
                    >
                      Follow the installation guide for your OS, walk through the three-step setup
                      wizard, or browse the complete shortcut and troubleshooting references.
                    </Translate>
                  </p>
                </div>
                <div className={styles.ctaRow} style={{marginBottom: 0}}>
                  <Link className={styles.primaryBtn} to="/docs/getting-started/installation">
                    <Translate
                      id="homepage.bottomCta.install"
                      description="Bottom CTA install button"
                    >
                      Install Hakata
                    </Translate>
                  </Link>
                  <Link className={styles.secondaryBtn} to="/docs/intro">
                    <Translate
                      id="homepage.bottomCta.welcome"
                      description="Bottom CTA welcome guide button"
                    >
                      Open Welcome Guide
                    </Translate>
                  </Link>
                  <Link className={styles.secondaryBtn} to="/docs/reference/troubleshooting">
                    <Translate
                      id="homepage.bottomCta.troubleshooting"
                      description="Bottom CTA troubleshooting button"
                    >
                      Troubleshooting
                    </Translate>
                  </Link>
                </div>
              </div>
            </div>
          </section>
        </main>
      </div>
    </Layout>
  );
}
