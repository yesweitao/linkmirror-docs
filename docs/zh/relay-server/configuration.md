# 配置参数、安全与反向代理

## 1. 主服务端参数与环境变量

配置优先级：**命令行参数 > 环境变量 > JSON 配置文件 > 二进制默认值**。

| 环境变量 | 命令行参数 | 默认值 | 说明 |
|---|---|---|---|
| `PORT` | `-port` | `27603` | 中继监听端口（TCP + UDP） |
| `RELAY_KEY` | `-auth-key` / `-k` | 空 | 共享接入密钥（兼容旧称 `RELAY_TOKEN` / `-token`），建议 32 位以上随机字符 |
| `RELAY_TLS` | `-tls` | `false` | 启用 TLS 1.3；未提供证书时自动生成内存自签名证书 |
| `SSL_CERT` | `-cert` | 空 | TLS 证书链文件路径（PEM） |
| `SSL_KEY` | `-key` | 空 | TLS 私钥文件路径（PEM） |
| `RELAY_VIRTUAL_CIDR` | `-virtual-cidr` | `10.248.0.0/16` | 专有虚拟网段（支持 `/16`~`/28`，填 `none` 或 `off` 可禁用） |
| `RELAY_VIRTUAL_IP_FILE` | `-virtual-ip-file` | 空 | 静态虚拟 IP 租约持久化文件路径（如 `/var/lib/linkmirror-relay/virtual-ips.json`） |
| `RELAY_VIRTUAL_NIC` | `-virtual-nic` | 空 | 可选 Linux 宿主机 `dummy` 虚网卡名（如 `lmrelay0`），仅绑 `/32` 地址 |

---

## 2. 安全与运维要点

- **配置与权限**：使用 `-init-config` 生成的 `relay.json` 默认采用 `0600` 权限保护共享 Key；容器部署建议通过环境变量或只读密钥卷注入，避免把真实 Key 写死在镜像中。
- **防爆破限流与审计日志**：认证连续失败会自动触发基于来源 IP 的滑动窗口限流（默认每分钟 20 次），日志中的 `[audit]` 记录每次放行与拒绝详情。
- **版本核对**：命令行执行 `./linkmirror-relay -version` 或在容器内读取 `/app/VERSION`。

---

## 3. 反向代理配置规范（重要）

LinkMirror 中继复用同一端口处理四层二进制中继隧道、HTTPS/WSS 门户与同端口 UDP STUN/快车道。因此，如果在服务端前方挂载 **Nginx / Caddy / HAProxy**：

- **必须**使用 **四层 TCP / Stream（以及 UDP）透明转发** 至 `27603`；
- **严禁**使用七层 HTTP 反代中途终止 TLS 或拆包重写协议头，否则客户端建桥会立刻断开。

Nginx `stream` 四层透传参考示例：

```nginx
stream {
    server {
        listen 27603;
        proxy_pass 127.0.0.1:27603;
    }
    server {
        listen 27603 udp;
        proxy_pass 127.0.0.1:27603;
    }
}
```
