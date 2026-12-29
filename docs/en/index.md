---
seo_title: LinkMirror - Android ADB Remote Assistant, SSH Terminal & AI MCP Tool
description: LinkMirror is an Android ADB remote assistant, SSH terminal manager, and AI assistant tool with built-in MCP server, screen mirroring, file bridge, and relay P2P.
hide:
  - navigation
  - toc
---

<div class="lm-landing">
<section class="lm-hero" aria-label="Product Overview">
<div class="lm-hero-copy">
<a class="lm-version-pill" href="changelog/" data-lm-changelog="1">
<span class="lm-pulse-dot" aria-hidden="true"></span>
<span>v2.7.6 · Android 9+ (arm64-v8a) · 2026-12-28</span>
</a>
<h1 class="lm-hero-title">All-in-One Android <span class="lm-gradient-text">ADB Mirroring</span>, SSH Terminal &amp; <span class="lm-gradient-text">AI MCP</span> Hub</h1>
<p class="lm-hero-subtitle">Low-latency multi-touch control without root, built-in VPN-free Tailscale mesh, WebRTC cross-network relay, and an embedded MCP server—unifying phones, Linux hosts, routers, and Fastboot hardware in one mobile cockpit.</p>
<div class="lm-cta-row">
<a class="lm-btn lm-btn-primary" href="../downloads/lm-2.7.6-arm64-v8a.apk?rev=e6e5a16">
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 20h14"/></svg>
<span>Download lm-2.7.6-arm64-v8a.apk</span>
</a>
<a class="lm-btn lm-btn-secondary" href="../relay-server/">
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="6" rx="2"/><rect x="3" y="14" width="18" height="6" rx="2"/><circle cx="7" cy="7" r="1"/><circle cx="7" cy="17" r="1"/></svg>
<span>Deploy Relay Server</span>
</a>
<a class="lm-btn lm-btn-ghost" href="../getting-started/">Read Docs →</a>
</div>
<div class="lm-sub-downloads">
<a href="../downloads/lm-view-hook-1.2.1.apk?rev=a3183a4">ViewHook Module v1.2.1</a>
<a href="../downloads/linkmirror-relay-linux-amd64">Relay v2.3.0 · amd64</a>
<a href="../downloads/linkmirror-relay-linux-arm64">Relay v2.3.0 · arm64</a>
<a href="../downloads/Trime-Gboard-Pro-v2.2.0-OP13T-User.zip?rev=45c3f83">Trime Gboard Pro v2.2.0</a>
<a href="changelog/" data-lm-changelog="1">Changelog</a>
</div>
<div class="lm-metrics-strip">
<div class="lm-metric">
<span class="lm-metric-val">120 fps</span>
<span class="lm-metric-label">USB / LAN mirroring</span>
</div>
<div class="lm-metric">
<span class="lm-metric-val">0 VPN slots</span>
<span class="lm-metric-label">Tailscale mesh</span>
</div>
<div class="lm-metric">
<span class="lm-metric-val">18 tools</span>
<span class="lm-metric-label">Embedded MCP server</span>
</div>
<div class="lm-metric">
<span class="lm-metric-val">Zero-disk</span>
<span class="lm-metric-label">Dual-pane file bridge</span>
</div>
</div>
</div>
<div class="lm-hero-visual">
<div class="lm-phone-stage">
<div class="lm-float-badge lm-float-badge--top" aria-hidden="true">
<span class="lm-pulse-dot"></span>
<span>Tailscale · Relay</span>
</div>
<div class="lm-phone" role="img" aria-label="LinkMirror main dashboard showing telemetry, Tailscale mesh and relay devices">
<div class="lm-phone-screen">
<div class="lm-phone-statusbar" aria-hidden="true">
<span>09:41</span>
<span class="lm-phone-camera"></span>
<span class="lm-phone-icons">
<svg viewBox="0 0 16 16" fill="currentColor"><rect x="1" y="10" width="2.4" height="4" rx="0.6"/><rect x="4.8" y="7.5" width="2.4" height="6.5" rx="0.6"/><rect x="8.6" y="4.8" width="2.4" height="9.2" rx="0.6"/><rect x="12.4" y="2" width="2.4" height="12" rx="0.6"/></svg>
<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M1.8 6a9.5 9.5 0 0 1 12.4 0"/><path d="M4.2 8.7a6 6 0 0 1 7.6 0"/><path d="M6.6 11.4a2.4 2.4 0 0 1 2.8 0"/><circle cx="8" cy="13.2" r="0.9" fill="currentColor" stroke="none"/></svg>
<svg viewBox="0 0 18 14" fill="none"><rect x="1" y="2.5" width="13.5" height="9" rx="2.2" stroke="currentColor" stroke-width="1.3"/><rect x="2.8" y="4.3" width="9.8" height="5.4" rx="1" fill="#34d399"/><path d="M16 5.2v3.6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
</span>
</div>
<div class="lm-phone-viewport">
<img class="lm-phone-img" src="../assets/showcase/hero-home.webp" alt="LinkMirror home dashboard (dark mode, sanitized demo data)" width="497" height="1004" loading="eager">
</div>
<div class="lm-phone-gesture" aria-hidden="true"></div>
</div>
</div>
<div class="lm-float-badge lm-float-badge--bottom" aria-hidden="true">
<span class="lm-badge-icon">
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v4"/><path d="M12 18v4"/><path d="m4.9 4.9 2.8 2.8"/><path d="m16.3 16.3 2.8 2.8"/><circle cx="12" cy="12" r="4"/></svg>
</span>
<span>MCP :8765 Live</span>
</div>
</div>
</div>
</section>

