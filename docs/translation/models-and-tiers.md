---
title: Models & Quality Tiers
sidebar_position: 3
description: Route Basic, Standard, and Best quality tiers across providers, use the header Model quick-switcher, and tune reasoning effort, fidelity, temperature, and max tokens.
---

# Models & Quality Tiers

Hakata lets you assign different providers, models, and reasoning effort levels to three quality tiers—**Basic**, **Standard**, and **Best**—so you can balance speed, cost, and translation nuance without editing provider settings every time.

## Quality tiers

In the Main Window options bar, select one of the three tiers:

| Tier | Default role | Notes |
| --- | --- | --- |
| **Basic** | Fast everyday gist | Also always used for **language detection** and **transliteration** when auto-detecting (unless a session model override is active in the header). |
| **Standard** | Default tier for everyday runs | Preselected for new profiles. |
| **Best** | Nuanced & complex texts | Instructs the model to prioritize accuracy and nuance over speed and verify every clause silently. |

- **Alternatives, Word Insights, and Back-translation:** These follow the translation route you used (unless Word Insights has its own dedicated model configured in **Settings → Translation**).
- **Fallback if Basic fails:** If the **Basic** tier route fails during language detection or transliteration (for example, a stopped local server), Hakata falls back to the active translation route.

## Header Model quick-switcher

Click the **Model** button in the top-right header of the Main Window to switch models on the fly for the **current session** without modifying your saved tier settings:

![Model quick-switcher](/img/docs/en/models.webp)

- Lists the default model and any **Additional models** from every configured provider (labeled `<Provider> · <Model>` when multiple providers are configured), plus any models assigned to tiers.
- Picking a model creates a **session override**—all Main Window translations, detection, transliteration, alternatives, and back-translations use that override until you either pick another model or click any **Basic / Standard / Best** tier pill (which clears the session override and returns to saved tier routing).

:::tip[Adding unlisted models to the switcher]
If your provider's `/models` endpoint omits a model ID (or you want quick access to a custom alias), add it under **Settings → Providers → Additional models**. It will immediately appear in the header quick-switcher and tier model pickers.
:::

## Settings → Models (Model routing)

Open **Settings → Models** (`Ctrl+,`) to configure persistent routing:

1. **Reload:** Click **Reload** in the top-right of the page to refresh `/models` lists across all configured providers.
2. **Quality tiers (`Basic`, `Standard`, `Best`):**
   - **Provider:** Pick a specific provider or leave on **Default** (uses your Primary/first provider in **Settings → Providers**).
   - **Model:** Pick from the provider's loaded/favorite models, type any model ID, or leave empty to use that provider's **Default model**.
   - **Effort:** Optional per-tier `reasoning_effort` override (when supported by the provider/model, such as OpenRouter `reasoning.supported_efforts` or standard effort levels). Leave empty to inherit **Default reasoning effort**.
3. **Default reasoning effort (`All tiers`):** Sets the base `reasoning_effort` sent on any tier that does not specify its own per-tier effort. Leave empty to omit `reasoning_effort` and let the provider decide.

:::info[Reasoning effort and temperature]
Reasoning models reject custom `temperature` values. Whenever a tier (or session override) sends a non-empty `reasoning_effort`, Hakata automatically omits `temperature` from the API payload and lets the provider use its default.
:::

### Advanced parameters

Expand **Advanced** at the bottom of **Settings → Models** for fine-grained request controls:

- **Exact temperature (`0.0` to `2.0`, default `0.2`):** Sets the exact sampling temperature sent to non-reasoning models. Click **Reset** to return to `0.2` (**Balanced**). Values above `1.0` display a warning because high randomness can reduce translation accuracy.
- **Limit output length / Max tokens:** Disabled by default so providers decide the response limit. Turn on **Limit output length** to send an explicit `max_tokens` parameter (defaults to **`4096`** when first enabled; adjustable from `1` to `1,000,000`). Only enable this if a provider or gateway requires `max_tokens` or truncates long translations early.

## Translation fidelity (Wording style)

Under **Settings → Translation → Translation fidelity**, you can choose from four preset temperature profiles under **Wording style**:

| Preset | Temperature | Behavior |
| --- | --- | --- |
| **Exact** | `0.0` | Most literal and consistent wording. |
| **Balanced** *(default)* | `0.2` | Accurate translations with natural phrasing; recommended for most texts. |
| **Natural** | `0.6` | Freer, more idiomatic phrasing. |
| **Creative** | `1.0` | Expressive and varied phrasing. |

Changing **Wording style** updates the exact same underlying temperature setting as **Exact temperature** in **Settings → Models → Advanced**, and is likewise ignored on any tier where a **Reasoning effort** is configured.
