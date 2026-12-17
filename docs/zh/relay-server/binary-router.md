# Linux、OpenWrt 与旁路网关

## 获取静态二进制文件

`linkmirror-relay` 是零外部依赖的静态可执行文件（`v2.3.0`）。可直接下载本站提供的对应架构二进制：

- **linux / amd64**：<a href="../../downloads/linkmirror-relay-linux-amd64" data-lm-download="lm-relay-amd64">下载 linkmirror-relay-linux-amd64</a>
- **linux / arm64**：<a href="../../downloads/linkmirror-relay-linux-arm64" data-lm-download="lm-relay-arm64">下载 linkmirror-relay-linux-arm64</a>

累计下载（本站按钮点击计数，非唯一访客）：amd64 <span class="lm-download-count" data-lm-stat="lm-relay-amd64">–</span> 次 ｜ arm64 <span class="lm-download-count" data-lm-stat="lm-relay-arm64">–</span> 次

```bash
chmod +x ./linkmirror-relay-linux-amd64
./linkmirror-relay-linux-amd64 -version    # 应输出 LinkMirror-Relay v2.3.0
```

如果习惯从容器镜像中获取，也可在任意有 Docker 的机器上从官方镜像中提取对应架构（`amd64` 或 `arm64`）的二进制文件：

```bash
docker pull --platform linux/amd64 weitaosall/linkmirror-relay:latest
docker create --name lm-tmp weitaosall/linkmirror-relay:latest
docker cp lm-tmp:/usr/local/bin/linkmirror-relay ./linkmirror-relay
docker rm lm-tmp
chmod +x ./linkmirror-relay
```

> 若目标设备为 ARM64 路由器或树莓派（`aarch64`），请下载 `linkmirror-relay-linux-arm64`，或将上面第一行的 `--platform linux/amd64` 替换为 `--platform linux/arm64`。

---

## 方式一：Linux 服务器 + systemd 托管

1. **安装二进制并生成默认配置文件（自动设置 `0600` 权限）**：
   ```bash
   install -m 755 ./linkmirror-relay /usr/local/bin/linkmirror-relay
   mkdir -p /etc/linkmirror-relay /var/lib/linkmirror-relay
   /usr/local/bin/linkmirror-relay -init-config /etc/linkmirror-relay/relay.json
   ```
2. **编辑 `/etc/linkmirror-relay/relay.json`**（按需填入强随机 `key`、证书路径与是否开启内置 `gateway`）：
   ```json
   {
     "mode": "server",
     "port": "27603",
     "key": "your-relay-key-here",
     "tls": true,
     "ssl_cert": "/etc/linkmirror-relay/certs/fullchain.pem",
     "ssl_key": "/etc/linkmirror-relay/certs/privkey.pem",
     "virtual_cidr": "10.248.0.0/16",
     "virtual_ip_file": "/var/lib/linkmirror-relay/virtual-ips.json",
     "virtual_nic": "lmrelay0",
     "gateway": {
       "enabled": false,
       "relay_addr": "127.0.0.1:27603",
       "device_id": "990000001",
       "device_name": "Home-LAN-Gateway",
       "subnet_routes": ["192.168.1.0/24"],
       "exit_node": false,
       "allow_cidrs": [],
       "deny_cidrs": []
     }
   }
   ```
   > `virtual_nic: "lmrelay0"` 仅在宿主机创建一个 `/32` 主机地址的 `dummy` 虚网卡，**不会添加默认路由或 `/16` 路由**，并在启动前检测现有网卡与路由表防冲突；不需要时设为 `"off"` 或留空即可。
3. **验证配置并注册 systemd 服务**：
   ```bash
   /usr/local/bin/linkmirror-relay -config /etc/linkmirror-relay/relay.json -print-config
   ```
   写入 `/etc/systemd/system/linkmirror-relay.service`：
   ```ini
   [Unit]
   Description=LinkMirror Relay Server
   After=network-online.target
   Wants=network-online.target

   [Service]
   Type=simple
   ExecStart=/usr/local/bin/linkmirror-relay -config /etc/linkmirror-relay/relay.json
   Restart=always
   RestartSec=3
   LimitNOFILE=65535

   [Install]
   WantedBy=multi-user.target
   ```
   启用并查看日志：
   ```bash
   systemctl daemon-reload
   systemctl enable --now linkmirror-relay
   journalctl -u linkmirror-relay -f
   ```