<section class="lm-showcase" data-lm-showcase aria-label="Interactive UI Preview">
<div class="lm-showcase-head">
<span class="lm-section-kicker">Interactive Preview</span>
<h2>Five Core Tabs at a Glance</h2>
<p>Explore LinkMirror's dark Microcrystal interface with sanitized demo addresses.</p>
</div>
<div class="lm-showcase-grid">
<div class="lm-tab-list" role="tablist" aria-label="Feature preview tabs">
<div class="lm-tab is-active">
<button type="button" class="lm-tab-trigger" role="tab" aria-selected="true" tabindex="0">
<span class="lm-tab-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="2" width="12" height="20" rx="3"/><path d="M10 18h4"/><path d="M9 9h6"/><path d="M9 12h4"/></svg></span>
<span class="lm-tab-body">
<span class="lm-tab-title-row"><span class="lm-tab-title">Low-Latency Mirroring &amp; Touch</span><span class="lm-tab-num">01</span></span>
<span class="lm-tab-desc">Real-time screen mirroring, multi-touch input, and instant codec, resolution, bitrate, and FPS tuning.</span>
</span>
</button>
<div class="lm-tab-detail">
<div class="lm-tab-tags"><span class="lm-tab-tag">Gesture / Pattern / PIN Unlock</span><span class="lm-tab-tag">Floating Window</span><span class="lm-tab-tag">Web Console</span></div>
<a class="lm-tab-link" href="../features/mirror-touch/">Mirroring guide (ZH) →</a>
</div>
</div>
<div class="lm-tab">
<button type="button" class="lm-tab-trigger" role="tab" aria-selected="false" tabindex="-1">
<span class="lm-tab-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14 14 0 0 1 0 18"/><path d="M12 3a14 14 0 0 0 0 18"/></svg></span>
<span class="lm-tab-body">
<span class="lm-tab-title-row"><span class="lm-tab-title">VPN-Free Mesh &amp; Relay P2P</span><span class="lm-tab-num">02</span></span>
<span class="lm-tab-desc">Connect via Tailscale without using the system VPN slot, automatically switching between LAN, WebRTC P2P, and encrypted relay.</span>
</span>
</button>
<div class="lm-tab-detail">
<div class="lm-tab-tags"><span class="lm-tab-tag">100.x Mesh</span><span class="lm-tab-tag">10.248.0.0/16 Virtual Net</span><span class="lm-tab-tag">10808 / 10809 Proxy</span></div>
<a class="lm-tab-link" href="../connection/relay-p2p/">Relay &amp; P2P guide (ZH) →</a>
</div>
</div>
<div class="lm-tab">
<button type="button" class="lm-tab-trigger" role="tab" aria-selected="false" tabindex="-1">
<span class="lm-tab-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg></span>
<span class="lm-tab-body">
<span class="lm-tab-title-row"><span class="lm-tab-title">SSH Terminal &amp; File Bridge</span><span class="lm-tab-num">03</span></span>
<span class="lm-tab-desc">Full-screen PTY terminal for ADB, SSH, and Fastboot with 140+ command macros and zero-disk dual-pane transfers.</span>
</span>
</button>
<div class="lm-tab-detail">
<div class="lm-tab-tags"><span class="lm-tab-tag">140+ Macros</span><span class="lm-tab-tag">Clickable URLs &amp; Paths</span><span class="lm-tab-tag">Zero-Disk Pipe</span></div>
<a class="lm-tab-link" href="../features/terminal-macros/">Terminal guide (ZH) →</a>
</div>
</div>
<div class="lm-tab">
<button type="button" class="lm-tab-trigger" role="tab" aria-selected="false" tabindex="-1">
<span class="lm-tab-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="8" width="16" height="12" rx="3"/><path d="M9 13h.01"/><path d="M15 13h.01"/><path d="M12 4v4"/><circle cx="12" cy="3" r="1"/></svg></span>
<span class="lm-tab-body">
<span class="lm-tab-title-row"><span class="lm-tab-title">Embedded MCP Server (AI)</span><span class="lm-tab-num">04</span></span>
<span class="lm-tab-desc">Expose device intent APIs directly to Cursor, Claude Code, and other MCP-compatible AI agents.</span>
</span>
</button>
<div class="lm-tab-detail">
<div class="lm-tab-tags"><span class="lm-tab-tag">18 Intent Tools</span><span class="lm-tab-tag">Bearer Auth &amp; Scope Locks</span><span class="lm-tab-tag">Audit Log</span></div>
<a class="lm-tab-link" href="../mcp/">MCP guide (ZH) →</a>
</div>
</div>
<div class="lm-tab">
<button type="button" class="lm-tab-trigger" role="tab" aria-selected="false" tabindex="-1">
<span class="lm-tab-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg></span>
<span class="lm-tab-body">
<span class="lm-tab-title-row"><span class="lm-tab-title">Power-User Debugging Toolbox</span><span class="lm-tab-num">05</span></span>
<span class="lm-tab-desc">Persistent Logcat, eBPF TLS capture, global layout inspector, dual-side app manager, Fastboot, and encrypted backups.</span>
</span>
</button>
<div class="lm-tab-detail">
<div class="lm-tab-tags"><span class="lm-tab-tag">eBPF / Logcat</span><span class="lm-tab-tag">Layout Inspector</span><span class="lm-tab-tag">Two-Way Intercom</span></div>
<a class="lm-tab-link" href="../features/">All features (ZH) →</a>
</div>
</div>
</div>
<div class="lm-showcase-preview">
<div class="lm-phone lm-phone--showcase">
<div class="lm-phone-screen">
<div class="lm-phone-statusbar" aria-hidden="true">
<span>09:41</span>
<span class="lm-phone-camera"></span>
<span class="lm-phone-icons">
<svg viewBox="0 0 16 16" fill="currentColor"><rect x="1" y="10" width="2.4" height="4" rx="0.6"/><rect x="4.8" y="7.5" width="2.4" height="6.5" rx="0.6"/><rect x="8.6" y="4.8" width="2.4" height="9.2" rx="0.6"/><rect x="12.4" y="2" width="2.4" height="12" rx="0.6"/></svg>
<svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"><path d="M1.8 6a9.5 9.5 0 0 1 12.4 0"/><path d="M4.2 8.7a6 6 0 0 1 7.6 0"/><path d="M6.6 11.4a2.4 2.4 0 0 1 2.8 0"/><circle cx="8" cy="13.2" r="0.9" fill="currentColor" stroke="none"/></svg>
<svg viewBox="0 0 18 14" fill="none"><rect x="1" y="2.5" width="13.5" height="9" rx="2.2" stroke="currentColor" stroke-width="1.3"/><rect x="2.8" y="4.3" width="9.8" height="5.4" rx="1" fill="#34d399"/><path d="M16 5.2v3.6" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
</span>
</div>
<div class="lm-phone-viewport">
<img class="lm-phone-slide is-active" src="../assets/showcase/tab-mirror.webp" alt="Live cross-network relay screen mirroring inside dark Liquid Glass UI" data-caption="Live relay mirroring · low-latency stream, recording, intercom &amp; nav keys" width="497" height="1004" loading="eager">
<img class="lm-phone-slide" src="../assets/showcase/tab-network.webp" alt="Relay device list with sanitized demo codes" data-caption="Relay device hub · 10.248.0.0/16 mesh &amp; SOCKS5/HTTP proxy" width="497" height="1004" loading="lazy" aria-hidden="true">
<img class="lm-phone-slide" src="../assets/showcase/tab-terminal.webp" alt="PTY terminal and dual-pane file bridge" data-caption="PTY terminal &amp; file bridge · shortcut bar &amp; /sdcard/Download" width="497" height="1004" loading="lazy" aria-hidden="true">
<img class="lm-phone-slide" src="../assets/showcase/tab-mcp.webp" alt="Embedded MCP server panel with channels and masked token" data-caption="MCP server console · active channels &amp; masked token (:8765)" width="497" height="1004" loading="lazy" aria-hidden="true">
<img class="lm-phone-slide" src="../assets/showcase/tab-toolbox.webp" alt="Settings and toolbox screen with Liquid Glass slider and eBPF capture" data-caption="Settings &amp; toolbox · Liquid Glass, port 5555, layout inspector &amp; eBPF" width="497" height="1004" loading="lazy" aria-hidden="true">
</div>
<div class="lm-phone-gesture" aria-hidden="true"></div>
</div>
</div>
<div class="lm-preview-controls">
<button type="button" class="lm-preview-btn" data-lm-prev aria-label="Previous preview">
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
</button>
<div class="lm-preview-dots" role="tablist" aria-label="Preview indicators">
<button type="button" class="lm-preview-dot is-active" aria-selected="true" aria-label="Slide 1"></button>
<button type="button" class="lm-preview-dot" aria-selected="false" aria-label="Slide 2"></button>
<button type="button" class="lm-preview-dot" aria-selected="false" aria-label="Slide 3"></button>
<button type="button" class="lm-preview-dot" aria-selected="false" aria-label="Slide 4"></button>
<button type="button" class="lm-preview-dot" aria-selected="false" aria-label="Slide 5"></button>
</div>
<button type="button" class="lm-preview-btn" data-lm-next aria-label="Next preview">
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
</button>
</div>
<p class="lm-preview-caption">Live relay mirroring · low-latency stream, recording, intercom &amp; nav keys</p>
</div>
</div>
</section>
</div>

