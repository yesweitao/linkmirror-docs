# Tailscale 专网（系统节点兼容）

!!! info "v2.6.4 架构变更说明"
    当前生产包已移除内置 `tsnet` 用户态节点（安装包瘦身约 5 MB，纯媒体/WebRTC 桥接独立为 `liblm_rtc.so`）。跨公网设备互通默认推荐 **自建 Relay 中继 + WebRTC P2P + 虚拟网 `10.248.0.0/16`**；若你已有 Tailscale / Headscale 网络，请在设备系统上安装官方或开源 Tailscale 客户端，LinkMirror 会自动识别 `100.64.0.0/10` 网段并启用广域优化参数。

---

## 原有内置专网使用指引（历史存档）

LinkMirror 在应用内部集成了纯用户态的 Tailscale 节点，支持连接 **Tailscale 官方控制面** 或 **自建开源 Headscale**。

与传统客户端不同，LinkMirror 的专网**完全不占用 Android 系统的 VPN 槽位**，因此可以与手机上正在运行的 `sing-box`、Clash / Mihomo 等网络代理软件同时开启、互不抢占通道。

---

## 第一步：准备控制面与 AuthKey

=== "方案 A：Tailscale 官方控制面"

    1. 登录 Tailscale 网页控制台，进入 **Settings → Keys**，生成一枚 **AuthKey**（建议开启 Reusable 可复用，按需勾选 Ephemeral）。
    2. 复制以 `tskey-auth-...` 开头的密钥字符串。
    3. 在 LinkMirror 专网配置中，**ControlURL 留空**即可。

=== "方案 B：自建开源 Headscale"

    1. 在你的 Linux 服务器或软路由上部署好 Headscale 并配置 HTTPS 反代域名（例如 `https://headscale.example.com`），按需配置私有 DERP 中继节点。
    2. 在服务端创建用户并签发可复用的 PreAuthKey：
       ```bash
       headscale users create default
       headscale preauthkeys create --user default --reusable --expiration 720h
       ```
    3. 记录 **ControlURL**（`https://headscale.example.com`）与生成出来的 **AuthKey**。

!!! tip "混合组网"
    电脑、Linux 服务器、NAS 或路由器可以使用官方/标准 Tailscale 客户端登录同一个账号或 Headscale 控制面；需要作为被控端的手机则安装 LinkMirror 登录同一控制面即可互通。

---

## 第二步：在 LinkMirror 中启动专网

1. 进入 **「连接」** 页，点击顶部的 **Tailscale 专网** 图标打开配置弹窗。
2. 填写凭据：
   - **AuthKey（必填）**：粘贴上一步获取的 AuthKey / PreAuthKey。
   - **ControlURL（选填）**：官方 Tailscale 留空；自建 Headscale 填写完整 HTTPS 地址（如 `https://headscale.example.com`）。
   - **设备名称**：为本机设置一个便于识别的节点名称（例如 `Device-A`）。
3. 点击 **启动**。若此前在控制端删除过同名设备需要重新注册，可点击 **「重置凭据缓存」** 清空本地节点状态后重新上线。
4. 启动成功后，弹窗会展示本机分配到的 `100.x` 专网 IP、活跃控制面状态、DERP 节点延迟与已批准的子网路由。

---

## 第三步：远控设备、SSH 与端口映射

- **自动探测在线服务**：专网连上线后，设备列表会自动并发探测同一 Tailnet 下在线节点的 **ADB 端口（`5555`）** 与 **SSH 端口（`22`）**，并自动同步到主界面设备列表（带专网标识）。
- **SSH 连接**：对于专网内开启了 SSH 的 Linux 或 NAS 节点，可直接用它的 `100.x` 专网 IP 在 LinkMirror 中发起 SSH / SFTP 连接。
- **专网端口映射（暴露本机其他端口）**：
  如果你需要在同专网的其他电脑或设备上访问这台手机本地监听的第三方 HTTP/工具服务端口：
  1. 在 **「Tailscale 专网 → 服务设置」** 底部找到 **「专网端口映射」**。
  2. 填入需要映射的本机端口号，多个端口用英文逗号分隔（例如 `18787, 18788`），点击 **「应用」** 即时生效，无需重启节点。
  3. 同一专网下的其他设备即可直接通过 `http://<本机100.x IP>:<端口>` 访问对应服务（内部控制端口与代理端口受独立渠道开关保护，不会通过此处越权暴露）。

---

## 与全局 TUN / 代理软件共存避坑

如果手机同时开启了 `sing-box` / Mihomo 等系统级 TUN 代理，且 Tailscale 弹窗提示 **「控制面不可达」**：

1. **推荐做法 — 排除本应用出 TUN**：在代理软件的分应用白名单中，将 **LinkMirror（`com.linkmirror.app`）** 排除出系统 VPN / TUN，避免控制面与 DERP 数据流回环卡死。
2. **备选做法 — 填写出站代理**：如果必须经由本地代理访问官方控制面，可在专网弹窗的 **「出站代理（选填）」** 填入本地代理入口（如 `socks5://127.0.0.1:2080` 或 `http://127.0.0.1:1080`）完成穿透。
