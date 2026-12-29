---
title: Building from Source
sidebar_position: 4
description: Clone the Hakata repository, build and run from source with the .NET 10 SDK, and execute the xUnit test suite.
---

# Building from Source

Hakata is open-source under the **AGPL-3.0-or-later** license and targets **.NET 10** (`net10.0`) with **Avalonia UI**.

## Prerequisites

- **[.NET 10 SDK](https://dotnet.microsoft.com/)**
- **Git**
- **Linux audio packages (Linux only):** To use voice dictation and read-aloud playback when running from source on Linux, install `libasound2` and `libsndfile1` (or `alsa-lib` and `libsndfile` depending on your distribution). See [Installation](/docs/getting-started/installation) for package commands.

---

## Clone and run

```bash
git clone https://github.com/hakata-project/hakata.git
cd hakata
dotnet run --project src/hakata
```

To pass Hakata CLI flags when running through `dotnet run`, place them after `--`:

```bash
dotnet run --project src/hakata -- --profile work
```

See [CLI & Environment](/docs/reference/cli-and-environment) for all supported command-line flags and the `HAKATA_HOME` environment variable.

:::note[macOS Microphone permission when running from source]
On macOS, `dotnet run` launches an unbundled binary without an enclosing `.app` bundle or `Info.plist`. Triggering the macOS **Microphone** permission prompt requires running a packaged `.app` bundle containing `NSMicrophoneUsageDescription` in `Info.plist`. Text translation and read-aloud playback still work normally when running from source.
:::

---

## Running the tests

Hakata's test suite lives in `tests/Hakata.Tests` and uses **xUnit v3** and **Avalonia.Headless.XUnit**:

```bash
dotnet test tests/Hakata.Tests
```

If you plan to contribute a pull request, run `dotnet test tests/Hakata.Tests` before submitting.

---

## Desktop integrations & self-contained builds

- **Linux Wayland helpers:** On non-macOS builds, `src/hakata/hakata.csproj` automatically copies the KDE Plasma KWin script (`integrations/kwin-script/contents/`) and GNOME Shell bridge extension (`integrations/gnome-shell-extension/`) next to the build output so Wayland integration features work even when running from source. See [Wayland & macOS Integration](/docs/quick-translate/wayland-and-macos).
- **Self-contained publish:** To produce a single-file Release build matching CI (replace `<rid>` with `win-x64`, `linux-x64`, `osx-arm64`, or `osx-x64`):

  ```bash
  dotnet publish src/hakata/hakata.csproj \
    --configuration Release \
    --runtime <rid> \
    --self-contained true \
    -p:PublishSingleFile=true \
    -p:IncludeNativeLibrariesForSelfExtract=true
  ```

---

## Next steps

- Review [First-Run Setup](/docs/getting-started/first-run-setup) to configure your first provider.
- Check [CLI & Environment](/docs/reference/cli-and-environment) for isolated dev profile testing with `HAKATA_HOME`.
