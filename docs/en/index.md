---
seo_title: LinkMirror - Android ADB Remote Assistant, SSH Terminal & AI MCP Tool
description: LinkMirror is an Android ADB remote assistant, SSH terminal manager, and AI assistant tool with built-in MCP server, screen mirroring, file bridge, and relay P2P.
---

# LinkMirror: Android ADB Remote Assistant, SSH Terminal & AI MCP Tool

**LinkMirror** is an **Android ADB remote assistant, SSH terminal manager, and AI assistant tool** (`arm64-v8a`, Android 9 / API 28+) that brings USB/LAN ADB devices, Tailscale mesh nodes, cross-network Relay & WebRTC P2P targets, Linux SSH/SFTP hosts, Fastboot hardware, and an embedded **MCP server** for AI agents into a single unified interface.

!!! info "English Translation in Progress"
    The English documentation is currently being translated. In the meantime, un-translated pages will automatically fall back to the Simplified Chinese (`简体中文`) version, or you can switch the language selector in the top header back to **简体中文** for the complete guide.

---

## Quick Links

- **Latest Android APK (`v2.6.11`, `arm64-v8a`, updated `2026-12-25`)**: <a href="../downloads/lm-2.6.11-arm64-v8a.apk?rev=74daf77" data-lm-download="lm-apk-v271">Download lm-2.6.11-arm64-v8a.apk<span class="lm-download-count" data-lm-stat="lm-apk-v271">–</span></a> · <a href="../downloads/lm-view-hook-1.2.0.apk?rev=b0b56d9">ViewHook LSPosed Module v1.2.0</a> · <a href="changelog/" data-lm-changelog="1">Changelog</a>
- **Highlights**: Hardened `:mcp` daemon keep-alive (`BIND_IMPORTANT` cross-process binding, persisted `bridgeToken`, FGS state tracking & `onTimeout`) and eliminated idle background battery drain (zero standby `WakeLock`/`WifiLock` for companion mode & idle ProxyMux, adaptive LAN beacon & event-driven ingress backoff); migrated default docs, update, and OCR model URLs to `https://020892.xyz`.
- **Contact & Feedback**: `weitaosall@gmail.com`
