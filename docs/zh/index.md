---
seo_title: LinkMirror - Android ADB 远程助手、SSH 终端管理器与 AI 辅助工具
description: LinkMirror 是 Android ADB 远程助手、SSH 终端管理器与 AI 辅助工具（内置 MCP 服务器），支持低延迟投屏触控、跨公网中继/P2P 与双栏文件桥。
hide:
  - navigation
  - toc
---

<div class="lm-landing">
<section class="lm-hero" aria-label="产品概览">
<div class="lm-hero-copy">
<a class="lm-version-pill" href="changelog/" data-lm-changelog="1">
<span class="lm-pulse-dot" aria-hidden="true"></span>
<span>v2.7.21 · Android 9+ (arm64-v8a) · 2027-01-02</span>
</a>
<h1 class="lm-hero-title">手机端全能 <span class="lm-gradient-text">ADB 投屏</span>、SSH 终端与 <span class="lm-gradient-text">AI 自动化</span>控制中心</h1>
<p class="lm-hero-subtitle">无需 Root 即可低延迟多指触控，支持自建 Relay 中继与 WebRTC P2P 跨公网直连、兼容系统 Tailscale 专网，并内置原生 MCP 服务器。将多台手机、Linux 主机、路由器与 Fastboot 硬件统一收口进同一个掌上控制台。</p>
<div class="lm-cta-row">
<a class="lm-btn lm-btn-primary" href="downloads/lm-2.7.21-arm64-v8a.apk?rev=0fd7a2f">
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 3v12"/><path d="m7 10 5 5 5-5"/><path d="M5 20h14"/></svg>
<span>下载 lm-2.7.21-arm64-v8a.apk</span>
</a>
<a class="lm-btn lm-btn-secondary" href="relay-server/">
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="6" rx="2"/><rect x="3" y="14" width="18" height="6" rx="2"/><circle cx="7" cy="7" r="1"/><circle cx="7" cy="17" r="1"/></svg>
<span>部署中继服务端</span>
</a>
<a class="lm-btn lm-btn-ghost" href="getting-started/">查看文档 →</a>
</div>
<div class="lm-sub-downloads">
<a href="downloads/lm-view-hook-1.2.2.apk?rev=c7ba18a">ViewHook 模块 v1.2.2</a>
<a href="downloads/linkmirror-relay-linux-amd64">中继 v2.3.0 · amd64</a>
<a href="downloads/linkmirror-relay-linux-arm64">中继 v2.3.0 · arm64</a>
<a href="downloads/Trime-Gboard-Pro-v2.5.0-OP13T-User.zip?rev=c5d8308">Trime Gboard Pro v2.5.0</a>
<a href="https://t.me/+4YnBeslh_7NiYTY1" target="_blank" rel="noopener noreferrer">Telegram 群组</a>
<a href="changelog/" data-lm-changelog="1">版本更新记录</a>
</div>
<div class="lm-metrics-strip">
<div class="lm-metric">
<span class="lm-metric-val">120 fps</span>
<span class="lm-metric-label">USB / 局域网低延迟</span>
</div>
<div class="lm-metric">
<span class="lm-metric-val">10.248/16</span>
<span class="lm-metric-label">自建中继虚拟网</span>
</div>
<div class="lm-metric">
<span class="lm-metric-val">18 工具</span>
<span class="lm-metric-label">内置 MCP AI 网关</span>
</div>
<div class="lm-metric">
<span class="lm-metric-val">零落盘</span>
<span class="lm-metric-label">跨端双栏文件桥</span>
</div>
</div>
</div>
<div class="lm-hero-visual">
<div class="lm-phone-stage">
<div class="lm-float-badge lm-float-badge--top" aria-hidden="true">
<span class="lm-pulse-dot"></span>
<span>WebRTC P2P · Relay</span>
</div>
<div class="lm-phone" role="img" aria-label="LinkMirror 主界面：实时仪表、Relay 连接与设备列表">
<div class="lm-phone-screen">
<div class="lm-phone-viewport">
<img class="lm-phone-img" src="assets/showcase/hero-home.webp?rev=2721" alt="LinkMirror 连接管理主界面（静谧微晶 4.0 深色实机截图）" width="608" height="1320" loading="eager">
</div>
</div>
</div>
<div class="lm-float-badge lm-float-badge--bottom" aria-hidden="true">
<span class="lm-badge-icon">
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.1" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v4"/><path d="M12 18v4"/><path d="m4.9 4.9 2.8 2.8"/><path d="m16.3 16.3 2.8 2.8"/><circle cx="12" cy="12" r="4"/></svg>
</span>
<span>MCP :8765 运行中</span>
</div>
</div>
</div>
</section>

