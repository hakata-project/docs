---
title: Encryption & Privacy
sidebar_position: 2
description: How Hakata encrypts settings, API keys, history, model catalogs, and cached audio at rest with AES-256-GCM, protects profiles with passwords, guards credential transport, and handles logs.
---

# Encryption & Privacy

Hakata is built on a direct, bring-your-own-provider architecture: your text and credentials go only to the endpoints you configure, and local data is encrypted at rest inside each [profile folder](/docs/speech-and-history/profiles).

## Encryption at rest

Every profile generates its own random 32-byte data encryption key (`history.key`) and encrypts sensitive files with **AES-256-GCM** (using a fresh 12-byte random nonce, a 16-byte authentication tag, and file-type Authenticated Additional Data):

- **`settings.json`**: Encrypted as a whole file on disk, including your provider base URLs, API keys, custom headers, presets, and glossary rules. Individual API keys inside `settings.json` are also sealed with platform key protection.
- **`history.db`**: Loaded into an in-memory SQLite database while Hakata runs. On every change, Hakata snapshots the database, encrypts it with AES-256-GCM, verifies decryption in memory, and atomically replaces `history.db`—leaving no plaintext SQLite `-wal` or `-shm` sidecar files on disk.
- **`models-cache.json`**: Cached provider `/models` listings (`catalog`) are encrypted with a key derived from `history.key`, and provider key identifiers are stored as keyed HMAC-SHA256 hashes.
- **Cached speech clips (`sound-cache/`)**: Generated read-aloud audio clips are encrypted with AES-256-GCM using a derived key, and clip filenames use a keyed HMAC of the content hash so filenames do not leak what was spoken.

## Platform key protection

How `history.key` and stored API keys are protected depends on your operating system (unless you wrap the profile in a password):

| Platform | Protection mechanism | Behavior if unavailable / moving machines |
| --- | --- | --- |
| **Windows** | **DPAPI (`CurrentUser`)** | Bound to your Windows user account on that machine. Another local user or another PC cannot unwrap it. |
| **macOS** | **macOS Keychain** (`AES-256-GCM` master key) | Seals keys under a user-scoped master key in your Login Keychain. **Settings → Security** displays live Keychain status. If Keychain is locked or denies access, existing sealed keys remain untouched and newly written keys fall back to owner-only (`0600`) file permissions. |
| **Linux** | **Owner-only (`0600`) file permissions** | `history.key` and profile data directories (`0700`) are created readable and writable only by your user account. |

## Profile passwords & cross-machine portability

Because Windows DPAPI and macOS Keychain keys are tied to a single machine, copying an unprotected profile folder to another computer will not decrypt it there. To move a profile across machines—or protect it from anyone else with access to your OS account—set a **Profile password** in **Settings → Profiles**:

- **Key wrapping**: Hakata derives a 256-bit key-encryption key from your password using **PBKDF2-SHA256 (600,000 iterations)** with a 16-byte random salt and wraps `history.key` with **AES-256-GCM** (`pwd:v2:`). Because the password wraps the existing data key, setting or changing a password rewrites only `history.key` without re-encrypting `history.db` or `settings.json`.
- **Portability**: Copy a password-protected profile folder to Windows, macOS, or Linux and unlock it with the same password.
- **Brute-force lockout**: Each profile allows **10 failed unlock attempts** per app run. After 10 wrong passwords, unlocking that profile is blocked until you restart Hakata (other profiles are unaffected).
- **No recovery**: Forgotten passwords cannot be recovered. If you lose a profile's password, use **Reset profile…** in **Settings → Profiles** to erase its encrypted data and start fresh.

:::tip[Cloning profiles]
Using **Clone…** in **Settings → Profiles** copies settings and API keys into a new profile with a fresh encryption key, and never copies translation history or passwords.
:::

## Transport & URL protection

Hakata enforces strict rules on outbound HTTP requests so API keys and tokens cannot be leaked by misconfigured URLs or redirects:

- **Credential guard (`CredentialGuardedHandler`)**: Credentialed requests (carrying `Authorization`, `X-Api-Key`, `Api-Key`, `Cookie`, or `X-Auth-Token`) are isolated from keyless requests and **hard-blocked** from using plain `http://` or targeting loopback, private, link-local, CGNAT, or reserved LAN addresses. Direct credentialed connections require `https://` and must resolve exclusively to public IP addresses; proxied credentialed connections require `https://` and a non-local destination host.
- **Keyless local servers**: Providers with an empty API key use a separate keyless connection pool, allowing `http://localhost:...` and LAN servers such as Ollama or LM Studio to work normally without sending credentials.
- **No automatic redirects**: HTTP redirects (`301`/`302`/etc.) are not followed automatically on provider API calls, preventing a redirect from silently re-POSTing your prompt or headers to another host.
- **URL sanitization**: Query strings (`?…`), fragments (`#…`), and embedded `user:pass@` credentials are stripped from provider base URLs and speech URL overrides before sending requests or writing status messages.
- **Proxy rules**: Optional **HTTP proxy** (`http`, `https`, `socks4`, `socks4a`, or `socks5`) in **Settings → Providers** rejects plain `http://` proxy URLs containing embedded `user:pass@` credentials and automatically bypasses loopback hosts (`localhost`, `127.0.0.1`, `[::1]`, `*.localhost`).

## Zero telemetry & network footprint

Hakata includes **no analytics, telemetry, or crash-reporting services**. Network traffic goes only to:

1. **Your configured providers** (translation, model listing, speech-to-text, and text-to-sound endpoints).
2. **GitHub / Velopack release checks** (if enabled in **Settings → About**) to check for new versions at launch and display release notes after an update.

You can turn off automatic launch checks and release notes in **Settings → About** at any time.

## Diagnostic logs & privacy

Log settings live in **Settings → About → Diagnostics**. Logs are stored in `<profile>/logs/` (click **Open logs** to view them), written with `0600` permissions on Linux/macOS, and rotated once at **5 MB** (keeping one `.old` file).

- **`hakata.log`**: Written at **Errors only**, **Errors and warnings**, **Normal** *(default)*, and **Maximum, with requests to models**. Never records your translated texts, and automatically scrubs API keys, URL credentials/query strings, SecretGuard matches, and exception messages that quote model output. Safe to attach to bug reports.
- **`requests.log`**: Written **only** when **Log level** is set to **Maximum, with requests to models**. Stores raw model requests and responses (excluding binary audio) **unencrypted on disk**, even in a password-protected profile. It stays on disk after you lower the log level until you delete it manually.

:::warning[Threat-model boundary]
Encryption at rest and `0600`/`0700` file permissions protect your data when the app is locked or files are copied, but they cannot defend against malicious software already running under your own unlocked OS user session. Use full-disk encryption (BitLocker, FileVault, or LUKS) to protect your live desktop environment.
:::