!!! info "English Translation in Progress"
    The English documentation is currently being translated. In the meantime, un-translated pages will automatically fall back to the Simplified Chinese (`简体中文`) version, or you can switch the language selector in the top header back to **简体中文** for the complete guide.

---

## Quick Links

- **Latest Android APK (`v2.7.6`, `arm64-v8a`, updated `2026-12-28`)**: <a href="../downloads/lm-2.7.6-arm64-v8a.apk?rev=e6e5a16">Download lm-2.7.6-arm64-v8a.apk</a> · <a href="../downloads/lm-view-hook-1.2.1.apk?rev=a3183a4">ViewHook LSPosed Module v1.2.1</a> · <a href="changelog/" data-lm-changelog="1">Changelog</a>
- **Companion Bundle · Trime Gboard Pro (`v2.2.0`, OnePlus 13T / `arm64-v8a`)**: <a href="../downloads/Trime-Gboard-Pro-v2.2.0-OP13T-User.zip?rev=45c3f83">User ZIP (43.7 MiB)</a> · <a href="../features/trime-gboard-pro/">User Guide (ZH)</a>
- **Highlights**: Universal multi-mode screen unlock (pre-recorded gestures with 4-tier speed & corner-preserving simplification, per-device pattern calibration & lockout guard, encrypted PIN/password unlock, ColorOS A14/A17 & relay batch replay fixes), plus clickable terminal URLs/paths (browser & file-bridge jump) and alt-screen copy/link fixes.
- **Contact & Feedback**: `weitaosall@gmail.com`