<section class="lm-showcase" data-lm-showcase aria-label="五页导航与核心界面交互预览">
<div class="lm-showcase-head">
<span class="lm-section-kicker">Interactive Preview</span>
<h2>五页核心界面，一眼看懂全链路能力</h2>
<p>点击左侧功能标签，实时预览 LinkMirror 深色液态玻璃完整实机界面与核心操作流程。</p>
</div>
<div class="lm-showcase-grid">
<div class="lm-tab-list" role="tablist" aria-label="核心功能预览">
<div class="lm-tab is-active">
<button type="button" class="lm-tab-trigger" role="tab" aria-selected="true" tabindex="0">
<span class="lm-tab-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="6" y="2" width="12" height="20" rx="3"/><path d="M10 18h4"/><path d="M9 9h6"/><path d="M9 12h4"/></svg></span>
<span class="lm-tab-body">
<span class="lm-tab-title-row"><span class="lm-tab-title">低延迟投屏与远程操控</span><span class="lm-tab-num">01</span></span>
<span class="lm-tab-desc">实时画面镜像、多指手势触控与悬浮工具栏，支持画质/码率/帧率与编码器即时切换。</span>
</span>
</button>
<div class="lm-tab-detail">
<div class="lm-tab-tags"><span class="lm-tab-tag">手势 / 九宫格 / PIN 解锁</span><span class="lm-tab-tag">后台系统小窗</span><span class="lm-tab-tag">Web 控制台远控</span></div>
<a class="lm-tab-link" href="features/mirror-touch/">查看投屏与触控文档 →</a>
</div>
</div>
<div class="lm-tab">
<button type="button" class="lm-tab-trigger" role="tab" aria-selected="false" tabindex="-1">
<span class="lm-tab-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3a14 14 0 0 1 0 18"/><path d="M12 3a14 14 0 0 0 0 18"/></svg></span>
<span class="lm-tab-body">
<span class="lm-tab-title-row"><span class="lm-tab-title">多链路组网与公网穿透</span><span class="lm-tab-num">02</span></span>
<span class="lm-tab-desc">优先走局域网直连或 WebRTC P2P 打洞，受限时自动回落自建加密 Relay 虚拟网；同时兼容系统 Tailscale 客户端 100.64/10 网段。</span>
</span>
</button>
<div class="lm-tab-detail">
<div class="lm-tab-tags"><span class="lm-tab-tag">WebRTC P2P</span><span class="lm-tab-tag">10.248.0.0/16 虚拟网</span><span class="lm-tab-tag">10809 SOCKS 代理</span></div>
<a class="lm-tab-link" href="connection/relay-p2p/">查看中继与专网指南 →</a>
</div>
</div>
<div class="lm-tab">
<button type="button" class="lm-tab-trigger" role="tab" aria-selected="false" tabindex="-1">
<span class="lm-tab-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 17 10 11 4 5"/><line x1="12" y1="19" x2="20" y2="19"/></svg></span>
<span class="lm-tab-body">
<span class="lm-tab-title-row"><span class="lm-tab-title">SSH 终端与双栏文件桥</span><span class="lm-tab-num">03</span></span>
<span class="lm-tab-desc">全屏 PTY 终端统一支持 ADB / SSH / Fastboot，内置扩展键栏、命令宏与跨端双栏文件互传。</span>
</span>
</button>
<div class="lm-tab-detail">
<div class="lm-tab-tags"><span class="lm-tab-tag">140+ 内置命令宏</span><span class="lm-tab-tag">链接与路径跳转</span><span class="lm-tab-tag">零落盘跨端直传</span></div>
<a class="lm-tab-link" href="features/terminal-macros/">查看终端与文件桥文档 →</a>
</div>
</div>
<div class="lm-tab">
<button type="button" class="lm-tab-trigger" role="tab" aria-selected="false" tabindex="-1">
<span class="lm-tab-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="8" width="16" height="12" rx="3"/><path d="M9 13h.01"/><path d="M15 13h.01"/><path d="M12 4v4"/><circle cx="12" cy="3" r="1"/></svg></span>
<span class="lm-tab-body">
<span class="lm-tab-title-row"><span class="lm-tab-title">内置 MCP 服务器（AI 自动化）</span><span class="lm-tab-num">04</span></span>
<span class="lm-tab-desc">让 Cursor、Claude Code 等桌面端 AI 工具直接调用手机意图接口，自动执行点击、取证与排查。</span>
</span>
</button>
<div class="lm-tab-detail">
<div class="lm-tab-tags"><span class="lm-tab-tag">18 个意图工具</span><span class="lm-tab-tag">Bearer 鉴权 &amp; 作用域锁</span><span class="lm-tab-tag">实时审计日志</span></div>
<a class="lm-tab-link" href="mcp/">查看 MCP 接入文档 →</a>
</div>
</div>
<div class="lm-tab">
<button type="button" class="lm-tab-trigger" role="tab" aria-selected="false" tabindex="-1">
<span class="lm-tab-icon" aria-hidden="true"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg></span>
<span class="lm-tab-body">
<span class="lm-tab-title-row"><span class="lm-tab-title">极客调试与底层工具箱</span><span class="lm-tab-num">05</span></span>
<span class="lm-tab-desc">涵盖常驻 Logcat、eBPF TLS 抓包、全局布局分析、应用双端管理、Fastboot 刷机与加密备份。</span>
</span>
</button>
<div class="lm-tab-detail">
<div class="lm-tab-tags"><span class="lm-tab-tag">eBPF / Logcat</span><span class="lm-tab-tag">全局布局分析</span><span class="lm-tab-tag">双向语音对讲</span></div>
<a class="lm-tab-link" href="features/">浏览全部核心功能 →</a>
</div>
</div>
</div>
<div class="lm-showcase-preview">
<div class="lm-phone lm-phone--showcase">
<div class="lm-phone-screen">
<div class="lm-phone-viewport">
<img class="lm-phone-slide is-active" src="assets/showcase/tab-mirror.webp?rev=2721" alt="实时中继投屏画面：静谧微晶 4.0 控制栏与 GMS on ARM64 实机画面" data-caption="实时跨公网中继投屏 · 低延迟镜像 GMS on ARM64、录屏、对讲与导航" width="608" height="1320" loading="eager">
<img class="lm-phone-slide" src="assets/showcase/tab-network.webp?rev=2721" alt="中继服务四页签设备列表与出口网关" data-caption="中继中心（设备/网络/被控/设置）· 10.248.0.0/16 虚拟网、出口网关与 10809 代理" width="608" height="1320" loading="lazy" aria-hidden="true">
<img class="lm-phone-slide" src="assets/showcase/tab-terminal.webp?rev=2721" alt="终端控制台与跨端双栏文件桥" data-caption="终端与双栏文件桥 · 远端 /sdcard 与本机主存储并排直传（零落盘）" width="608" height="1320" loading="lazy" aria-hidden="true">
<img class="lm-phone-slide" src="assets/showcase/tab-mcp.webp?rev=2721" alt="内置 MCP 服务器：运行状态、渠道地址与认证控制台" data-caption="MCP 服务器控制台 · 18 工具网关、Bearer 认证、审计与技能工作台（:8765）" width="608" height="1320" loading="lazy" aria-hidden="true">
<img class="lm-phone-slide" src="assets/showcase/tab-toolbox.webp?rev=2721" alt="软件设置与底层工具箱：v2.7.21 静谧微晶 4.0 三卡分栏" data-caption="系统设置与工具箱（v2.7.21）· 液态玻璃、后台小窗、布局分析与 eBPF 抓包" width="608" height="1320" loading="lazy" aria-hidden="true">
</div>
</div>
</div>
<div class="lm-preview-controls">
<button type="button" class="lm-preview-btn" data-lm-prev aria-label="上一张预览">
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="15 18 9 12 15 6"/></svg>
</button>
<div class="lm-preview-dots" role="tablist" aria-label="切换预览截图">
<button type="button" class="lm-preview-dot is-active" aria-selected="true" aria-label="预览 1"></button>
<button type="button" class="lm-preview-dot" aria-selected="false" aria-label="预览 2"></button>
<button type="button" class="lm-preview-dot" aria-selected="false" aria-label="预览 3"></button>
<button type="button" class="lm-preview-dot" aria-selected="false" aria-label="预览 4"></button>
<button type="button" class="lm-preview-dot" aria-selected="false" aria-label="预览 5"></button>
</div>
<button type="button" class="lm-preview-btn" data-lm-next aria-label="下一张预览">
<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><polyline points="9 18 15 12 9 6"/></svg>
</button>
</div>
<p class="lm-preview-caption">实时跨公网中继投屏 · 低延迟镜像 GMS on ARM64、录屏、对讲与导航</p>
</div>
</div>
</section>
</div>

