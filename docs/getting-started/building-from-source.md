---
title: Building from Source
sidebar_position: 4
description: How to build, run and test Hakata from source with the .NET 10 SDK.
---

# Building from source

You need [the .NET 10 SDK](https://dotnet.microsoft.com/) and Git. On Linux, speech also needs `libasound2` and `libsndfile1` (`alsa-lib` and `libsndfile` on some distributions). The commands are in [Installation](/docs/getting-started/installation).

## Clone and run

```bash
git clone https://github.com/hakata-project/hakata.git
cd hakata
dotnet run --project src/hakata
```

Hakata's own command-line flags go after `--`:

```bash
dotnet run --project src/hakata -- --profile work
```

The flags and the `HAKATA_HOME` variable are listed in [CLI & Environment](/docs/reference/cli-and-environment). `HAKATA_HOME` is handy for keeping a development profile apart from your real one.

:::note[Microphone on macOS]
`dotnet run` starts a bare binary without an `.app` bundle, so macOS never asks for microphone access and dictation doesn't work. You need a packaged `.app` for that. Translation and read-aloud work as usual.
:::

## Tests

The tests are in `tests/Hakata.Tests` and use xUnit v3 and Avalonia.Headless.XUnit. Run them before opening a pull request:

```bash
dotnet test tests/Hakata.Tests
```

## Single-file build

This is the same build that CI produces. Replace `<rid>` with `win-x64`, `linux-x64`, `osx-arm64` or `osx-x64`:

```bash
dotnet publish src/hakata/hakata.csproj \
  --configuration Release \
  --runtime <rid> \
  --self-contained true \
  -p:PublishSingleFile=true \
  -p:IncludeNativeLibrariesForSelfExtract=true
```

On Linux and Windows the build also copies the KDE Plasma KWin script (`integrations/kwin-script/contents/`) and the GNOME Shell extension (`integrations/gnome-shell-extension/`) next to the output, so the Wayland integration works from a source build too.
