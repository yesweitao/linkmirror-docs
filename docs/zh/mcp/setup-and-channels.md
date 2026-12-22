# 服务启停与四大接入渠道

## 开启 MCP 服务

1. 切换到底部导航栏第 5 个标签页 **「MCP」**。
2. 在 **「服务与认证」** 页签打开 **服务总开关**（默认端口 `8765`，可在合法端口范围内按需修改）。
3. 复制页面自动生成的 **Bearer 令牌**（可随时点击重置重新签发）。

!!! danger "强制 Bearer 鉴权与 OAuth 2.1"
    MCP 服务端所有请求强制要求请求头携带 `Authorization: Bearer <令牌>`（支持静态主令牌或 OAuth 2.1 短效作用域令牌），不存在免鉴权分支。令牌等同于设备控制权限，请勿提交到公开仓库或泄露给他人。

## OAuth 2.1 标准远程授权

MCP 服务端已内置轻量 OAuth 2.1 授权端点（支持 PKCE `S256`、`refresh_token` 轮换与按作用域隔离）：

| 端点 | 方法 | 说明 |
|---|---|---|
| `/.well-known/oauth-protected-resource` | `GET` | RFC 9728 受保护资源元数据 |
| `/.well-known/oauth-authorization-server` | `GET` | RFC 8414 授权服务器元数据 |
| `/oauth/authorize` | `POST` | 校验管理员主令牌后签发 PKCE `S256` 授权码 |
| `/oauth/token` | `POST` | 授权码兑换短效 `access_token` 与轮换 `refresh_token` |
| `/oauth/revoke` | `POST` | RFC 7009 即时吊销访问令牌或刷新令牌 |

- 支持三种作用域：`mcp:read`、`mcp:write`、`mcp:danger`，服务端在每次 `tools/call` 时按工具风险档位实时校验，越权返回 `insufficient_scope`。
- 未鉴权访问 `POST /mcp` 时返回 `401` 并携带 `WWW-Authenticate: Bearer resource_metadata="..."` 引导标准 MCP 客户端自动发现授权服务器。

---

## 四大等效接入渠道

你可以按当前网络环境单独开启或任意组合以下四个接入渠道：

| 接入渠道 | 访问地址示例 | 适用场景与操作方法 |
|---|---|---|
| **ADB 转发** | `http://127.0.0.1:8765/mcp` | 电脑通过 USB 连接手机时使用。电脑端执行 `adb forward tcp:8765 tcp:8765` 后即可直连本地回环地址，无需 Wi-Fi |
| **局域网** | `http://<手机局域网IP>:8765/mcp` | 电脑与手机处于同一路由器 Wi-Fi 下直接访问，局域网延迟最低 |
| **Tailscale 专网** | `http://<本机100.x IP>:8765/mcp` | 电脑与手机加入同一 Tailscale / Headscale 专网后跨地域直连 |
| **中继虚拟网** | `http://<10.248.0.x>:8765/mcp` | 不依赖 Tailscale，仅通过自建 LinkMirror Relay 跨公网直连。电脑端运行 `-client-proxy 127.0.0.1:10809` 并将客户端流量接入 `10809` 即可访问（手机关闭此渠道开关时，`10.248.0.x` 访问 MCP 会被默认隔离拒绝） |

!!! warning "自动化操作注意事项"
    MCP 服务运行在 LinkMirror 应用进程内部，请勿让自动化脚本对正在提供 MCP 服务的本机执行强制停止 LinkMirror，否则会直接中断当前 MCP 会话与专网连接。
