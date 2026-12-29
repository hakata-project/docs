---
title: Установка
sidebar_position: 1
description: Что понадобится и как установить Hakata в Windows, Linux и macOS.
---

# Установка

Скачайте Hakata из [GitHub Releases](https://github.com/hakata-project/hakata/releases/latest). Это единственный официальный источник: официальных пакетов в `winget`, `scoop` и Homebrew нет. Устанавливать .NET не нужно.

Чтобы что-то переводить, нужен ещё [провайдер](/docs/getting-started/providers): облачный API (OpenAI, OpenRouter, Gemini, DeepSeek) или локальный сервер (Ollama, LM Studio).

## Системные требования

| Платформа | Версия | Архитектура | Примечания |
| --- | --- | --- | --- |
| Windows | Windows 10 или новее | `x64` | Звук и глобальные горячие клавиши работают без дополнительной настройки |
| Linux | Современный дистрибутив | `x64` | X11 или Wayland. Для речи нужны `libasound2` и `libsndfile1` |
| macOS | macOS 15 или новее | Apple Silicon (`arm64`) или Intel (`x64`) | Приложение нужно один раз разрешить в разделе «Конфиденциальность и безопасность» |

## Windows

1. Скачайте один из этих файлов:
   - `Hakata-win-Setup.exe` (рекомендуется). Устанавливает Hakata в профиль пользователя, не требует прав администратора и обновляется сам.
   - `Hakata-<version>-win-x64-portable.zip`. Портативная версия. Настройки и история всё равно хранятся по профилям, если не перенести их с помощью `HAKATA_HOME`.
2. Запустите установщик или распакуйте архив и откройте `hakata.exe`.

:::tip[Обновление портативной версии]
Портативная версия проверяет новые выпуски, но сама их не устанавливает, а открывает страницу выпуска. Сверьте новый архив с `SHA256SUMS.txt` и распакуйте его поверх своей папки. См. [Обновления](/docs/security-and-updates/updates-and-midnight).
:::

## Linux

1. Скачайте `Hakata.AppImage`.
2. Сделайте файл исполняемым и запустите:

   ```bash
   chmod +x Hakata.AppImage
   ./Hakata.AppImage
   ```

### Пакеты для речи

Для диктовки и озвучивания нужны две системные библиотеки. Звук идёт через ALSA в PulseAudio или PipeWire, а `libsndfile` декодирует сжатые форматы.

Debian, Ubuntu, Linux Mint:

```bash
sudo apt update && sudo apt install -y libasound2 libsndfile1
```

Fedora и дистрибутивы на базе RHEL:

```bash
sudo dnf install alsa-lib libsndfile
```

Arch Linux:

```bash
sudo pacman -S alsa-lib libsndfile
```

### Обновление AppImage

AppImage обновляется сам, если лежит в папке, доступной вам на запись (например, `~/Applications/Hakata.AppImage`), и запущен не от `root`. В остальных случаях Hakata только сообщает о новой версии и даёт ссылку на GitHub Releases.

### X11 и Wayland

- X11 (Linux Mint Cinnamon, обычные окружения на Xorg): `Ctrl+Alt+T`, `Ctrl+Alt+J` и двойной `Ctrl+C` работают сразу.
- KDE Plasma 6 на Wayland: работают глобальные горячие клавиши, двойной `Ctrl+C`, автовставка, окно у курсора и закрепление. Когда вы впервые закрепите это окно, Hakata добавит правило окна KWin (`hakata-quick-translate` в `~/.config/kwinrulesrc`), чтобы оно оставалось поверх полноэкранных окон.
- GNOME 49 и 50 на Wayland: откройте **Настройки → Быстрый перевод** (или третий шаг мастера настройки), нажмите **Установить интеграцию**, потом выйдите из системы и войдите снова. Так устанавливаются расширение GNOME Shell `hakata-shell-bridge@regularentropy.github.io` и файл `hakata.desktop`.
- Другие композиторы Wayland: если в вашем нет портала Global Shortcuts или `data-control`, назначьте в композиторе сочетание клавиш на команду `hakata --quick-translate`. Если `hakata` нет в `PATH`, укажите полный путь, например `/path/to/Hakata.AppImage --quick-translate`.

Подробнее: [Wayland и macOS](/docs/quick-translate/wayland-and-macos).

## macOS

1. Скачайте пакет для своего Mac:
   - Apple Silicon: `Hakata-osx-arm64-Setup.pkg` или `Hakata-osx-arm64-Portable.zip`
   - Intel: `Hakata-osx-x64-Setup.pkg` или `Hakata-osx-x64-Portable.zip`
2. Запустите установщик `.pkg` или распакуйте `.zip` и перенесите `Hakata.app` в **Программы**.

### Первый запуск

Сборки для macOS подписаны ad-hoc и не нотаризованы Apple, поэтому Gatekeeper может не дать открыть приложение:

1. Попробуйте открыть Hakata один раз.
2. Откройте **Системные настройки → Конфиденциальность и безопасность**, прокрутите до раздела «Безопасность» и нажмите **Открыть всё равно** рядом с сообщением о Hakata.

### Разрешения

Звук работает сразу. Два разрешения выдавать необязательно:

- Универсальный доступ позволяет «Быстрому переводу» брать выделенный текст и вставлять перевод в другие программы. Без него перевод копируется в буфер обмена.
- Микрофон нужен для диктовки. macOS запрашивает доступ к нему, только если запущен упакованный `.app`.

Оба разрешения можно выдать на третьем шаге [мастера настройки](/docs/getting-started/first-run-setup) или позже в **Настройки → Быстрый перевод** и **Настройки → Речь**.
