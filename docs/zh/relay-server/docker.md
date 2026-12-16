# Docker 与 NAS 部署

官方多架构 Docker 镜像：`weitaosall/linkmirror-relay:latest`（同时支持 `linux/amd64` 与 `linux/arm64`，当前版本镜像标签同时提供 `:2.3.0` 与 `:v2.3.0`）。

!!! important "务必同时映射 TCP 与 UDP `27603`"
    建议同时映射 `27603/tcp` 与 `27603/udp`：TCP 负责中继控制面、HTTPS/WSS 门户与 TLS 桥接，UDP 负责 WebRTC STUN 打洞与抗丢包快车道。即使某些运营商网络阻断 UDP，所有控制与视频仍会自动走可靠 TCP 通道。

---

## 方式一：单命令快速启动

适用于公网 VPS 或本地服务器快速上线（启用 `RELAY_TLS=true` 且不挂证书时，服务端会自动签发内存自签名 ECDSA 证书，客户端开 TLS 即可连通）：

```bash
mkdir -p ./relay-data
docker run -d \
  --name linkmirror-relay \
  --restart unless-stopped \
  -p 27603:27603/tcp \
  -p 27603:27603/udp \
  -e RELAY_TLS=true \
  -e RELAY_KEY="your-relay-key-here" \
  -e RELAY_VIRTUAL_CIDR="10.248.0.0/16" \
  -e RELAY_VIRTUAL_IP_FILE="/app/data/virtual-ips.json" \
  -v "$PWD/relay-data:/app/data" \
  weitaosall/linkmirror-relay:latest
```

> 若已申请正式域名与 TLS 证书，只需额外挂载证书目录并设置路径：
> `-v /etc/linkmirror-relay/certs:/certs:ro -e SSL_CERT=/certs/fullchain.pem -e SSL_KEY=/certs/privkey.pem`

---

## 方式二：Docker Compose 部署（含可选 NAS 内网网关）

创建 `docker-compose.yml`：

```yaml
services:
  linkmirror-relay:
    image: weitaosall/linkmirror-relay:latest
    container_name: linkmirror-relay
    restart: always
    ports:
      - "27603:27603/tcp"
      - "27603:27603/udp"
    volumes:
      - /etc/linkmirror-relay/certs:/certs:ro
      - ./relay-data:/app/data
    environment:
      - PORT=27603
      - RELAY_TLS=true
      - SSL_CERT=/certs/fullchain.pem
      - SSL_KEY=/certs/privkey.pem
      - RELAY_KEY=your-relay-key-here
      - RELAY_VIRTUAL_CIDR=10.248.0.0/16
      - RELAY_VIRTUAL_IP_FILE=/app/data/virtual-ips.json
      - TZ=Asia/Shanghai
    network_mode: bridge

  # 可选：如果 NAS 位于家庭内网且希望从外网通过它访问家里 192.168.1.0/24 网段，取消以下注释：
  # relay-proxy-agent:
  #   image: weitaosall/linkmirror-relay:latest
  #   container_name: linkmirror-proxy-agent
  #   restart: always
  #   network_mode: host
  #   environment:
  #     - RELAY_KEY=your-relay-key-here
  #     - TZ=Asia/Shanghai
  #   command:
  #     - -proxy-agent
  #     - -proxy-relay=tls://relay.example.com:27603
  #     - -proxy-device-id=990000001
  #     - -proxy-device-name=Home-LAN-Gateway
  #     - -proxy-subnet-routes=192.168.1.0/24
  #     - -proxy-exit-node
```

启动服务：

```bash
docker compose up -d
```

---

## NAS（群晖 DSM / 飞牛 / 威联通 / 极空间）部署要点

1. **常规服务端部署**：在 NAS 的 Container Manager / Docker 界面拉取 `weitaosall/linkmirror-relay:latest`，映射容器 `27603`（TCP + UDP）到宿主机 `27603`，将本地目录挂载到容器 `/app/data` 以持久化虚拟 IP 租约，在环境变量填入 `RELAY_KEY` 与 `RELAY_TLS=true`。
2. **仅充当家庭内网网关连接外部公网中继**：如果你的中继跑在公网 VPS，家里的 NAS 只需要把家庭网段 `192.168.1.0/24` 暴露给外网手机，建议将网关容器网络设为 **Host 模式（`--network host`）**，启动参数填入 `-proxy-agent -proxy-relay=tls://relay.example.com:27603 -proxy-device-id=990000001 -proxy-subnet-routes=192.168.1.0/24`。
3. **防火墙放行**：确保 NAS 自带安全中心、光猫与主路由端口转发（或 IPv6 防火墙）已放行 `27603` TCP 与 UDP 入站。
