# 安装与下载

## 系统与架构要求

| 项目 | 要求 |
|---|---|
| **操作系统** | Android 9（API 28）及以上 |
| **CPU 架构** | `arm64-v8a`（64 位 ARM，覆盖绝大多数现代 Android 手机与平板） |
| **签名与完整性** | 官方完整封条与 v3 签名校验 |

---

## 直接下载 APK（v2.6.3）

本站直接提供最新版本安装包，无需跳转第三方网盘：

- **安装包名称**：`lm-2.6.3-arm64-v8a.apk`
- **适用版本**：LinkMirror `v2.6.3`（`arm64-v8a` 生产包）
- **SHA-256 校验值**：`a3068c5ba671dae72c5d0446cdfd5aa198fb7648e118ba6e37aab9cad9afa835`

<a class="md-button md-button--primary" href="../../downloads/lm-2.6.3-arm64-v8a.apk" data-lm-download="lm-apk-v263b">下载 lm-2.6.3-arm64-v8a.apk</a>

- **累计下载（本站按钮点击计数，非唯一访客）**：<span class="lm-download-count" data-lm-stat="lm-apk-v263b">–</span> 次

!!! note "安装提示"
    在浏览器下载完成后点击 APK 安装；若系统提示「未知来源应用」，请在系统设置中允许当前浏览器或文件管理器安装未知应用。

---

## 安装后角色说明

1. **只用一台主控手机控制局域网/USB 设备**：
   仅需在**主控端**安装 LinkMirror；被控端只需要在系统「开发者选项」中开启「USB 调试」或「无线调试」即可，无需在被控端安装任何软件。
2. **需要跨公网远程控制（Tailscale 专网 / Relay 中继）**：
   需要在**主控端**与**被控端**均安装 LinkMirror。被控端开启「中继服务 → 本机被控」或「Tailscale 专网」后，主控端即可随时跨网发现并连入。
3. **需要通过手机外网访问家里 NAS / 路由器内网**：
   除了在手机安装 LinkMirror，你还可以在家中路由器、NAS 或 Linux 服务器部署纯 Go 服务端/网关（详见 [中继服务端部署](../relay-server/index.md)）。
