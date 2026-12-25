# 安装与下载

## 系统与架构要求

| 项目 | 要求 |
|---|---|
| **操作系统** | Android 9（API 28）及以上 |
| **CPU 架构** | `arm64-v8a`（64 位 ARM，覆盖绝大多数现代 Android 手机与平板） |
| **签名与完整性** | 官方完整封条与 v3 签名校验 |

---

## 直接下载 APK（v2.6.11）

本站直接提供最新版本安装包，无需跳转第三方网盘：

- **安装包名称**：`lm-2.6.11-arm64-v8a.apk`
- **适用版本**：LinkMirror `v2.6.11`（`arm64-v8a` 生产包）
- **更新日期**：`2026-12-25`
- **安装包体积**：约 `14.8 MiB`（`15,567,925` 字节；OCR 模型改为远端 CDN 按需下载，较旧版瘦身约 5.1 MB）
- **SHA-256 校验值**：`5a5f510747328187900fe4f6774125b0aa1068b1073be76efbc1c6e4732d96c0`

<a class="md-button md-button--primary" href="../../downloads/lm-2.6.11-arm64-v8a.apk?rev=5a5f510" data-lm-download="lm-apk-v271">下载 lm-2.6.11-arm64-v8a.apk<span class="lm-download-count" data-lm-stat="lm-apk-v271">–</span></a> <a class="md-button" href="../../downloads/lm-view-hook-1.2.1.apk?rev=a3183a4">下载 ViewHook LSPosed 模块 v1.2.1（76KB）</a> <a class="md-button" href="../../changelog/" data-lm-changelog="1">版本更新记录</a>

!!! note "安装提示"
    在浏览器下载完成后点击 APK 安装；若系统提示「未知来源应用」，请在系统设置中允许当前浏览器或文件管理器安装未知应用。

---

## 安装后角色说明

1. **只用一台主控手机控制局域网/USB 设备**：
   仅需在**主控端**安装 LinkMirror；被控端只需要在系统「开发者选项」中开启「USB 调试」或「无线调试」即可，无需在被控端安装任何软件。
2. **需要跨公网远程控制（Relay 中继 / WebRTC P2P 或系统 Tailscale VPN）**：
   需要在**主控端**与**被控端**均安装 LinkMirror。被控端开启「中继服务 → 本机被控」后，主控端即可优先经 WebRTC P2P 打洞或自建 Relay 虚拟网（`10.248.0.0/16`）跨网发现并连入；若使用 Tailscale 组网，建议直接运行官方/系统 Tailscale 客户端通过 `100.64.0.0/10` 直连。
3. **需要通过手机外网访问家里 NAS / 路由器内网**：
   除了在手机安装 LinkMirror，你还可以在家中路由器、NAS 或 Linux 服务器部署纯 Go 服务端/网关（详见 [中继服务端部署](../relay-server/index.md)）。
