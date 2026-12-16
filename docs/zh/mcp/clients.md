# 客户端接入示例

任何支持 **Streamable HTTP** 传输的 MCP 客户端（如 Cursor、Claude Code 等）均可直接接入。

---

## 通用 HTTP MCP 配置示例

在客户端的 MCP 配置文件中添加如下服务节点（将 URL 替换为你所选渠道的地址，并填入页面中复制的令牌）：

=== "ADB 转发（USB 直连本机）"

    先在电脑终端执行端口转发：
    ```bash
    adb forward tcp:8765 tcp:8765
    ```
    客户端配置：
    ```json
    {
      "mcpServers": {
        "linkmirror": {
          "type": "http",
          "url": "http://127.0.0.1:8765/mcp",
          "headers": {
            "Authorization": "Bearer <你的MCP令牌>"
          }
        }
      }
    }
    ```

=== "局域网 / Tailscale / 中继虚拟网"

    ```json
    {
      "mcpServers": {
        "linkmirror": {
          "type": "http",
          "url": "http://192.168.1.100:8765/mcp",
          "headers": {
            "Authorization": "Bearer <你的MCP令牌>"
          }
        }
      }
    }
    ```
    > 走 Tailscale 专网时将地址改为 `http://<本机100.x IP>:8765/mcp`；走中继虚拟网时改为 `http://<10.248.0.x>:8765/mcp` 并配合电脑端 `-client-proxy 127.0.0.1:10809`。

=== "一次性暴露全部 17 个工具"

    如果客户端不支持或你希望跳过 `tool_search` 直接展示全部工具，可在 URL 末尾加上 `?profile=consolidated`：
    ```json
    {
      "mcpServers": {
        "linkmirror": {
          "type": "http",
          "url": "http://127.0.0.1:8765/mcp?profile=consolidated",
          "headers": {
            "Authorization": "Bearer <你的MCP令牌>"
          }
        }
      }
    }
    ```

---

## 命令行连通性测试

使用 `curl` 快速验证服务端口、网络路由与 Bearer 令牌是否均正常：

```bash
curl -sS -X POST http://127.0.0.1:8765/mcp \
  -H "Authorization: Bearer <你的MCP令牌>" \
  -H "Content-Type: application/json" \
  -d '{"jsonrpc":"2.0","id":1,"method":"tools/list","params":{}}'
```

正常情况下会返回包含当前可用工具清单的 JSON-RPC 响应；若返回 `401`，请重新核对请求头与页面中的最新令牌。
