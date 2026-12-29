---
title: 从源码构建
sidebar_position: 4
description: 克隆 Hakata 仓库，使用 .NET 10 SDK 从源码构建并运行应用，以及执行 xUnit 测试套件。
---

# 从源码构建

Hakata 基于 **AGPL-3.0-or-later** 许可证开源，使用 **.NET 10**（`net10.0`）和 **Avalonia UI** 构建。

## 前置条件

- **[.NET 10 SDK](https://dotnet.microsoft.com/)**
- **Git**
- **Linux 音频软件包（仅限 Linux）：** 若要在 Linux 上从源码运行时使用语音听写与朗读播放，请安装 `libasound2` 和 `libsndfile1`（或根据发行版安装 `alsa-lib` 和 `libsndfile`）。安装命令请见[安装指南](/docs/getting-started/installation)。

---

## 克隆并运行

```bash
git clone https://github.com/hakata-project/hakata.git
cd hakata
dotnet run --project src/hakata
```

若要在使用 `dotnet run` 时向 Hakata 传递 CLI 参数，请将其放在 `--` 之后：

```bash
dotnet run --project src/hakata -- --profile work
```

有关所有支持的命令行参数及 `HAKATA_HOME` 环境变量，请参见[命令行参数、环境变量与文件位置](/docs/reference/cli-and-environment)。

:::note[从源码运行时的 macOS 麦克风权限说明]
在 macOS 上，`dotnet run` 启动的是未打包的独立二进制文件，没有外层的 `.app` 应用包及 `Info.plist`。只有运行在 `Info.plist` 中包含 `NSMicrophoneUsageDescription` 的打包 `.app` 应用包时，才能触发 macOS 的**麦克风**权限请求弹窗。从源码运行时，文本翻译与朗读播放仍可正常工作。
:::

---

## 运行测试

Hakata 的测试套件位于 `tests/Hakata.Tests`，基于 **xUnit v3** 和 **Avalonia.Headless.XUnit**：

```bash
dotnet test tests/Hakata.Tests
```

如果您计划提交 Pull Request，请在提交前先运行 `dotnet test tests/Hakata.Tests`。

---

## 桌面集成与自包含发布

- **Linux Wayland 辅助组件：** 在非 macOS 平台上构建时，`src/hakata/hakata.csproj` 会自动将 KDE Plasma KWin 脚本（`integrations/kwin-script/contents/`）和 GNOME Shell 桥接扩展（`integrations/gnome-shell-extension/`）复制到构建输出目录旁，因此即使从源码运行，Wayland 集成功能也能正常使用。详情见 [Wayland 与 macOS 配置](/docs/quick-translate/wayland-and-macos)。
- **自包含发布：** 若要生成与 CI 一致的单文件 Release 构建（将 `<rid>` 替换为 `win-x64`、`linux-x64`、`osx-arm64` 或 `osx-x64`）：

  ```bash
  dotnet publish src/hakata/hakata.csproj \
    --configuration Release \
    --runtime <rid> \
    --self-contained true \
    -p:PublishSingleFile=true \
    -p:IncludeNativeLibrariesForSelfExtract=true
  ```

---

## 下一步

- 查看[首次配置](/docs/getting-started/first-run-setup)以配置您的第一个提供商。
- 查看[命令行参数、环境变量与文件位置](/docs/reference/cli-and-environment)，了解如何使用 `HAKATA_HOME` 进行隔离的开发配置文件测试。
