# 中继服务端（v2.3.0）

**LinkMirror Relay Server** 是基于纯 Go 编译的单静态二进制跨公网中继服务端（支持 `linux/amd64` 与 `linux/arm64`），同时集成以下能力：

- **四层高并发加密中继与零拷贝转发**：明文模式走 Linux 内核 `splice(2)` 零拷贝；TLS 1.3 模式叠加客户端基于共享 Key 派生的 `AES-256-GCM` 端到端信封加密，服务端不解密业务明文。
- **内置 UDP STUN 与抗丢包快车道**：同端口 `:27603` 原生提供 RFC 5389 UDP STUN 服务与抗丢包 UDP 数据报快车道，支持客户端 WebRTC P2P 打洞直连与弱网前向纠错（FEC）。
- **同端口 HTTPS/WSS Web 门户**：浏览器直接访问 `https://<域名或IP>:27603` 即可登录认证并打开设备 Web 控制台。
- **专有虚拟网 IP（`10.248.0.0/16`）**：为服务端（`.1`）及每台在线手机和网关（`.2+`）分配静态租约 IP，天然避开 Tailscale、Fake-IP、Docker 与常见家庭网段，兼容并行代理。
- **同进程或独立内网网关**：支持宣告 **子网路由（Subnet Router）** 与 **全局出口节点（Exit Node）**，让主控端或桌面工作站从外网访问家庭内网。

---

## 本章导航

- [Docker 与 NAS 部署](docker.md)：一行命令、Docker Compose 及群晖/飞牛/威联通 NAS 部署指南。
- [Linux、OpenWrt 与旁路网关](binary-router.md)：`systemd` / OpenWrt `procd` 原生部署，以及 `-proxy-agent` 独立内网网关。
- [桌面端虚拟网代理（`-client-proxy`）](client-proxy.md)：在 Windows / macOS / Linux 电脑开启 `127.0.0.1:10809` 访问虚拟网设备与 MCP。
- [Cloudflare Workers 盲中继](cloudflare.md)：零依赖 Serverless 免费层轻量 `LMRL` 盲转发备选方案。
- [配置参数、安全与反向代理](configuration.md)：`relay.json` 全字段、环境变量、命令行参数与四层 TCP/UDP 转发规范。
