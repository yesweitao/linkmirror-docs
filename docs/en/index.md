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

- **Latest Android APK (`v2.6.12`, `arm64-v8a`, updated `2026-12-26`)**: <a href="../downloads/lm-2.6.12-arm64-v8a.apk?rev=aa800e0" data-lm-download="lm-apk-v272">Download lm-2.6.12-arm64-v8a.apk<span class="lm-download-count" data-lm-stat="lm-apk-v272">–</span></a> · <a href="../downloads/lm-view-hook-1.2.1.apk?rev=a3183a4">ViewHook LSPosed Module v1.2.1</a> · <a href="changelog/" data-lm-changelog="1">Changelog</a>
- **Highlights**: Added an independent **eBPF SSL/TLS plaintext capture workspace** (on-demand eCapture v2.12.2 + 12KB pure-eBPF keylog micro-engine, live TLS 1.3/1.2 + H1/H2, Wireshark DSB `.pcapng`, streaming media capture/preview/Gallery save, gRPC/Protobuf/WebSocket/SSE/deflate decoding, HAR 1.2 export, request diff/replay, QUIC detection with per-UID UDP 443 H2 fallback, masked credential diagnostics, and LAN/virtual-net **per-UID external proxy forwarding** with MCP automation); strengthened **MCP agent governance** (external safety contract, `POST /mcp/run-end`, `off/shizuku/sui/root/adb` privileged channel abstraction, `linkmirror://share/*` sanitized share codes & restore points, lightweight agent task floating island, natural-language `SKILL.md` lifecycle loop); and landed full **Android `ws://` / `wss://` RFC 6455 WebSocket transport** aligned with the optional **Cloudflare Workers zero-knowledge `LMRL` blind relay**.
- **Contact & Feedback**: `weitaosall@gmail.com`
