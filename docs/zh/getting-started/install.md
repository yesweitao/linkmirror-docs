# 安装与下载

## 系统与架构要求

| 项目 | 要求 |
|---|---|
| **操作系统** | Android 9（API 28）及以上 |
| **CPU 架构** | `arm64-v8a`（64 位 ARM，覆盖绝大多数现代 Android 手机与平板） |
| **签名与完整性** | 官方完整封条与 v3 签名校验 |

---

## 直接下载 APK（v2.7.5）

本站直接提供最新版本安装包，无需跳转第三方网盘：

- **安装包名称**：`lm-2.7.5-arm64-v8a.apk`
- **适用版本**：LinkMirror `v2.7.5`（`arm64-v8a` 生产包）
- **更新日期**：`2026-12-28`
- **安装包体积**：约 `15.5 MiB`（`16,289,076` 字节；eCapture 引擎与 OCR 模型均按需托管下载，保持主包轻盈）
- **SHA-256 校验值**：`2e91ed1f846b4c2b3efdcd27f741315d79fbae362f2e5a35e118e233d053c6a3`

<a class="md-button md-button--primary" href="../../downloads/lm-2.7.5-arm64-v8a.apk?rev=2e91ed1">下载 lm-2.7.5-arm64-v8a.apk</a> <a class="md-button" href="../../downloads/lm-view-hook-1.2.1.apk?rev=a3183a4">下载 ViewHook LSPosed 模块 v1.2.1（76KB）</a> <a class="md-button" href="../../changelog/" data-lm-changelog="1">版本更新记录</a>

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

---

## 配套工具下载：Trime Gboard Pro 定制包（v2.1.1）

针对一加 13T 定制的同文输入法（雾凇拼音 + `Noto Sans SC Bold` 1:1 Gboard 粗体与几何 `46.7..47.4dp` 行高 / `11.6dp` 行距 / 顶栏 7 键等距 `button_spacing: 11` / `ic@check` / `#E5E2FF` + 9 列高密表情卡片 `3.45` 行 + 1:1 `t.png` 内嵌中文拼音直译 `TrimeVoiceIme v1.8.2` 免无障碍直写微信/QQ + 离线语音实时边说边译 & 系统双语字幕 + 交叉方向键「选择」+ 长按空格语音开关）：

- <a href="../../downloads/Trime-Gboard-Pro-v2.1.1-OP13T-User.zip?rev=a3c68a9">下载用户安装版（42.7 MiB）</a> · <a href="../../downloads/Trime-Gboard-Pro-v2.1.1-OP13T-Source.zip?rev=8c12303">下载完整源码版（43.1 MiB）</a> · [查看完整使用文档与校验值](../features/trime-gboard-pro.md)
