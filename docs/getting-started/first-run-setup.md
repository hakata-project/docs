---
title: First-Run Setup
sidebar_position: 2
description: The three steps of the setup wizard, covering appearance, providers and Quick Translate.
---

# First-run setup

The setup wizard opens by itself when you start a profile that has not been set up and has no provider yet. It has three steps.

To open it again, go to **Settings → Providers → Setup wizard** (`Ctrl+,`, or `Cmd+,` on macOS). Your existing providers are kept.

## Step 1: appearance

![Setup wizard, step 1](/img/docs/en/setup-1.webp)

- **Interface language:** **Follow OS**, or one of English, 日本語, 简体中文, Español, Deutsch, Français, Русский.
- **Theme:** **Follow OS**, **Light** or **Dark**.

Changes apply immediately. In a new profile, if you haven't changed the target language, it is set to match the interface language you pick here.

Click **Get started**.

## Step 2: provider

![Setup wizard, step 2](/img/docs/en/setup-2.webp)

Hakata checks the default ports for local servers. If Ollama (`http://localhost:11434/v1`) or LM Studio (`http://localhost:1234/v1`) is running, its button gets a green **Running** mark.

1. Pick a preset: **OpenAI**, **OpenRouter**, **Gemini**, **DeepSeek**, **Ollama (Local)**, **LM Studio (Local)** or **Custom**.
2. Fill in the fields:
   - **Name:** how the provider appears in lists.
   - **Base URL:** already filled in for presets. If you enter a non-local `http://` address, you get a warning, because plain HTTP would send your key unencrypted. Hakata [won't send a key that way](/docs/getting-started/providers#api-keys-and-https).
   - **API key:** required for cloud providers. The eye icon shows it, and **Get API key ↗** opens the provider's key page. Leave it empty for Ollama and LM Studio.
   - **Default model:** pick from the list or type a model ID.
3. Click **Test & load models**. The check also runs by itself when you stop typing a valid address and key.

If the check succeeds, you see how many models were found, and the preset's suggested model (or the first one in the list) is selected. If the provider has no `/models` list, type the model ID yourself.

Under **Additional models** you can add IDs that the list doesn't include.

To connect a second provider, click **+ Add another provider**. The first one moves to **Added providers**, where you can click it to edit or remove it with `×`.

If you don't want to connect anything yet, click **Skip for now**. If you have already added one and want to drop the current draft, the button reads **Skip this provider**.

Click **Continue**.

## Step 3: defaults

![Setup wizard, step 3](/img/docs/en/setup-3.webp)

- **Default target language:** what Hakata translates into.
- **Global hotkey:** turns `Ctrl+Alt+T` (`Ctrl+Option+T` on macOS) on or off.
- **Double-copy (Ctrl+C twice)**, on macOS **Double-copy (Cmd+C twice)**: opens Quick Translate when you copy text twice quickly.
- **Quick Translate action:** **Show quick translate popup** opens a small window near the cursor. **Translate and paste result** translates in the background and pastes over the selection, where the system allows it.

Depending on your system, you may also see:

- On Linux with Wayland: a **Wayland desktop integration** notice with an **Install integration** button, if the integration is missing or you are on GNOME 49/50. On GNOME, log out and back in after installing.
- On macOS: a **macOS permissions** card for Accessibility and Microphone, with **Request access**, **Open System Settings** and **Refresh** buttons. Without these permissions Hakata still works and copies translations to the clipboard.

If you added a provider, **Translate sample** checks the connection by translating a short sentence.

Click **Start translating**.

:::note[Closing the wizard early]
If you close the window on the first run, your language and theme are saved and the wizard won't open again by itself. Add providers in **Settings → Providers**.
:::
