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
<span>v2.7.21 · Android 9+ (arm64-v8a) · 2027-01-02</span>
</a>
<h1 class="lm-hero-title">All-in-One Android <span class="lm-gradient-text">ADB Mirroring</span>, SSH Terminal &amp; <span class="lm-gradient-text">AI MCP</span> Hub</h1>
<p class="lm-hero-subtitle">Low-latency multi-touch control without root, self-hosted Relay with WebRTC P2P traversal, system Tailscale recognition, and an embedded MCP server—unifying phones, Linux hosts, routers, and Fastboot hardware in one mobile cockpit.</p>
<div class="lm-cta-row">
<a class="lm-btn lm-btn-primary" href="../downloads/lm-2.7.21-arm64-v8a.apk?rev=0fd7a2f">
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 20h14"/></svg>
<span>Download lm-2.7.21-arm64-v8a.apk</span>
</a>
<a class="lm-btn lm-btn-secondary" href="../relay-server/">
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="6" rx="2"/><rect x="3" y="14" width="18" height="6" rx="2"/><circle cx="7" cy="7" r="1"/><circle cx="7" cy="17" r="1"/></svg>
<span>Deploy Relay Server</span>
</a>
<a class="lm-btn lm-btn-ghost" href="../getting-started/">Read Docs →</a>
</div>
<div class="lm-sub-downloads">
<a href="../downloads/lm-view-hook-1.2.2.apk?rev=c7ba18a">ViewHook Module v1.2.2</a>
<a href="../downloads/linkmirror-relay-linux-amd64">Relay v2.3.0 · amd64</a>
<a href="../downloads/linkmirror-relay-linux-arm64">Relay v2.3.0 · arm64</a>
<a href="../downloads/Trime-Gboard-Pro-v2.5.0-OP13T-User.zip?rev=c5d8308">Trime Gboard Pro v2.5.0</a>
<a href="https://t.me/+4YnBeslh_7NiYTY1" target="_blank" rel="noopener noreferrer">Telegram Group</a>
<a href="changelog/" data-lm-changelog="1">Changelog</a>
</div>
<div class="lm-metrics-strip">
<div class="lm-metric">
<span class="lm-metric-val">120 fps</span>
<span class="lm-metric-label">USB / LAN mirroring</span>
</div>
<div class="lm-metric">
<span class="lm-metric-val">10.248/16</span>
<span class="lm-metric-label">Relay virtual net</span>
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
<span>WebRTC P2P · Relay</span>
</div>
<div class="lm-phone" role="img" aria-label="LinkMirror main dashboard showing telemetry and relay devices">
<div class="lm-phone-screen">
<div class="lm-phone-viewport">
<img class="lm-phone-img" src="../assets/showcase/hero-home.webp?rev=2721" alt="LinkMirror home dashboard (Calm Microcrystal 4.0 dark mode screenshot)" width="608" height="1320" loading="eager">
</div>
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
<p>Explore LinkMirror's full dark Liquid Glass screenshots across all five core tabs.</p>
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
<span class="lm-tab-title-row"><span class="lm-tab-title">Multi-Link Traversal &amp; Relay P2P</span><span class="lm-tab-num">02</span></span>
<span class="lm-tab-desc">Connects via LAN direct or WebRTC P2P with automatic fallback to self-hosted encrypted Relay virtual net; recognizes system Tailscale 100.64/10 routes.</span>
</span>
</button>
<div class="lm-tab-detail">
<div class="lm-tab-tags"><span class="lm-tab-tag">WebRTC P2P</span><span class="lm-tab-tag">10.248.0.0/16 Virtual Net</span><span class="lm-tab-tag">10809 SOCKS Proxy</span></div>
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
<div class="lm-phone-viewport">
<img class="lm-phone-slide is-active" src="../assets/showcase/tab-mirror.webp?rev=2721" alt="Live cross-network relay screen mirroring of GMS on ARM64" data-caption="Live relay mirroring · GMS on ARM64 stream, recording, intercom &amp; nav keys" width="608" height="1320" loading="eager">
<img class="lm-phone-slide" src="../assets/showcase/tab-network.webp?rev=2721" alt="Relay hub four-tab device list and exit gateway" data-caption="Relay hub (Devices / Network / Agent / Settings) · 10.248.0.0/16 mesh &amp; 10809 proxy" width="608" height="1320" loading="lazy" aria-hidden="true">
<img class="lm-phone-slide" src="../assets/showcase/tab-terminal.webp?rev=2721" alt="Terminal console and dual-pane file bridge" data-caption="Terminal &amp; dual-pane file bridge · remote /sdcard alongside local storage" width="608" height="1320" loading="lazy" aria-hidden="true">
<img class="lm-phone-slide" src="../assets/showcase/tab-mcp.webp?rev=2721" alt="Embedded MCP server panel with channels and auth" data-caption="MCP server console · 18-tool gateway, Bearer auth, audit &amp; skills (:8765)" width="608" height="1320" loading="lazy" aria-hidden="true">
<img class="lm-phone-slide" src="../assets/showcase/tab-toolbox.webp?rev=2721" alt="Settings and toolbox screen v2.7.21 Calm Microcrystal 4.0" data-caption="Settings &amp; toolbox (v2.7.21) · Liquid Glass, floating window, layout inspector &amp; eBPF" width="608" height="1320" loading="lazy" aria-hidden="true">
</div>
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
<p class="lm-preview-caption">Live relay mirroring · GMS on ARM64 stream, recording, intercom &amp; nav keys</p>
</div>
</div>
</section>
</div>

!!! info "English Translation in Progress"
    The English documentation is currently being translated. In the meantime, un-translated pages will automatically fall back to the Simplified Chinese (`简体中文`) version, or you can switch the language selector in the top header back to **简体中文** for the complete guide.

---

## Quick Links

- **Latest Android APK (`v2.7.21`, `arm64-v8a`, updated `2027-01-02`)**: <a href="../downloads/lm-2.7.21-arm64-v8a.apk?rev=0fd7a2f">Download lm-2.7.21-arm64-v8a.apk</a> · <a href="../downloads/lm-view-hook-1.2.2.apk?rev=c7ba18a">ViewHook LSPosed Module v1.2.2</a> · <a href="changelog/" data-lm-changelog="1">Changelog</a>
- **Companion Bundle · Trime Gboard Pro (`v2.5.0`, OnePlus 13T / `arm64-v8a`)**: <a href="../downloads/Trime-Gboard-Pro-v2.5.0-OP13T-User.zip?rev=c5d8308">User ZIP (43.7 MiB)</a> · <a href="../features/trime-gboard-pro/">User Guide (ZH)</a>
- **Highlights**: Fixed Shizuku/Sui cold-rebind hang on self-upgrade (`>120s` → `~5s`), zeroed `suspend` `CancellationException` swallows, guarded floating frame thickness `<1dp`, refactored eBPF workbench into Traffic/Diagnose/Tools tabs, added Layout Automation Analyzer & MCP preset tab, split Relay Hub into 4 tabs, and upgraded build/CI stack (Gradle `8.14.9`, R8 `9.1.57`, `:core:common`/`:core:protocol`/`:core:transport` modules).
- **Community**: <a href="https://t.me/+4YnBeslh_7NiYTY1" target="_blank" rel="noopener noreferrer">Join Telegram Group</a> · `weitaosall@gmail.com`
