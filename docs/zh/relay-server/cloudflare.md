# Cloudflare Workers 盲中继（可选轻量模式）

除完整的 Go 中继服务端（`server/relay/`）外，仓库在 `server/relay/cloudflare/` 额外提供了一套 **零依赖 Serverless 盲中继** 实现，可直接部署到 **Cloudflare Workers Free** 套餐：

- 基于 **SQLite Durable Objects + WebSocket Hibernation API**（空闲休眠，不持续消耗计费时长）；
- 纯 Web Crypto 实现常量时间 `RELAY_TOKEN` 校验，严格对齐 `LMRL` 8 字节二进制帧协议；
- 配对后仅盲转发加密二进制载荷（单帧上限 `128 KiB`），不解密业务明文。

!!! note "与 Go 中继的分工"
    - 需要 **UDP STUN、`LMFD`/`LMF1` FastLane 视频加速、专有虚拟网 IP（`10.248.0.0/16`）或内网网关** 时，请使用完整 Go 中继。
    - 仅需低门槛公网 `LMRL` 信令与小流量加密隧道时，可使用 Cloudflare Workers 盲中继作为轻量备选。

---

## 端点

| 方法 | 路径 | 用途 |
|---|---|---|
| `GET` | `/healthz` | 健康检查（返回 `{"ok":true,"protocol":"lmrl-ws-blind/1"}`，不暴露在线设备数或 ID） |
| `WS` | `/ws?room=<id>` | 二进制 `LMRL` 信令与盲转发数据隧道 |

---

## 客户端接入

Android 客户端已内置零依赖 RFC 6455 WebSocket 适配层（支持 `ws://` 与 `wss://` 并保留路径与 `?room=` 参数）。在中继地址中直接填写：

```text
wss://<你的域名>.workers.dev/ws?room=default
```

即可直接走 `LMRL` 二进制信令与端到端加密隧道。

---

## 部署步骤

```bash
cd server/relay/cloudflare
npx wrangler deploy
npx wrangler secret put RELAY_TOKEN
```

本地协议单测：

```bash
node --test server/relay/cloudflare/test/protocol.test.mjs
```