---

## 方式二：OpenWrt / iStoreOS 路由器部署（中继 + 内置家庭网关）

在具备公网 IP 或 IPv6 的软路由上部署，只需**一个进程**即可同时提供「公网中继 + 家庭内网网关 + 全局出口节点」。

1. **初始化目录与配置**：
   ```sh
   mkdir -p /etc/linkmirror-relay /var/lib/linkmirror-relay
   chmod +x /usr/bin/linkmirror-relay
   /usr/bin/linkmirror-relay -init-config /etc/linkmirror-relay/relay.json
   ```
2. **修改 `/etc/linkmirror-relay/relay.json`**：
   将 `gateway.enabled` 改为 `true`，`subnet_routes` 填家里 LAN 网段（例如 `["192.168.1.0/24"]`），按需开启 `exit_node: true`。若路由器同时运行 `sing-box` / `momo` / `Tailscale`，建议将 `virtual_nic` 保持 `"lmrelay0"` 或 `"off"`，实现绝对零路由冲突。
3. **创建 procd 开机服务 `/etc/init.d/linkmirror-relay`**：
   ```sh
   #!/bin/sh /etc/rc.common

   START=95
   STOP=15
   USE_PROCD=1

   BIN="/usr/bin/linkmirror-relay"
   CONF="/etc/linkmirror-relay/relay.json"

   start_service() {
       procd_open_instance
       procd_set_param command "$BIN" -config "$CONF"
       procd_set_param respawn 3600 5 0
       procd_set_param stdout 1
       procd_set_param stderr 1
       procd_close_instance
   }
   ```
   赋予权限并启动：
   ```sh
   chmod +x /etc/init.d/linkmirror-relay
   /etc/init.d/linkmirror-relay enable
   /etc/init.d/linkmirror-relay start
   ```
4. **放行防火墙**：在路由器 **网络 → 防火墙 → 通信规则** 新增放行入站端口 `27603`（TCP 与 UDP）。

---

## 方式三：独立旁路网关部署（`-proxy-agent`）

当网关与中继服务端不在同一台机器上（例如中继跑在公网云服务器，家庭网关跑在家中闲置 Linux 主机或容器）时，可使用 `-proxy-agent` 模式：

```bash
./linkmirror-relay \
  -proxy-agent \
  -proxy-relay "tls://relay.example.com:27603" \
  -auth-key "your-relay-key-here" \
  -proxy-device-id "990000001" \
  -proxy-device-name "Home-LAN-Gateway" \
  -proxy-subnet-routes "192.168.1.0/24" \
  -proxy-exit-node
```

常用网关参数说明：

| 参数 | 默认值 | 说明 |
|---|---|---|
| `-proxy-agent` | `false` | 以纯 Go 代理网关模式运行（不监听中继端口） |
| `-with-gateway` | `false` | 服务端模式同进程拉起内置网关 |
| `-proxy-relay` | 必填 | 中继服务端 URL（如 `tls://relay.example.com:27603` 或 `https://relay.example.com`） |
| `-proxy-device-id` | `990000001` | 网关节点的 9 位互联码 |
| `-proxy-device-name` | `Go-LAN-Gateway` | 在线列表展示名称 |
| `-proxy-subnet-routes` | 空 | 声明共享的家庭内网 CIDR，逗号分隔 |
| `-proxy-exit-node` | `false` | 是否允许其它设备将该节点设为全局出口 |
| `-proxy-allow-cidrs` | 空 | 允许访问的白名单 CIDR；未开启 `exit-node` 且留空时默认沿用 `subnet-routes` |
| `-proxy-deny-cidrs` | 空 | 明确禁止网关代理访问的目标网段（优先级最高） |
