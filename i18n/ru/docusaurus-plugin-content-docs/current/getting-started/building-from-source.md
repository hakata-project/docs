---
title: Сборка из исходного кода
sidebar_position: 4
description: Клонирование репозитория Hakata, сборка и запуск из исходного кода с помощью .NET 10 SDK и выполнение тестов xUnit.
---

# Сборка из исходного кода

Hakata имеет открытый исходный код под лицензией **AGPL-3.0-or-later** и собирается под **.NET 10** (`net10.0`) с использованием **Avalonia UI**.

## Предварительные требования

- **[.NET 10 SDK](https://dotnet.microsoft.com/)**
- **Git**
- **Аудиопакеты Linux (только для Linux):** чтобы при запуске из исходного кода в Linux работали голосовая диктовка и воспроизведение озвучивания, установите `libasound2` и `libsndfile1` (или `alsa-lib` и `libsndfile` в зависимости от дистрибутива). Команды установки приведены в разделе [Установка](/docs/getting-started/installation).

---

## Клонирование и запуск

```bash
git clone https://github.com/hakata-project/hakata.git
cd hakata
dotnet run --project src/hakata
```

Чтобы передать флаги командной строки Hakata при запуске через `dotnet run`, укажите их после `--`:

```bash
dotnet run --project src/hakata -- --profile work
```

Все поддерживаемые флаги командной строки и работа переменной окружения `HAKATA_HOME` описаны в разделе [Флаги CLI, окружение и расположение файлов](/docs/reference/cli-and-environment).

:::note[Разрешение на доступ к микрофону в macOS при запуске из исходников]
В macOS команда `dotnet run` запускает неупакованный исполняемый файл без внешней оболочки `.app` и файла `Info.plist`. Для показа системного запроса доступа к **Микрофону** macOS требуется запуск упакованного пакета `.app`, содержащего ключ `NSMicrophoneUsageDescription` в `Info.plist`. Перевод текста и воспроизведение синтеза речи при запуске из исходников работают в обычном режиме.
:::

---

## Запуск тестов

Набор тестов Hakata находится в `tests/Hakata.Tests` и использует **xUnit v3** и **Avalonia.Headless.XUnit**:

```bash
dotnet test tests/Hakata.Tests
```

Если вы планируете отправить pull request, обязательно запустите `dotnet test tests/Hakata.Tests` перед отправкой.

---

## Интеграции с рабочим столом и автономные сборки

- **Модули Wayland для Linux:** на всех платформах, кроме macOS, проект `src/hakata/hakata.csproj` автоматически копирует скрипт KDE Plasma KWin (`integrations/kwin-script/contents/`) и расширение GNOME Shell (`integrations/gnome-shell-extension/`) рядом с выходными файлами сборки, поэтому функции интеграции Wayland работают даже при запуске из исходного кода. Подробнее см. в разделе [Настройка Wayland и macOS](/docs/quick-translate/wayland-and-macos).
- **Публикация автономного бинарного файла:** чтобы собрать однофайловую сборку Release аналогично CI (замените `<rid>` на `win-x64`, `linux-x64`, `osx-arm64` или `osx-x64`):

  ```bash
  dotnet publish src/hakata/hakata.csproj \
    --configuration Release \
    --runtime <rid> \
    --self-contained true \
    -p:PublishSingleFile=true \
    -p:IncludeNativeLibrariesForSelfExtract=true
  ```

---

## Следующие шаги

- Пройдите [Первоначальную настройку](/docs/getting-started/first-run-setup), чтобы подключить своего первого провайдера.
- Посмотрите раздел [Флаги CLI, окружение и расположение файлов](/docs/reference/cli-and-environment) для изолированного тестирования с помощью `HAKATA_HOME`.
