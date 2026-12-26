---
seo_title: LinkMirror - Android ADB 远程助手、SSH 终端管理器与 AI 辅助工具
description: LinkMirror 是 Android ADB 远程助手、SSH 终端管理器与 AI 辅助工具（内置 MCP 服务器），支持低延迟投屏触控、跨公网中继/P2P 与双栏文件桥。
---

# LinkMirror：Android ADB 远程助手、SSH 终端管理器与 AI 辅助工具

**LinkMirror** 是一款运行在 **Android 9（API 28）及以上（`arm64-v8a`）** 的 **Android ADB 远程助手、SSH 终端管理器与 AI 辅助工具**。它将多台手机、平板、Linux 主机、路由器网关与 Fastboot 硬件统一收口进同一个控制界面：实时低延迟投屏与多指触控、ADB 无线调试与跨公网中继/WebRTC P2P、SSH/SFTP 会话与 PTY 终端命令宏、跨端零落盘双栏文件桥、双向实时语音对讲、双端应用管理、实时日志采集、全局布局分析、家庭内网代理，以及可接入主流 AI 客户端的内置 **MCP 服务器**。

---

## 立即下载

- **Android 客户端（`v2.6.12` / `arm64-v8a`，更新日期：`2026-12-26`）**：<a class="md-button md-button--primary" href="downloads/lm-2.6.12-arm64-v8a.apk?rev=e1b8106" data-lm-download="lm-apk-v272">下载 lm-2.6.12-arm64-v8a.apk<span class="lm-download-count" data-lm-stat="lm-apk-v272">–</span></a> <a class="md-button" href="downloads/lm-view-hook-1.2.1.apk?rev=a3183a4">下载 ViewHook LSPosed 模块 v1.2.1</a> <a class="md-button" href="changelog/" data-lm-changelog="1">版本更新记录</a>
- **中继服务端二进制（`v2.3.0`）**：<a href="downloads/linkmirror-relay-linux-amd64" data-lm-download="lm-relay-amd64">linux-amd64<span class="lm-download-count" data-lm-stat="lm-relay-amd64">–</span></a> · <a href="downloads/linkmirror-relay-linux-arm64" data-lm-download="lm-relay-arm64">linux-arm64<span class="lm-download-count" data-lm-stat="lm-relay-arm64">–</span></a>

---

## 快速导航

<div class="grid cards" markdown>

-   :material-download:{ .lg .middle } **安装与快速开始**

    ---

    下载最新安装包 `v2.6.12`（2026-12-26），了解主控端与被控端角色分工、权限配置与五页导航。

    [:octicons-arrow-right-24: 前往快速开始](getting-started/index.md)

-   :material-lan-connect:{ .lg .middle } **连接与多链路组网**

    ---

    支持 USB / OTG、无线配对、局域网扫描、常驻端口、Tailscale 免 VPN 专网、Relay + WebRTC P2P 与 SSH/SFTP。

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
| **Tailscale 专网（免 VPN）** | 安装 LinkMirror | 安装 LinkMirror 开启专网，或运行标准 Tailscale / 兼容专网节点 | 跨公网点对点直连，不占用系统 VPN 槽位 |
| **Relay 跨公网中继 / P2P** | 安装 LinkMirror | 安装 LinkMirror 开启「本机被控」，或在内网运行纯 Go 网关节点 | 优先 WebRTC P2P 打洞直连，受限时自动回落加密中继 |
| **SSH / SFTP 管理** | 安装 LinkMirror | 任意开启 SSH 服务的 Linux、NAS 或路由器主机 | 支持口令与私钥认证，可直接在终端与文件桥管理 |

---

## 全链路能力概览

```mermaid
flowchart LR
    Controller["主控端（LinkMirror App / 浏览器 Web 控制台 / AI MCP 客户端）"]
    USB["USB / OTG 直连\nADB & Fastboot"]
    LAN["局域网 Wi-Fi\n无线配对 / 自动扫描"]
    TS["Tailscale 免 VPN 专网\n100.x 节点 & 10808 代理"]
    Relay["Relay 中继服务端\nWebRTC P2P & 10.248.0.0/16 & 10809 代理"]
    Target["被控设备 / Linux 主机 / 家庭内网"]

    Controller --> USB --> Target
    Controller --> LAN --> Target
    Controller --> TS --> Target
    Controller --> Relay --> Target
```

!!! tip "最新版本下载"
    当前最新生产版本为 **LinkMirror v2.6.12（`arm64-v8a`，更新于 `2026-12-26`）**，可直接从文档站下载 APK：[前往下载与安装](getting-started/install.md) · [查看版本更新记录](changelog.md){ data-lm-changelog="1" }。本次更新新增独立 **eBPF SSL/TLS 明文抓包工作区**（按需托管 eCapture v2.12.2 + 12KB 纯 eBPF Keylog 微引擎、端内纯 Kotlin TLS 1.3/1.2 实时解密与 HTTP/1.1 & HTTP/2 重组、Wireshark DSB `.pcapng` 自动导出、流式视频抓取与 `206 Range` 拼接 / HLS / 音视频合流 / 原生播放预览与存相册、JSON 高亮 / cURL / 历史会话 / 收藏夹、宽视野下拉菜单布局），并同步接入 MCP `ebpf` 工具与 `ebpf-capture` 专项技能。
