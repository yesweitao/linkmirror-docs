# LinkMirror Documentation

**LinkMirror** is an Android multi-device console (`arm64-v8a`, Android 9 / API 28+) that brings USB/LAN ADB devices, Tailscale mesh nodes, cross-network Relay targets, Linux SSH/SFTP hosts, Fastboot hardware, and an embedded MCP server for AI assistants into a single unified interface.

!!! info "English Translation in Progress"
    The English documentation is currently being translated. In the meantime, un-translated pages will automatically fall back to the Simplified Chinese (`简体中文`) version, or you can switch the language selector in the top header back to **简体中文** for the complete guide.

---

## Quick Links

- **Latest Android APK (`v2.6.4`, `arm64-v8a`, updated `2026-12-22`)**: <a href="../downloads/lm-2.6.4-arm64-v8a.apk?rev=bedcc77" data-lm-download="lm-apk-v264">Download lm-2.6.4-arm64-v8a.apk<span class="lm-download-count" data-lm-stat="lm-apk-v264">–</span></a>
- **Highlights**: Fixes APK overwrite-install timeout over Relay/P2P links, drops embedded `tsnet` (-5 MB APK) in favor of Relay virtual mesh (`10.248.0.0/16`) + WebRTC P2P, and adds MCP OAuth 2.1 (PKCE S256), headless virtual-display Agent loop, and self-healing UI Skill templates.
- **Contact & Feedback**: `weitaosall@gmail.com`
