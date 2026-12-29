---
title: First-Run Setup
sidebar_position: 2
description: Walk through Hakata's 3-step onboarding wizard to pick your appearance, connect cloud or local providers, configure Quick Translate, and run a live sample translation.
---

# First-Run Setup

When you launch a profile that has not completed onboarding and has no provider configured yet, Hakata opens the **3-step Welcome to Hakata setup wizard** automatically.

You can also reopen the wizard at any time later via **Settings → Providers → Setup wizard** (`Ctrl+,` on Windows/Linux, `Cmd+,` on macOS). Re-running the wizard preserves your existing providers so you can review or add more without losing your configuration.

---

## Step 1 of 3 — Welcome & Appearance

![Setup wizard, step 1](/img/docs/en/setup-1.webp)

The first step introduces Hakata's core principles (bring-your-own API key or local model, Quick Translate from any app, local encryption, and SecretGuard) and lets you configure the look of the interface live:

- **Interface language:** Choose **Follow OS** or pick any of the 7 built-in UI languages (**English**, **日本語**, **简体中文**, **Español**, **Deutsch**, **Français**, **Русский**). Changes apply immediately.
- **Theme:** Choose **Follow OS**, **Light**, or **Dark**.

On a brand-new profile, if your default target language is still on its initial value, Hakata automatically aligns it with the UI language you pick in Step 1.

Click **Get started** to move to Step 2.

---

## Step 2 of 3 — Connect a provider

![Setup wizard, step 2](/img/docs/en/setup-2.webp)

Step 2 lets you connect one or more OpenAI-compatible endpoints.

### Local server detection

As soon as Step 2 opens, Hakata quietly probes the default ports for local servers in the background. If **Ollama** (`http://localhost:11434/v1`) or **LM Studio** (`http://localhost:1234/v1`) is already running on your machine, its preset chip displays a green **Running** badge.

### Selecting a preset & testing the connection

1. Pick one of the 7 preset chips:
   - **OpenAI**
   - **OpenRouter**
   - **Gemini**
   - **DeepSeek**
   - **Ollama (Local)**
   - **LM Studio (Local)**
   - **Custom**
2. Review or fill in the connection fields:
   - **Name:** Display name shown in tier and speech pickers.
   - **Base URL:** Pre-filled for presets, or enter any OpenAI-compatible URL. If you enter a non-local `http://` URL, Hakata shows a warning because plain HTTP sends API keys unencrypted — see [Providers](/docs/getting-started/providers) for Hakata's credential transport block.
   - **API key:** Required for cloud providers (use the eye icon to reveal/hide it, or click **Get API key ↗** to open the provider's key management page). Leave empty for keyless local servers like Ollama or LM Studio.
   - **Default model:** Searchable picker or free-text model ID.
3. Click **Test & load models** (Hakata also auto-probes after you pause typing a valid URL and key). When the `/models` check succeeds, Hakata reports how many models were found and pre-selects the preset's suggested model (if listed) or the first model in the catalog. If a provider does not publish `/models`, type the exact model ID manually.

### Additional models & multiple providers

- **Additional models:** Expand this disclosure to manually add model IDs that do not appear in the provider's `/models` response. They become available in tier pickers and the header quick-switcher.
- **Add another provider:** Click **+ Add another provider** to save the current connection as a chip under **Added providers** and configure another one (for example, pairing a fast local Ollama server with OpenRouter or OpenAI). Click any added chip to edit it, or click its close (`×`) button to remove it.
- **Skip for now:** If you are not ready to connect a provider yet, click **Skip for now** (or **Skip this provider** if you already added one and want to discard the current draft).

Click **Continue** to proceed to Step 3.

---

## Step 3 of 3 — Tailor your defaults

![Setup wizard, step 3](/img/docs/en/setup-3.webp)

Step 3 sets your default translation and Quick Translate behavior:

1. **Default target language:** Choose the language Hakata translates into by default.
2. **Quick Translate:**
   - **Global hotkey** (`Ctrl+Alt+T` on Windows/Linux, `Ctrl+Option+T` on macOS): Enable or disable triggering Quick Translate from any application.
   - **Double-copy** (**Double-copy (Ctrl+C twice)** on Windows/Linux, **Double-copy (Cmd+C twice)** on macOS): Trigger Quick Translate when copying text twice quickly.
   - **Quick Translate action:** Choose between **Show quick translate popup** (opens the compact floating card near your cursor) and **Translate and paste result** (translates in the background and pastes directly over the selection where supported).
3. **Platform integration & permissions (when applicable):**
   - **Linux Wayland:** If desktop integration is missing or you are on GNOME 49/50, Step 3 displays a **Wayland desktop integration** notice with an **Install integration** button. On GNOME, log out and back in after installing.
   - **macOS:** An optional **macOS permissions** card lets you check status (**Granted**, **Denied**, **Not requested**, etc.) and click **Request access**, **Open System Settings**, or **Refresh** for **Accessibility** and **Microphone**. Hakata still works without them by falling back to clipboard copy.
4. **Try a live translation:** If at least one provider is configured, click **Translate sample** to verify your connection end-to-end with a short sample sentence in real time.

Click **Start translating** to save your configuration and open the Main Window.

:::note[Dismissing the wizard early]
If you close the onboarding window before clicking **Start translating** on a first run, Hakata saves any language/theme choice you selected and marks onboarding as completed so the wizard does not interrupt your next launch. You can add or edit providers anytime in **Settings → Providers** or reopen the wizard with **Setup wizard**.
:::

---

## Where to go next

- Explore all 7 presets, URL rules, pricing, and proxies in [Providers](/docs/getting-started/providers).
- Learn how the dual-pane translator works in [Main Workspace](/docs/translation/main-workspace).
- Set up global triggers and reply context in [Quick Translate Overview & Triggers](/docs/quick-translate/overview-and-triggers).