## 快速导航

<div class="grid cards" markdown>

-   :material-download:{ .lg .middle } **安装与快速开始**

    ---

    下载最新安装包 `v2.7.21`（2027-01-02），了解主控端与被控端角色分工、权限配置与五页导航。

    [:octicons-arrow-right-24: 前往快速开始](getting-started/index.md)

-   :material-lan-connect:{ .lg .middle } **连接与多链路组网**

    ---

    支持 USB / OTG、无线配对、局域网扫描、常驻端口、Relay + WebRTC P2P、系统 Tailscale 识别与 SSH/SFTP。

    [:octicons-arrow-right-24: 查看连接指南](connection/index.md)

-   :material-monitor-cellphone:{ .lg .middle } **核心功能手册**

    ---

    投屏触控、音频与双向对讲、后台小窗、浏览器 Web 控制台、双栏文件桥、终端、eBPF 抓包与 UID 代理转发全解析。

    [:octicons-arrow-right-24: 浏览核心功能](features/index.md)

-   :material-robot-outline:{ .lg .middle } **MCP 服务器（AI 自动化）**

    ---

    面向 Cursor、Claude Code 等支持 MCP 协议的 AI 客户端提供 18 个意图工具、安全契约、特权通道、任务悬浮岛与 `SKILL.md` 沉淀闭环。

    [:octicons-arrow-right-24: 接入 MCP 服务器](mcp/index.md)

