---
title: Models & Quality Tiers
sidebar_position: 3
description: The Basic, Standard and Best tiers, switching models, reasoning effort, temperature and max tokens.
---

# Models & quality tiers

There are three quality tiers. Each can have its own provider, model and reasoning effort, so you can switch between fast and cheap or careful without opening settings.

| Tier | What it is for |
| --- | --- |
| **Basic** | Quick translations. Also used for language detection and transliteration |
| **Standard** | Everyday translations. Selected by default |
| **Best** | Difficult texts. The model is told to put accuracy over speed and check every clause |

Alternatives, Word Insights and back-translation use the same route as the translation, unless Word Insights has its own model in **Settings → Translation**. If the **Basic** model fails during detection or transliteration (a stopped local server, say), the current translation model is used.

## Model button

The **Model** button at the top right of the main window switches the model until you change it back or restart Hakata.

![Model quick-switcher](/img/docs/en/models.webp)

It lists the default model and additional models of every provider (as `<Provider> · <Model>` if there are several) and the models assigned to tiers. The chosen model is used for everything in the main window, including detection and transliteration. The exception is Word Insights with its own model set in **Settings → Translation**. Clicking **Basic**, **Standard** or **Best** returns to your settings.

If a model is missing, add it in **Settings → Providers → Additional models**.

## Settings → Models

For each tier:

- **Provider:** a specific one, or **Default** (the first provider in the list).
- **Model:** pick one or type an ID. Empty means the provider's default model.
- **Effort:** `reasoning_effort` for this tier, if the model supports it.

**Default reasoning effort** (**All tiers**) applies to tiers without their own. If both are empty, the parameter isn't sent. **Reload** at the top right refreshes the model lists.

:::info[Effort and temperature]
Reasoning models reject a custom `temperature`, so Hakata doesn't send it whenever a reasoning effort is set.
:::

### Advanced

- **Exact temperature:** from `0.0` to `2.0`, `0.2` by default. **Reset** returns it. Above `1.0` you get a warning, because translation gets less accurate.
- **Limit output length:** off by default. When on, `max_tokens` is sent: `4096` at first, anything from `1` to `1,000,000`. Turn it on only if your provider requires it or cuts off long translations.

## Wording style

**Settings → Translation → Translation fidelity** offers four ready temperature values. It is the same setting as **Exact temperature** and is also ignored when a reasoning effort is set.

| Style | Temperature | Result |
| --- | --- | --- |
| **Exact** | `0.0` | The most literal and consistent |
| **Balanced** (default) | `0.2` | Accurate and natural. Fits most texts |
| **Natural** | `0.6` | Freer, more idiomatic |
| **Creative** | `1.0` | The most varied |
