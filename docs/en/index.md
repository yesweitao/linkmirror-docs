# LinkMirror Documentation

**LinkMirror** is an Android multi-device console (`arm64-v8a`, Android 9 / API 28+) that brings USB/LAN ADB devices, Tailscale mesh nodes, cross-network Relay targets, Linux SSH/SFTP hosts, Fastboot hardware, and an embedded MCP server for AI assistants into a single unified interface.

!!! info "English Translation in Progress"
    The English documentation is currently being translated. In the meantime, un-translated pages will automatically fall back to the Simplified Chinese (`简体中文`) version, or you can switch the language selector in the top header back to **简体中文** for the complete guide.

---

## Quick Links

- **Latest Android APK (`v2.6.4`, `arm64-v8a`, updated `2026-12-22`)**: <a href="../downloads/lm-2.6.4-arm64-v8a.apk?rev=63b649c" data-lm-download="lm-apk-v264">Download lm-2.6.4-arm64-v8a.apk<span class="lm-download-count" data-lm-stat="lm-apk-v264">–</span></a> · <a href="changelog/" data-lm-changelog="1">Changelog</a>
- **Highlights**: Encrypted backups now include ADB connection credentials (RSA key & X.509 cert) with hot reload and cross-device Keystore secret portability (no root required), plus per-device remembered stream settings; unifies stream configuration with link-aware defaults, improves Relay streaming quality/pacing, removes legacy Tailscale list from Web Console, and strengthens MCP `device-debug-sop` v1.1.
- **Contact & Feedback**: `weitaosall@gmail.com`
