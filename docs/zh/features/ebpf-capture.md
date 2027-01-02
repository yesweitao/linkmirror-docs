# eBPF 抓包与 UID 转发

LinkMirror 内置独立 **eBPF SSL/TLS 明文抓包工作区**，采用 **免证书、低包体** 架构：

- 按需托管下载/导入 **eCapture `v2.12.2`** 引擎；
- 内置 **`12 KB` 零 BTF 纯 eBPF `liblm_keylog.so`** 微引擎，兼容 Android 11–16 Scudo/TBI 指针标签剥离、APK 内嵌未压缩 `.so` 直扫及按 UID 全子进程覆盖；
- 纯 Kotlin 端内实时 TLS 1.3 / 1.2 解密与 HTTP/1.1 & HTTP/2（完整 HPACK + Huffman）重组，自动导出 Wireshark DSB `.pcapng`（`"TLSK"`）。

---

## 1. 三栏工作台、抓包参数与协议解码增强

工作台按 **「流量 / 诊断 / 工具」** 三栏分页组织：

- **流量**：按状态桶与作用域筛选实时请求流，支持详情查看、cURL 导出与媒体预览；
- **诊断**：自动汇总会话诊断（QUIC 盲区、Keylog 未命中、4xx/5xx 异常与脱敏敏感信息扫描）；
- **工具**：集中提供抓包参数配置、历史会话/收藏与外部代理 UID 转发入口。

在抓包页右上角 **`⋮ → 抓包参数`**（或「工具」栏）中可按需配置：

- **模块与模式**：`TLS` / `GoTLS`；`实时解密` / `Hook 明文` / `PcapNG` / `Keylog`；支持 `Conscrypt` / `System` / `自动 Inode` / 自定义库路径与 TLS 库扫描。
- **扩展内容解码**：
  - `gzip` / `deflate`（自动兼容 zlib 头与 raw nowrap）解压；
  - `br`（Brotli）与 `zstd`（RFC 8878 魔数与帧头）识别标注；
  - **gRPC 5B 帧头拆分**（含 gzip 标记解压）与无 schema **Protobuf wire-format** 字段树；
  - **WebSocket（RFC 6455）** 帧解码、Mask 解掩码与分片消息重组；
  - **SSE（`text/event-stream`）** 结构化事件流解析。
- **媒体流式抓取**：支持磁盘流式缓存、`HTTP 206 Range` 自动区间拼接、HLS（M3U8 / 标准 AES-128 / Master Playlist / fMP4）、音视频合流、原生缩略图、`VideoView` 播放预览及 `MediaStore` 相册导出。
- **内存流低延迟解密**：支持在 `EcaptureTlsDecryptEngine` 中以 `feedPcapStream` 直接流式消费 PCAP 数据包（当前会话默认同时保留 `live.pcap` 以便退出时导出 DSB `.pcapng`）。

---

## 2. HAR 1.2 导出、请求 Diff 与免 CA 重放

除 JSONL、`.pcapng`（DSB）与 cURL 批量导出外，当前还支持：

- **HAR 1.2 导出**：无缝导入 Chrome DevTools、Charles、Proxyman 与 `mitmproxy`。
- **请求/响应 Diff**：对比两条抓包记录的方法/路径/状态码、Header 增删改及 Body 行级差异。
- **编辑并重放（免证书）**：修改 URL、Header 或 Body 后由客户端直接重发，并返回响应与原记录的差异摘要。

---

## 3. QUIC / HTTP/3 盲区识别与回落 H2

由于 eBPF 主路径基于 TCP 序列号重组，当 Chrome、Cronet 或音视频客户端走 **UDP 443 QUIC/HTTP/3** 时会产生 TCP 解密盲区：

- **旁路识别**：自动解析 UDP 443 QUIC v1/v2 长/短头，统计盲区包量、字节数与 CID 数量，并提供 RFC 9001 Initial 密钥派生原语。
- **按目标 UID 临时屏蔽 UDP 443**：在 **「抓包参数」** 打开 **「屏蔽 QUIC (回落 H2)」** 后，仅针对目标 UID 下发带 `lm-ebpf-no-quic` 备注的幂等 `iptables`/`ip6tables` `REJECT` 规则，强制目标应用回落至 HTTP/2 TCP；停止抓包自动清除，不影响其他应用。
- **会话自诊与敏感信息扫描**：自动标记 QUIC 盲区、Keylog 未命中、4xx/5xx 偏高及脱敏后的 JWT / Bearer / secret / CloudAK / 手机号风险预览。

---

## 4. 外部代理指定 UID 转发（局域网 / 专有虚拟网）

当确实需要 **实时断点、改包、Mock 或 Python Addon** 时，无需在手机端塞入重型代理运行时，可直接通过右上角 **`⋮ → 外部代理转发`** 联动 PC 端 `mitmproxy` / Charles / Proxyman：

| 模式 | 目标地址示例 | 底层转发方式 |
|---|---|---|
| **局域网（`lan`）** | `192.168.1.10:8080` | 独立 `nat` 链 `LM_MITM_FWD` 对目标 UID + 指定端口执行 `DNAT`（适配 `mitmproxy --mode transparent`） |
| **专有虚拟网（`virtual`）** | `10.248.0.2:8080` | 启动本地 TCP 桥接端口，经 `RelaySocksGateway`（`127.0.0.1:10809`）SOCKS5 隧道拨号至虚拟网节点，并以 `REDIRECT` 导入目标 UID 流量 |

!!! info "防回环与前置条件"
    - 规则前置强制放行 `selfUid`（LinkMirror 自身）、`127.0.0.0/8` 与目标代理 IP，严防自回环。
    - 专有虚拟网模式需先在中继设置中启动 **代理网关（`:10809`）**，且目标地址须为 `10.248.x.x`。
    - 可同步开启 **「同步屏蔽 UDP 443（防 QUIC 绕过）」**，停止转发时自动撤销全部规则。

---

## 5. MCP 智能体自动化操控

在 MCP `security` 分组（或完整版 18 工具）下，AI 智能体可通过 `ebpf` 工具直接操控抓包与 UID 转发：

| 动作 | 说明 |
|---|---|
| `status` / `probe` / `apps` | 查看环境、引擎与当前 `forward` 转发状态，或检索应用包名与 UID |
| `start` / `stop` / `events` | 启动/停止抓包（支持 `block_quic`、`memory_pipe`）与检索事件 |
| `export_har` / `export_dsb` / `curl` | 导出标准 HAR 1.2、Wireshark DSB `.pcapng` 或 cURL |
| `diagnose` / `diff` / `replay` | 执行会话自诊、对比两条事件差异或免证书编辑重放 |
| `forward_status` / `forward_start` / `forward_stop` | 启停局域网/专有虚拟网指定 UID 转发（支持传 `package` 或直接传 `target_uid`） |
