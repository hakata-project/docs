---
title: Сборка из исходного кода
sidebar_position: 4
description: Как собрать, запустить и протестировать Hakata из исходного кода с помощью .NET 10 SDK.
---

# Сборка из исходного кода

Понадобятся [.NET 10 SDK](https://dotnet.microsoft.com/) и Git. В Linux для речи нужны ещё `libasound2` и `libsndfile1` (в некоторых дистрибутивах `alsa-lib` и `libsndfile`). Команды есть на странице [Установка](/docs/getting-started/installation).

## Клонирование и запуск

```bash
git clone https://github.com/hakata-project/hakata.git
cd hakata
dotnet run --project src/hakata
```

Флаги командной строки самой Hakata указывайте после `--`:

```bash
dotnet run --project src/hakata -- --profile work
```

Флаги и переменная `HAKATA_HOME` перечислены на странице [Командная строка и окружение](/docs/reference/cli-and-environment). С помощью `HAKATA_HOME` удобно держать профиль для разработки отдельно от рабочего.

:::note[Микрофон в macOS]
`dotnet run` запускает просто исполняемый файл без оболочки `.app`, поэтому macOS не запрашивает доступ к микрофону и диктовка не работает. Для неё нужен упакованный `.app`. Перевод и озвучивание работают как обычно.
:::

## Тесты

Тесты лежат в `tests/Hakata.Tests` и написаны на xUnit v3 и Avalonia.Headless.XUnit. Запустите их перед тем, как открывать pull request:

```bash
dotnet test tests/Hakata.Tests
```

## Сборка в один файл

Так же собирает CI. Замените `<rid>` на `win-x64`, `linux-x64`, `osx-arm64` или `osx-x64`:

```bash
dotnet publish src/hakata/hakata.csproj \
  --configuration Release \
  --runtime <rid> \
  --self-contained true \
  -p:PublishSingleFile=true \
  -p:IncludeNativeLibrariesForSelfExtract=true
```

В Linux и Windows сборка также копирует скрипт KWin для KDE Plasma (`integrations/kwin-script/contents/`) и расширение GNOME Shell (`integrations/gnome-shell-extension/`) к результату, поэтому интеграция с Wayland работает и при сборке из исходников.