-   :material-server-network:{ .lg .middle } **中继服务端部署**

    ---

    单二进制 / Docker 自建跨公网中继（`v2.3.0`），另提供可选 Cloudflare Workers 零知识 `LMRL` 盲中继方案。

    [:octicons-arrow-right-24: 部署中继服务端](relay-server/index.md)

-   :material-lifebuoy:{ .lg .middle } **排障、安全与反馈**

    ---

    高频连接与代理问题排查、端到端加密安全说明，以及问题反馈渠道。

    [:octicons-arrow-right-24: 获取帮助](troubleshooting/index.md)

</div>

---

## 核心连接方式一览

主控端安装 LinkMirror 即可；被控端或对端是否需要安装取决于你选择的连接方式：

| 连接方式 | 主控端 | 被控端 / 对端要求 | 典型延迟与画质 |
|---|---|---|---|
| **USB / OTG 直连** | 安装 LinkMirror | Android 开启「USB 调试」，或进入 Fastboot 刷机模式（**无需**安装 LinkMirror） | 极低延迟，支持原生分辨率与高帧率 |
| **局域网无线直连 / 配对** | 安装 LinkMirror | 开启「开发者选项 → USB 调试 / 无线调试」（**无需**安装 LinkMirror） | 低延迟，支持原生分辨率 |
| **Tailscale 专网（系统客户端）** | 安装 LinkMirror + 系统 Tailscale | 运行系统 Tailscale / Headscale 客户端（LinkMirror 已移除内置 `tsnet`） | 自动识别 `100.64.0.0/10` 并启用广域优化 |
| **Relay 跨公网中继 / P2P** | 安装 LinkMirror | 安装 LinkMirror 开启「本机被控」，或在内网运行纯 Go 网关节点 | 优先 WebRTC P2P 打洞直连，受限时自动回落加密中继 |
| **SSH / SFTP 管理** | 安装 LinkMirror | 任意开启 SSH 服务的 Linux、NAS 或路由器主机 | 支持口令与私钥认证，可直接在终端与文件桥管理 |

---

## 全链路能力概览

```mermaid
flowchart LR
    Controller["主控端（LinkMirror App / 浏览器 Web 控制台 / AI MCP 客户端）"]
    USB["USB / OTG 直连\nADB & Fastboot"]
    LAN["局域网 Wi-Fi\n无线配对 / 自动扫描"]
    TS["系统 Tailscale\n100.64.0.0/10 识别"]
    Relay["Relay 中继服务端\nWebRTC P2P & 10.248.0.0/16 & 10809 代理"]
    Target["被控设备 / Linux 主机 / 家庭内网"]

    Controller --> USB --> Target
    Controller --> LAN --> Target
    Controller --> TS --> Target
    Controller --> Relay --> Target
```

!!! tip "最新版本下载"
    当前最新生产版本为 **LinkMirror v2.7.21（`arm64-v8a`，更新于 `2027-01-02`，`11.23 MiB`）**，可直接从文档站下载 APK：[前往下载与安装](getting-started/install.md) · [查看版本更新记录](changelog.md){ data-lm-changelog="1" } · [加入 Telegram 群组](https://t.me/+4YnBeslh_7NiYTY1)。本次更新修复 Shizuku / Sui 自升级冷启重绑卡死与协程取消漏放，落地 eBPF 三栏工作台（流量/诊断/工具）、全局布局自动化分析与 MCP 命令预设、中继四页签拆分及全量构建/CI 门禁升级（Gradle 8.14.9 + R8 9.1.57 + 三个 `:core:*` 纯 JVM 模块，配套 ViewHook `v1.2.2`）。
