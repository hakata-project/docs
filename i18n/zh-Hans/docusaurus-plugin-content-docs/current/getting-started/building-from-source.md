---
title: 从源码构建
sidebar_position: 4
description: 如何用 .NET 10 SDK 从源码构建、运行和测试 Hakata。
---

# 从源码构建

需要 [.NET 10 SDK](https://dotnet.microsoft.com/) 和 Git。在 Linux 上，语音功能还需要 `libasound2` 和 `libsndfile1`（有些发行版里叫 `alsa-lib` 和 `libsndfile`）。安装命令见[安装指南](/docs/getting-started/installation)。

## 克隆并运行

```bash
git clone https://github.com/hakata-project/hakata.git
cd hakata
dotnet run --project src/hakata
```

Hakata 自己的命令行参数要写在 `--` 后面：

```bash
dotnet run --project src/hakata -- --profile work
```

全部参数和 `HAKATA_HOME` 变量见[命令行与环境变量](/docs/reference/cli-and-environment)。用 `HAKATA_HOME` 可以把开发用的配置文件和日常使用的分开。

:::note[macOS 上的麦克风]
`dotnet run` 启动的是没有 `.app` 包的裸二进制文件，因此 macOS 不会请求麦克风权限，听写也用不了。要用听写，需要打包好的 `.app`。翻译和朗读不受影响。
:::

## 测试

测试代码在 `tests/Hakata.Tests` 中，使用 xUnit v3 和 Avalonia.Headless.XUnit。提交 Pull Request 之前请先运行：

```bash
dotnet test tests/Hakata.Tests
```

## 单文件构建

这和 CI 产出的构建相同。把 `<rid>` 换成 `win-x64`、`linux-x64`、`osx-arm64` 或 `osx-x64`：

```bash
dotnet publish src/hakata/hakata.csproj \
  --configuration Release \
  --runtime <rid> \
  --self-contained true \
  -p:PublishSingleFile=true \
  -p:IncludeNativeLibrariesForSelfExtract=true
```

在 Linux 和 Windows 上构建时，还会把 KDE Plasma 的 KWin 脚本（`integrations/kwin-script/contents/`）和 GNOME Shell 扩展（`integrations/gnome-shell-extension/`）复制到输出文件旁边，所以从源码构建的版本也能使用 Wayland 集成。
