# 更新日志

记录 LinkMirror 客户端与配套中继服务端的版本演进历史。首页点击 **「更新记录」** 按钮可在弹窗中快速浏览摘要；本页提供完整历史记录。

---

## v2.7.21（2027-01-02）

- **稳定性与并发修复**：
  - 修复 Shizuku / Sui 自升级冷启重绑卡死（`PackageReplacedReceiver` 触发异步预热、`ShizukuPrivilegedEngine` 增加 5s 去重锁并先行复位时间戳，`McpAdbGateway` 热身等待收敛至 `4s`），无人值守自升回线由 `>120s` 降至 `~5s`。
  - 修复 `LocalAdbLoopback`（13 处）与 `LanAdbScanner`（2 处）`suspend` 捕获吞掉 `CancellationException` 问题，异常卫生棘轮门禁锁定 `0/0`。
  - 修复 `ColorOsWindowLayout` 在悬浮窗边框厚度 `<1dp` 时的 `coerceIn` 越界异常。
- **工作台重构与体验拆分**：
  - eBPF 抓包工作台拆分为 **「流量 / 诊断 / 工具」** 三栏分页并补齐辅助单测；移除废弃的 `EcaptureConfigDialog.kt`。
  - 全局布局分析新增 `LayoutAutomationAnalyzer`、**自动化问题分析与 MCP 命令预设页签**及坐标/分析单测；移除废弃的 `LocalWireframeView.kt`。
  - 中继中心 `RelayHubDialog` 拆分为 **「设备 / 网络 / 被控 / 设置」** 四页签；同步拆分 `MainActivity`、`AdbPairDialog`、`ScrcpyScreenView` 与双栏文件/应用桥组件。
- **构建链、模块化与配套资产**：
  - 引入 `gradle/libs.versions.toml` 版本目录，升级 **Gradle `8.14.9`** 与 **R8 `9.1.57`**（清零 305 条 Kotlin `2.4.0` 元数据告警），抽离纯 JVM 模块 `:core:common` / `:core:protocol` / `:core:transport` 并接入 4 任务 GitHub Actions CI（静态/协议/Go/单测）。
  - `server/relay` 补齐标准 `go.mod` 并移出跟踪二进制；新增跨端协议常量一致性校验（`LMRL/LMUX1` 17 项 + `LMF1/LMFD` 22 项）、`lm_server.jar` 新鲜度门禁、`tools/deobfuscate.py` 与 `tools/smoke_13t.py`。
  - 文档站同步发布配套 **ViewHook 模块 `v1.2.2`**、刷新首页 6 张深色演示截图并清理已下线的内置 `tsnet` / `10808` 文案。

## v2.7.20（2027-01-01）

- **修复全局布局分析闪退**：
  - `LocalWireframeView.glassTopBg()` 改为按 `numberOfLayers` 动态调用 `setLayerInset`，修复静谧微晶 4.0 将液态玻璃底图由 4 层收敛为 2 层后硬编码 `setLayerInset(2)` 触发 `ArrayIndexOutOfBoundsException` 的问题。
- **修复本机无障碍模式报「当前窗口列表不可用」（`windows_unavailable`）**：
  - `LinkMirrorPrivUserService.execDuplex()` 的输入转发线程增加 `finally { proc.destroyForcibly() }`，防止宿主退出或关闭管道后残留 `q.UiServer --stdio` 僵尸进程独占系统唯一 `UiAutomation` 槽位。
  - `UiServer.connectAutomation()` 新增 `isAutomationConnected()` 探活（校验 `getWindows()` 未抛 `IllegalStateException`）；共存 flag 建连假就绪（`id=-1`）时自动断开并回退无 flag 建连，仍无效则主动断开让位。
  - `RemoteUiEngine` 收到 `windows_unavailable` 时自动关闭会话、清理残留进程并重试一次；同步将 `RemoteUiEngine.killStale()` 与 `AdbSessionManager` 中的 `pkill -f`（`toybox 0.8.15` 自杀断链）替换为 `MicUplinkEngine.buildSafeServerKillCommand()`（`grep -al` 精准清理）。

## v2.7.19（2027-01-01）

- **静谧微晶 4.0（Calm Microcrystal 4.0）无棱线雾面玻璃**：
  - 全面移除亮白/随机高光棱线、多余嵌套边框与分隔线；输入框选中态与 6 位配对码框完全去描边、仅靠冰蓝柔和底色提亮。
  - 去除连接页 `Relay` 服务入口按钮、中继「测试连接与 Key」结果提示条（`CrystalNoticeBanner`）、悬浮反馈条与「关于」外链行残留描边；竖屏设置拆分为 3 张独立浮岛卡片，顶栏收简为无框状态点与短词，并去重 MCP 卡片状态徽章、精简 `Agent 协作` 与 `SKILL.md` 卡片。
- **双栏文件分类矢量图标、开源许可与「关于」更新**：
  - 新增并替换文件夹、返回上级、APK 立方体、压缩包琥珀拉链盒、图片、视频、音频、代码/配置、文本 8 类 `24×24` 矢量图标与双栏视图/MCP 三环图标。
  - 简化 `THIRD_PARTY_LICENSES.txt` 仅保留「许可全文」与「补充组件」；更新「关于 LinkMirror」核心功能文案（移除已下线的 `Tailscale 专网` 描述，补齐 `Sui/Shizuku`、纯 `Root`、双向 `Opus` 对讲、独立 `SMB/SFTP/FTP/FTPS/WebDAV`、压缩包编辑、`.lmab`、eBPF 与原生 `SKILL.md` 脚本）。
- **彻底修复远程对讲 / 虚拟麦 / 发音频自动断开与音频来源重置**：
  - `MicServer` 复用 `FakeContext`（补齐 `getAttributionSource()`），修复 Android 12+ `uid=2000` `AudioFlinger EX_SECURITY` 拒接并在初始化失败时透传真实异常。
  - `MicUplinkEngine` 对讲改为随 `rootUsable` 复用 `uid=0` 守护进程，修复 `su -c` 内 `trap '' HUP` 截断与 PCM 回退误走 v1 分帧；将 `pkill -9 -f`（`toybox 0.8.15` 自杀返回 `137` 切断 `adbd` 会话）与 Android 11 `tr` 空转统一替换为 `grep -al` 精准清理（同步覆盖 `RemoteAudioEngine` 与 `ScrcpyManager.destroy()`），并支持确定性 `'E'` 拒接快速失败。
  - `ScrcpyManager` 初始化改为加载持久化的远程音频来源偏好，修复新连设备重置为「仅系统」，并将音频来源改为单行三等宽胶囊。

## v2.7.18（2027-01-01）

- **「常驻端口」归口与纯 Root 档补强（主推免端口）**：
  - 将「常驻端口」从设置页移入「ADB / 无线配对」弹窗内分组，并调整特权通道推荐优先级为 `Sui > Shizuku > ADB > Root`（`McpGovernanceCard` 动态展示推荐角标）。
  - 新增 `LocalRootBackend` 与 `ProcessDuplexSession`，统一纯 Root 档的文件流式读写、应用管理、Logcat、双向管道 `UiServer` 与 `ViewHook` 探测（不静默跨档弹 `su`）。
- **增强「SKILL.md 约束与脚本」与内置 Python 原生化**：
  - 复用自研 `CrystalCodeEditor` / `CodeSyntaxEngine` 新增 Markdown 渲染预览、YAML Frontmatter 与围栏代码块高亮、脚本只读预览（`readOnly`）、双指自由缩放、软换行自适应行数、可选自动换行（同步编辑器偏好）及全屏展开；修复「运行技能脚本」弹窗底部空白。
  - 新增 `McpSkillNativeHandlers`，将 3 个内置 `.py` 脚本（`precheck_text.py` / `log_digest.py` / `filter_summary.py`）原生化进 `:mcp` 进程（`runtime="native"`，RikkaHub 等客户端零 `python3` 依赖开箱即用）；修复 `McpSkillRunner` 中 `SSH` 临时目录硬编码（改用 `${TMPDIR:-/tmp}`），外部 `.py`/`.js` 探测 Termux 并在缺失时返回明确 `runtime_unavailable`。
- **大文件分发迁至 GitHub Release + Cloudflare 边缘缓存**：
  - 文档站大文件统一发布至公开仓 `yesweitao/linkmirror-docs` GitHub Releases，新增 `assets-manifest.json` 与 `tools/docs_release_assets.sh`，配合 Cloudflare Worker（`s-maxage=86400`、`Range` 透传、D1 下载计数）提供双源加速。

- **集成 Shizuku / Sui Binder IPC 本机特权执行层（三期全闭环）**：
  - 接入 `dev.rikka.shizuku:api/provider:13.1.5` 与独立 AIDL `UserService`（仅主进程绑定 `ShizukuProvider`，`:mcp` 守护不重复绑定；显式选择 `SHIZUKU`/`SUI` 且 Binder 在线时跳过不必要的 `5555/5556` 环回升阶，绝不静默弹 `su`）。
  - 统一经 `LocalPrivilegedExecutor` 接管本机文件、应用管理、Logcat（零转义 `execStream`）、归档回写、代码编辑器、图片预览、MCP（`LOCAL`）与本机布局检查器。
  - 支持双向管道 `execDuplex` 拉起常驻 `q.UiServer`（热态 `4ms`）、流式 `openArgvStream` 截屏（无 Binder 1MB 截断）与 `installPackageStream` 流式安装（零 `/data/local/tmp` 残留），并在特权进程内直调 `IPackageManager` / `IActivityManager` / `IPermissionManager` 加速包列表、强停与 `WRITE_SECURE_SETTINGS` 自动补授。
- **新增纯 Kotlin 高性能压缩包查看器、图片预览与解压/删除提速**：
  - 零新增依赖实现 `ZIP`/`TAR`/`TAR.GZ` 分段读取（`SeekableByteSource` + LRU 缓存）与包内预览；支持通过代码编辑器原地原子重写压缩包内文本文件；文件管理器与压缩包统一集成可缩放 `ImagePreviewDialog`。
  - 解压与提取新增 **「创建同名子文件夹」** 选项，优化为 128KB 复用缓冲、`LOCAL` 原生 `ZipFile` 快路径与词法 Zip Slip 校验；删除优化为 `Files.walkFileTree` + 分批 `rm -rf --` + WebDAV 4 并发。
- **增强展开双栏文件管理器焦点手势返回并修复右栏空态重叠与系统目录访问**：
  - 展开双栏文件卡片时，系统返回键与栏内右滑手势（`>=64.dp`）仅作用于当前焦点栏，退至根目录时收起卡片，并补充 `1.dp` 微晶焦点框。
  - 修复文件窗格加载态、未连接态与空目录提示在同一 `Box` 内双层叠绘导致的文字重叠，并将系统目录列举、深度搜索及受限文件读取统一迁至 `LocalPrivilegedExecutor`（Shizuku/Sui/ADB/Root 全模式可用，文件读取优先流式管道避免 512KB Binder 截断）。
- **补齐本机/系统根目录「修改权限 (chmod)」、Scoped Storage 浏览与 Shizuku/覆盖安装修复**：
  - 长按菜单「修改权限」调整为对 `LOCAL`（系统根目录/本机存储）、`ADB`、`SFTP` 生效（不再对不支持的 `REMOTE_FS` 误显）；弹窗支持读取并预填当前权限位（含 `suid`/`sgid`/`sticky`）及八进制格式校验，`LOCAL` 优先 `Os.chmod` 后回退特权通道，`LOCAL`/`ADB` 均透出真实失败原因。
  - `loadLocal` 对 `Android/data`、`Android/obb` 与空返回目录自动走 `openArgvStream` 流式 `ls`（无 512KB 上限），统一单引号转义并展示真实读取错误（不再统一误显「当前目录为空」）。
  - 收口 `Shizuku/Sui` 冷启动竞态避免误抢 `127.0.0.1:5555`（覆盖 `App`、`PackageReplacedReceiver`、开机自愈、`LogcatSessionManager`、`.apks` 安装、`pair_wifi` 与 MCP 作用域选择弹窗），并修复远程覆盖安装 LinkMirror 自身重启断连误报失败与 `59%` 进度停滞。

## v2.7.11（2026-12-31）

- **修复 USB 有线投屏卡顿与吞吐锁死（优先走本地 `TCP:27600` 绕开 PTY）**：
  - 部分 Android 14 机型 `adbd`（`CMD_CNXN` 未声明 `features=` 时）仍为 `exec:` 分配 `/dev/pts/N`，`n_tty_write` 会将 `22KB` 视频写入切碎成 `~1.87KB/包` 的 `A_WRTE`，叠加 USB 逐包 `A_OKAY` 异步往返将吞吐压死在 `~5 Mbps`，引发 `612~1,836ms` 发送阻塞与 `q_cleared=7~56` 大量丢帧。
  - `ScrcpyManager` 现令 USB 链路优先直连 `ScreenServer` 本地 `127.0.0.1:27600`（`openTcpStream(27600)`，`exec:` 仅作回落）并补齐取消/世代守卫；实测 `1088×2432@60fps / 16Mbps + 音频` 建连 `7ms`、`峰值flush` 由 `1,836ms` 降至 `7~10ms`、10s 吞吐最高 `35.2MB`、`q_cleared` 与 `discardFps` 均归零（同时保留 USB 零 `future-timestamp` 红线）。
- **修复 USB OTG 拔线后 CPU 100% 空转与 USB FD 泄漏**：
  - `UsbAdbTransport` 的 `UsbBulkInReader` 在拔线 `usbdevfs` 返回 `POLLERR/POLLHUP` 时，`requestWait(500ms)` 会 0ms 返回 `null`；现新增连续快速 `null`（3 次 `<50ms`）与快速超时（5 次 `<20ms`）熔断退出并自动调用 `close()` 释放句柄，fallback `bulkTransfer` 同步补齐连续 5 次快速失败熔断；`close()` 改用 `AtomicBoolean` 幂等保护。
  - `AdbConnection` 接收线程退场 `finally` 与 `AdbSessionManager.handleDeviceDisconnected()` 补齐 `transport/connection/fastbootDriver.close()`，`connectToUsbDevice()` 补齐挂起句柄跟踪与建链中途拔线中断检查，根除 `/dev/bus/usb` FD 残留。
- **修复 Fastboot 原生驱动与授权体验（首次真机全只读与重启闭环验收）**：
  - `FastbootDriver.downloadStream()` 改为 Linux `usbfs` `16KB` 分片循环写完（修复短写丢字节与 `bulkSent == 0` 死循环隐患），等待 `DATA` 握手期间容忍 `INFO/TEXT` 帧；全局补齐 `TEXT` 4 字节前缀；`close()` 修正为先 `releaseInterface` 再 `connection.close()` 并加幂等保护。
  - `UsbDeviceManager.requestPermission()` 超时放宽至 `30s` 并在超时前复查 `hasPermission()`，兼容系统双弹窗确认避免误报授权被拒绝。
  - `McpAdbGateway.fastboot()` 切换至 `driver.executeLine(command)`，完整支持 `devices`、`reboot` 断电容错与高危分区守卫。
- **被控端 `lm_server.jar` 推送加速与 USB 低延迟收紧**：
  - `RemoteTouchEngine.pushServerJar()` 与 `RemoteUiEngine` 复用 gzip 压缩推送 + 单次原子解包与 SHA-256 校验（失败自动回退直推），精简被控端纯诊断日志文本（`lm_server.jar` 原始体积降至 `230,128 B`，实际推送约 `119.5 KB`，`-48.1%`）。
  - `ScrcpyManager` USB 追帧水箱阈值由 `800ms` 收紧至 `250ms`（保底 `384KB * burstScale`）。
- **Android 9–11 无线配对兼容性确认**：
  - 经 Android 11（API 30）真机应用进程实测，系统 `com.android.org.conscrypt.Conscrypt.exportKeyingMaterial` 处于 `hiddenapi blacklist` 无法通过常规反射调用，故继续保留内置 `Conscrypt 2.7.0`（`11.02 MiB`）以确保 Android 9–11 客户端发起无线配对 100% 可用。

## v2.7.10（2026-12-30）

- **安装包与被控端显著瘦身（`18.08 MB → 11.55 MB`，`-36.1%`）**：
  - 剔除 `smbj` 传递引入的无用 BouncyCastle PQC/x509 属性表资源（`org/bouncycastle/**`，`-1.23 MB`）；保留 `META-INF/services/**` 与 `org/conscrypt/conscrypt.properties`。
  - 开启 `packaging.dex.useLegacyPackaging = true` 压缩 `classes.dex`（`-5.28 MB`），原生 `.so` 仍保持 16KB 页对齐与 `LMSEAL2` 全量封条校验。
  - `StrCodec` 三端同步升级为种子派生 16B XOR + 64 字符洗牌 Base64 over UTF-8，主 `classes.dex` 字符串数据下降 `559,522 B`（`-30.5%`），`assets/lm_server.jar` 原始体积由 `279,108 B` 降至 `235,972 B`（`-43,136 B` / `-15.5%`）。
- **被控端 `lm_server.jar` 去重与调试日志开关（默认关闭）**：
  - 新增 `ServerUtils` 统一收口 `bypassHiddenApiRestrictions`、`getSystemContext` 与 `applyLocalImePolicy` 等重复工具方法，并移除 `UiServer` 未使用的 `--all-displays` 分支；`ServerUtils.java` / `UiServer.java` 排除出主 APK 源码集。
  - 设置页「诊断快照」新增 **「被控端调试日志」** 开关（默认关闭，重连生效）；关闭时不创建 `/data/local/tmp/lm_*.log` 并静默 `System.err`（不影响协议通道），跳过定期日志裁剪与错误尾读；开启后按原有 `lm_*.log` 落盘排障。
- **社区与文档体验**：
  - 客户端「关于 LinkMirror」弹窗与文档站（中英文首页、反馈页及全局页脚）新增 **Telegram 群组** 入口；优化文档站移动端首页（`≤600px`）下载按钮与部署中继按钮样式与对称排版。

## v2.7.9（2026-12-30）

- **双栏文件桥新增独立远程存储协议（SMB / SFTP / FTP / FTPS / WebDAV）**：
  - 数据源弹层新增 **「添加」** 与 **「独立远程存储」** 分组，支持 **SMB（SMB2/SMB3）**、**SFTP**（复用 JSch 与 SSH 配置库）、**FTP**、**FTPS（显式/隐式 TLS）** 与 **WebDAV（HTTP/HTTPS，Basic+Digest 认证与允许自签名证书开关）**。
  - 配置弹窗固定底部「测试连接」按钮与即时状态反馈；统一接入 `PaneSourceKind.REMOTE_FS`，支持目录浏览、上传/下载、新建/重命名/删除、文本在线编辑及双栏跨端内存中继传输；`WebDAV` 采用纯 Kotlin HTTP/1.1 `Socket`/`SSLSocket` 客户端支持 `PROPFIND`/`MKCOL`/`MOVE`/`COPY`，`FTPS` 数据通道 TLS 握手位于 `125`/`150` 应答后避免死锁。
  - 独立远程存储密码经 `SecretStore`（`AES-256-GCM`）加密落盘，并完整纳入全局备份（`GlobalBackupManager` 导出时解为可移植载荷并在外层 `LMENC3` 加密备份内保护，导入时重新加密落盘并热重载客户端池）。
- **双端应用管理全量备份恢复、保留数据卸载与批量清除数据**：
  - 单选与批量卸载新增可选 **「保留数据」**（`-k`）；多选模式为 **本机与远程应用** 均新增带二次确认的 **「批量清除数据」**。
  - 新增 Root **应用全量备份 / 全量恢复**（`.lmab` 格式，支持本机/远程单选与批量及跨设备选择恢复）；使用 `su -mm -c` 逃逸隔离挂载命名空间，恢复时保留数据目录根 inode、修正 `cache`/`code_cache` `2771` 权限并递归恢复 `chcon -hR` MLS 上下文。
  - 修正「全量恢复」刷新按钮与输入框 `44.dp` 居中对齐，以及 `SoftCircleIconButton` 透明禁用态底色异常。

## v2.7.8（2026-12-30）

- **远程画面展开稳定性与顶部药丸玻璃态根治**：
  - 展开/还原改为单帧原子切换顶栏与 `ScrcpyExpandedToolbar`，并让顶部悬浮药丸在纯背景区直接启用 `GraphicsLayer` 模糊、不再在展开瞬间强切 `TextureView`——展开/还原全程走 120Hz `SurfaceView(BLAST)` 直通，彻底根治 Android 16 `Pipeline=Skia (Vulkan)` 下复用旧尺寸 `TextureLayer` 导致画面挂在左上角以及关闭剪贴板后工具条变实底。
  - `MirrorResetZoomPill` 与弹窗/菜单/布局检查器仍按需原地热切 `TextureView`，兼顾流畅与全站液态玻璃模糊；补齐 `syncChildBounds` 与 `invalidateOutline()`。
- **终端控制台稳定性、卡片对齐、字号记忆与块/框线精确渲染**：
  - 补齐 `DEC Mode 2026` 同步输出、`CSI 2J/3J` 与 `?1048` 修正、`SIGWINCH` 重绘冻结窗口，并在主屏仅高度变化时跳过 `SIGWINCH`；修复 `SSH`/`ADB`/`LocalPTY` 去重与 `32KB` SSH 读缓冲，彻底解决全屏展开/收起及弹出输入法导致 CLI 会话整页重载滚动。
  - 分栏终端外卡与底部文件卡片严格对齐（`metrics.pageHorizontalPadding`），内框全宽贴合外卡并保留圆角，文字留 `4.dp` 安全边距；全屏保持同字符列宽（`pageHorizontalPadding + 4.dp`），维持零重载。
  - 新增终端字号持久化（`key_terminal_font_size_sp`，`7f..20f`），在 `AndroidView.factory` 挂载前恢复，修复展开文件卡片后字号重置。
  - Unicode 块元素与制表框线（`0x2500..0x259F`）改为精确 1-cell 槽位绘制，并对 `░/▒/▓` 灰块像素边界取整，消除回退字体偏宽导致额度进度条右偏及 `0.5px` 叠色竖纹；快捷键管理弹窗改为自适应高度去除多余底部留白。

## v2.7.7（2026-12-29）

- **远程渲染默认 `SurfaceView` + 弹层热切 `TextureView` 与多场景返前台黑屏根治**：
  - 默认渲染引擎回归零拷贝 `SurfaceView`；打开弹窗、底部弹层、下拉菜单或布局检查器期间原地热切预热 `TextureView`（`DualMainCanvasHost` + `swapRenderSurfaceInPlace`），兼顾闲置高性能与全站纯进程内 `GraphicsLayer` 液态玻璃模糊效果。
  - 移除远程页面底部导航栏与侧轨不必要的实底拦截，切至远程页仍保持通透液态玻璃。
  - 修复任意页面（连接/终端/MCP/设置/远程）切后台返前台黑屏问题：隔离备用 `TextureView` 防止污染 `MainTextureHolder`，切换/滑屏期间保活 `SurfaceView`，并在 `setSurface()` 中回放缓存 `SPS/PPS/IDR` 秒填首帧及补发 `650ms` 兜底重试。
- **独立虚拟屏关键缺陷修复（`ScreenServer` + `ScrcpyManager`）**：
  - 跳过无参数变化的 `cmd=12` 空热重建（回发 `LMRB#<gen>` + 触发重绘与强制 IDR），彻底根治静态低帧率应用（如「系统设置」）在独立虚拟屏上永久 `累计帧=0` 黑屏问题。
  - 新增 `cmd=11` / `cmd=13` 未就绪暂存队列并在 `LMVD` 握手后自动补发；新增 `injectSyncFrameForce()` 保障静态应用激活必出首帧 IDR；补齐 `isSecondaryDisplaySupported()` 与 `VirtualDisplayScaler.retargetOnGlThread()` 错误日志。
  - 切出虚拟屏同步清理残留状态并防止自身包（`com.linkmirror.app`）在回切虚拟屏时误接管自套娃；`fetchVirtualDisplayApps()` 超时提至 `12s` 并支持失败重试。
- **后台系统小窗体验修复与静谧微晶 UI 全站打磨**：
  - 支持从**全部五个页面**切后台自动触发小窗（取消仅限远程页限制），同时补强 `!hasWindowFocus()` 与 `isDeviceLocked` 判定避免下拉通知栏或系统弹窗误触；`bindFloatingMirrorSurface()` 回放缓存关键帧并补发重绘，消除非远程页切后台小窗「无图像/等待」。
  - 修复后台小窗顶部「`...`」及各锚点弹出菜单二次点击因 `ACTION_OUTSIDE` 抢先清态导致立即重开的问题；顶部药丸栏无跨窗模糊源时改为轻透磨砂玻璃底色（日 `0.76→0.68` / 夜 `0.72→0.80`）。
  - 统一 `PRIMARY` 主按钮（轻透微晶天蓝玻璃）、`DANGER` 危险按钮（轻透淡红/绯红玻璃）、`ModernMiniSwitch` 开启态轨道（半透柔蓝）、`CrystalMiniActionButton` 激活态（「拾取 / 添加 / 循环」），以及「发音频 / 解锁」控制条玻璃质感；保留原始底部导航栏透镜样式。
  - 精简远程待机空状态（仅保留矢量图标 + 「开启画面」按钮）；连接页移除 `"ADB 设备"` 标题与数量气泡，保留对称等距四按钮（`无线配对 / 快速直连 / 扫码直连 / 添加`）。
  - 中继服务参数改为显式手动保存（`RelayConfigDraft` 隔离草稿，改动后底栏显示「放弃更改 / 保存」）；单行 `CrystalTextField` 占位提示强制单行省略并缩短中继 URL/Key 占位文案。

---

## v2.7.6（2026-12-28）

- **多方案通用屏幕解锁（手势预录制 / 四档调速 / 九宫格自动校准 / PIN 与密码）**：
  - 新增 **预录制解锁手势**（`UnlockGesture.kt` / `GestureRecordDialog`）：通过 `getevent -t` 流式采集真实锁屏手势并自动识别多笔画间隔，数据经 `SecretStore`（`AES-256-GCM`）加密存储，删除设备配置时同步清理（不记录日志坐标）。
  - 新增 **四档解锁速度**：**稳健（`0.75x`）/ 标准（`1.0x`）/ 快速（`1.6x`，默认）/ 极速（`2.5x`）**，高倍速自动启用保留拐点的共线抽稀算法；跨公网中继链路（`RELAY:`）自动走单条 `input motionevent` 批处理回放。
  - 修复 **ColorOS / Android 14**（如一加 11）`mAodShowing=true` 误判与上滑唤起密码盘逻辑，同步适配 **Android 17** 顶层 `isKeyguardShowing` 锁屏检测。
  - **九宫格图案解锁**：统一 `PatternLockGeometry` 叠加层与注入几何真源，新增每设备实测校准缓存（`uia_dump` 自动解析与一键重置）、闭环校验及连续失败 2 次熔断保护；新增 **PIN / 密码一键解锁**（`CredentialUnlockDialog`，纯数字走 `KEYCODE_0..9`），「远程」页与「后台系统小窗」统一按「手势 → 图案 → 密码」优先级执行。
- **终端智能链接跳转、路径定位与备用屏复制修复**：
  - 支持轻点 `http://` / `https://` 链接与 `OSC 8` 终端超链接（自动裁除紧邻中文字符边界），弹窗确认后跳转系统浏览器。
  - 支持轻点绝对路径与 `~/`、`./`、`../` 相对路径（自动拼接折行跨行输出），弹窗确认后按本地/远端路由至双栏文件桥 `locatePath()`（目录直进、文件进父目录并滚动高亮、缺失回退最近父目录）；选区悬浮菜单同步增加「打开链接 / 定位路径」。
  - 统一主屏与备用屏（Alt-Screen）的滚动偏移与历史行计算，并为选区读取加锁、切屏重置选区，彻底修复 Antigravity CLI 注销/重登录等 TUI 界面下无法复制文本和点击跳转的问题。

---

## v2.7.5（2026-12-28）

- **加固虚拟屏下导航栏 / 侧轨 / 浮条的 `GraphicsLayer` 模糊兜底**：
  - `UnifiedBottomNavBar`、`UnifiedSideNavRail` 与 `CrystalFloatingSnackbar` 仅在 `backdrop.hasRecordedFrame == true` 时使用通透液态玻璃填充；首帧或虚拟屏切换尚未完成录制时自动回退高密雾面 / 实色底，杜绝低 `glassTint` 设置下透出未模糊锐利正文。
  - `LiquidGlassBarBackdropLayer` 开启 `drawCanvasBase = true`，`CrystalGraphicsBackdropSlice` 在 `positionInWindow()` 位移变化时递增 `originTick` 强制重绘采样切片，避免尺寸不变但位置变化时的滞后穿底。
  - `buildLiquidGlassBackdropEffect` 对 API 33+ AGSL `RuntimeShader` 创建施加 `runCatching` 保护并自动回退纯 `RenderEffect` 模糊；底栏与侧轨基准模糊半径由 `16dp` 提至 `20dp`（`tint=0` 时保底 `13dp`）；`crystalBackdropSource` 仅在首次录制后写入 `hasRecordedFrame`，消除每帧冗余状态写入。

---

## v2.7.4（2026-12-27）

- **虚拟屏全面适配 `GraphicsLayer` 液态玻璃**：
  - **远程主界面虚拟桌面与多任务**（`VirtualDisplayViewportOverlay`）：底图升级为 `frostedCanvas` 极光雾底，顶部改为 `CrystalStickyBarHost` 浮动玻璃胶囊栏（滚动应用网格时瓷砖实时穿底模糊与折射），全部应用瓷砖、任务卡、物理屏任务行与快捷胶囊接入分级 `iosGlassRim` 双层棱线玻璃；同步对齐 `VirtualDisplayFlowControlCard` 玻璃层次与同心圆角。
  - **后台小窗虚拟桌面与多任务**（`SystemFloatingWindowManager`）：新增 `vdispGlassView`（`NativeGlassBitmapView`），在宿主前台时经 `InProcessBackdropBridge` 实时模糊宿主页面，跨应用或 API 28–30 自动切换 1/4 分辨率极光雾底（`getFrostedAuroraBitmap`），全面替换原有不透明色块为 `createNativeLiquidGlassDrawable` 玻璃瓷砖与搜索胶囊。
- **后台小窗工具栏与下拉菜单光学特征显著强化**：
  - 新增 `resolveFloatingBarGlassAlphas`（暗 `0.32/0.40f`、亮 `0.36/0.30f`）与 `resolveFloatingPopupGlassAlphas`（暗 `0.36/0.44f`、亮 `0.42/0.34f`），搭配 `createNativeLiquidGlassDrawable(..., softSheen = true)` 轻薄顶缘光泽，彻底消除高面菜单整面乳白/灰雾；暗色底调整为深冷石板灰，收紧模糊并增强 AGSL 边缘折射与色散（`BAR 10dp/20dp/-26dp`、`POPUP 11dp/24dp/-30dp`、`chroma 0.20`）。
  - 独立下拉菜单（`⋯` 等）补充 `InProcessBackdropBridge` 宿主实时模糊回退并引入视频覆盖率 `>=60%` 判定，修复贴边菜单半侧被 `baseColor` 铺平的问题，在日间与夜间模式下均清晰呈现实时折射与高光棱线。

---

## v2.7.3（2026-12-27）

- **原生浮层 `GraphicsLayer` 液态玻璃全量闭环**：
  - 新增 `InProcessBackdropBridge`（`InProcessBackdropSamplerHost`）与共用 `NativeGlassBitmapView`：仅在宿主 `ON_RESUME` 且存在活跃浮层请求时按目标矩形 1/2 分辨率裁切 `backdropState.layer`（零系统跨窗模糊、零 UI `PixelCopy`），切离前台或注销即刻清空回收位图，杜绝跨应用残影。
  - **布局分析悬浮球 & 后台小窗最小化悬浮球**（`FloatingOrbCoordinator`）：启用 `FLAG_HARDWARE_ACCELERATED`，升级 `createNativeLiquidGlassDrawable`（Fresnel + API 33+ AGSL 高光描边）并实时折射宿主页面。
  - **本机布局分析半屏信息栏 & 「退出分析」胶囊**（`LocalLayoutInspectorOverlay`）：抓取时同步获取 1/2 分辨率冻结底图并经 `RenderEffect` + G2 AGSL 折射渲染，拖动收起/半屏/全屏档位零重抓；修复 `LiquidSpecularRimDrawable` 在 `bottomCornersZero` 面板底部误画圆角高光弧线的问题（改用缓存 `Path.addRoundRect`）。
  - **后台系统浮窗顶部工具栏**（`FloatingGlassBackdropController`）：重叠实时视频区维持 1/2 分辨率 `TextureView.draw` + `RenderEffect`；非重叠正常态（`topDockReservePx > 0`）且宿主在前台时经 `InProcessBackdropBridge` 实时模糊宿主页面；独立弹出菜单与非视频跨应用区域保持清晰实色/视频切片。
- **规范与文档基线覆盖式更新**：同步覆盖式更新微晶主题技能规范、架构基线与后台小窗/布局分析功能文档，彻底清理旧版跨窗模糊与 `softShadow` 残留表述。

---

## v2.7.2（2026-12-27）

- **纯进程内 `GraphicsLayer` 液态玻璃引擎重构（零系统跨窗模糊 / 零 UI `PixelCopy`）**：
  - 统一构建 `CrystalOverlayHost`、`CrystalStickyBarHost` 与 1/2 分辨率降采样 `CrystalGraphicsBackdropSlice`（API 31+ `RenderEffect` + API 33+ G2 连续圆角 AGSL 透镜折射），彻底移除 `isCrossWindowBlurEnabled`、`FLAG_BLUR_BEHIND`、`setBackgroundBlurRadius` 与 UI `PixelCopy`，在 ColorOS 与 AOSP GSI 上渲染完全一致；API 28–30 及非视频跨应用区域回退纯净日间/夜间实色底。
  - 全量覆盖底栏/侧轨、弹窗与嵌套弹窗级联模糊、底部弹层、下拉菜单、代码编辑器选区浮条，以及连接页状态胶囊栏与 MCP 页顶部分组胶囊栏。
- **浮层交互与返回栈修复**：
  - 修复画面旋转、抓包参数等二级菜单点不开及多层弹层销毁重置状态问题；使用 `changedToUpIgnoreConsumed()` 恢复外部遮罩点击关闭，按栈顶 `key(entry.id)` 抢占 `BackHandler` 保证返回优先级高于全屏模态页。
- **远程画面与后台系统浮窗实时视频模糊**：
  - API 31+ 默认使用 `TextureView`（对旧版默认落盘做一次性自动迁移，后续手动切回 `SurfaceView` 仍严格尊重），使远程主界面导航栏、布局检查器（`LayoutInspectorSheet`）、折叠拾取条（`CollapsedInspectorBar`）、全屏展开工具条（`ScrcpyExpandedToolbar`）与 `1.0x 复位` 胶囊均实时模糊远程视频；精修展开工具条对比度与全屏视口裁剪。
  - 后台系统浮窗新增 `FloatingGlassBackdropController`：同窗覆层（顶部胶囊 / 独立关闭钮 / 提示条）重叠实时视频时使用 1/2 分辨率 `TextureView.draw` + `RenderEffect`；独立 `TYPE_APPLICATION_OVERLAY` 弹层仅在重叠视频区时以 ~15fps `TextureView.getBitmap(w/2, h/2)` + `RenderEffect` 渲染模糊衬底，非视频区与跨应用区域保持纯净实色底。

---

## v2.7.1（2026-12-27）

- **修复跨窗模糊设备下拉菜单与浮层严重偏移（含自动旋转）**：
  - 根因：`CrystalGlassPopup` 在系统启用跨窗模糊（`isCrossWindowBlurEnabled=true`）的 Dialog 分支内误加 `fillMaxSize()`，导致 `DialogLayout` 按整屏尺寸覆盖 `window.setLayout` 并被 `WindowManager` 顶至左上角；同时 `configureGlassPopupWindow` 缺少 `FLAG_LAYOUT_IN_SCREEN`、`fitInsetsTypes/fitInsetsSides=0` 与 `LAYOUT_IN_DISPLAY_CUTOUT_MODE_ALWAYS`，引发状态栏/导航栏/刘海坐标偏移。
  - 修复：移除 `fillMaxSize()` 并清零 `decorView` padding/elevation，补齐绝对屏幕坐标与刘海安全区窗口参数；按 `(orientation, screenWidthDp, screenHeightDp)` 自动失效重测，支持屏幕自动旋转期间实时锚定；所有 `LmDropdownMenu`/`DropdownMenu`（设备卡片菜单、终端菜单、文件长按菜单与代码编辑器选区浮条）统一按 `WindowInsets.safeDrawing` 避让系统安全区；同步加固系统浮窗弹出菜单窗口参数。
  - 覆盖验证：竖屏、横屏 90°/270°、旋转过程中实时重定位以及无跨窗模糊设备回退链路均准确对齐且零崩溃。

---

## v2.7.0（2026-12-27）

- **Liquid Glass（液态玻璃）视觉系统全面重构**：
  - 全量重塑主题令牌、弹窗（Alert / Floating Sheet / Dropdown）、卡片、开关与滑块，对齐柔和静谧微晶天蓝（日间 `#0A78C8` / 夜间 `#4CC9F5`）与纯净中性灰阶按钮层级，移除老式多层阴影与 `elevation`，清理近 200 枚冗余令牌。
  - 新增全局「通透 ↔ 染色」实时滑块（设置 → 外观主题 → 液态玻璃），并重构 `CrystalGlassSlider` 与方案 A 珍珠折射胶囊开关（按下升起为透明折射透镜并带橡皮筋过冲与触觉反馈）。
  - 升级光学材质链路：G2 连续超椭圆 `LENS_REFRACTION_AGSL` 透镜折射、低粉感色调均光矩阵、单遍双层 `0.5dp` 锐利棱线（`iosGlassRim`）；新增多层离屏底图快照合成（不透明画布预填 → 主窗口 → 活跃视频层 → 下层父级弹窗），在禁用跨窗模糊设备上同样呈现真液态玻璃折射与高光棱边，杜绝弹窗/嵌套弹层/下拉菜单透明穿底。
  - 全面适配系统浮窗、折叠浮球、无线配对助手、布局检查器与任务悬浮岛的硬件加速液态玻璃材质与窄胶囊防截断布局；修复软件画布不支持 `RuntimeShader` 导致的闪退。
- **工作区体验与稳定性修复**：
  - 终端全屏展开铺满视口并保留与系统状态栏无缝融色的顶部工具栏及底部快捷键栏；文件/应用/日志卡片全屏展开自动避让状态栏；代码编辑器、选区浮层与文件工具栏全面接入液态玻璃材质；连接页与 MCP 页吸顶栏改为高密雾面兄弟覆盖层，消除文字穿底。
  - 修复远程推流态下横向拖动功能栏及翻页导致的黑/白屏闪烁；`SurfaceView` 稳态门控仅按几何偏移判断。
  - 调整后台小窗触发逻辑：仅在客户端真正切入后台（经 350ms 防抖核验窗口不可见、非分屏/小窗/PiP 且亮屏未锁屏）时才自动挂起，杜绝下拉通知栏或系统小窗误触发。
- **底部导航切换 RenderThread 性能优化**：
  - 切页过渡期冻结整屏 `crystalBackdropSource` 离屏重录（保留上一帧模糊纹理不断层）；底栏 `LiquidGlassBarBackdropLayer` 改为 **1/2 分辨率**降采样运行模糊与 AGSL 折射（像素量降至 1/4）；仅在稳态停留在推流中远程页时释放背景采样消费方；静态卡片/按钮 `iosGlassRim` 对角高光改用缓存线性渐变。
  - 实测 15 次连续快速切页下 `RenderThread` CPU 耗时下降约 **23%–26%**，GPU 可回收内存下降约 **70%**，日/夜双态视觉过渡均匀无断层。

---

## v2.6.12（2026-12-26）

- **新增独立 eBPF SSL/TLS 明文抓包工作区**：
  - 免证书架构：eCapture `v2.12.2` 按需下载/导入管理 + 内置 `12 KB` 零 BTF 纯 eBPF `liblm_keylog.so` 微引擎，兼容 Android 11–16 Scudo/TBI 指针标签剥离，支持 APK 内嵌未压缩 `.so`（如 Chromium）免解压直扫与按 UID 全子进程覆盖。
  - **纯 Kotlin 端内实时解密与 Wireshark DSB**：内置 TLS 1.3 / 1.2（AES-GCM / ChaCha20-Poly1305）解密引擎、HTTP/1.1 & HTTP/2（完整 HPACK 静态/动态表与 Huffman）重组及 `.pcapng` Decryption Secrets Block（`"TLSK"`）自动导出。
  - **ELF 偏移持久缓存与极速响应**：按路径/基偏移/体积/mtime 缓存偏移（二次启动 `<5ms`），启动同步等待探针就绪；响应头到达即推送卡片并提升突发排空吞吐（`4096×4` / `40ms`）。
- **媒体流式抓取、预览与相册导出**：
  - 新增磁盘流式缓存与 `HTTP 206 Range` 自动区间拼接，绕开内存 Base64 限制；支持带原请求头直链下载、HLS（M3U8 / 标准 AES-128 / Master Playlist / fMP4）、主流平台分片适配（含 YouTube UMP 与音视频合流/Opus→AAC 兜底）以及原生缩略图、`VideoView` 播放预览和 `MediaStore` 相册导出。
  - 增加容器魔数完整性校验，区分可播放视频与缺头稀疏分片/加密流，避免误存不可播文件；支持短可读标题提取。
- **抓包调试体验、极简宽视野 UI 与 MCP 对接**：
  - 支持 JSON / HTTP Header 语法高亮、完整 cURL 复制与批量导出、历史会话归档回放及持久化收藏夹；重构顶栏为紧凑单行，辅助操作收敛至右上角 `⋮` 微晶玻璃下拉菜单，参数独立弹窗，同屏可见卡片显著增多。
  - 新增 MCP `ebpf` 聚合工具（归属 `security` 分组，支持探测、启停、检索、cURL、媒体下载/保存相册、DSB 导出、扫描与历史/收藏管理）与内置 `ebpf-capture` `SKILL.md` 专项技能。
- **同版增补：Agent 治理、eBPF 深度解码与外部代理 UID 转发**：
  - **MCP 安全契约与协作治理**：新增保留名隔离、外部上游工具强制 `trusted=false`、`0600` 受限凭据文件、回合级生命周期清理（`POST /mcp/run-end`）；新增 `off/shizuku/sui/root/adb` 统一特权通道抽象、`linkmirror://share/*` 脱敏分享码与自动还原点回滚、任务态轻量悬浮岛、`SKILL.md` 自然语言五节草稿生命周期闭环，以及可选 Cloudflare Workers 零知识 `LMRL` 盲中继（`server/relay/cloudflare/`）。
  - **eBPF 协议与排障增强**：补齐 `deflate` 解压、`br`/`zstd` 帧识别、gRPC 5B 帧与无 schema Protobuf wire-format 解析、WebSocket 帧重组、SSE 事件拆分、标准 HAR 1.2 导出、请求 Diff 与免 CA 编辑重放、QUIC v1/v2 旁路盲区识别与按 UID 临时屏蔽 UDP 443 回落 H2，以及脱敏敏感字段扫描与自诊。
  - **局域网与专有虚拟网指定 UID 转发**：独立 `LM_MITM_FWD` NAT 链支持局域网 `DNAT` 与专有虚拟网 `10.248.x.x` SOCKS5 本地桥接（前置 `selfUid` 防回环），同步开放 UI 配置弹窗与 MCP `forward_status`/`forward_start`/`forward_stop`（支持 `package` 或 `target_uid`）自动化操控。
  - **UI 修复**：修复嵌套/兄弟叠层弹窗透明透字问题（如「配套脚本」编辑弹窗），并修正 Agent 协作卡片按钮层级反转。
  - **WebSocket 盲中继全链路打通**：新增零依赖 RFC 6455 `RelayWebSocketSocket` 适配层，`RelaySocketFactory` 支持 `ws://` / `wss://` 并保留路径与 `?room=` 参数；对齐 Cloudflare Workers `relay-room.js` 的 TAB 分隔设备列表（`0x20`）、`REGISTER_AGENT` 字段与 `UPDATE_ENDPOINT`（`0x05`），端到端加密协议开箱直连。

---

## v2.6.11（2026-12-25）

- **强化 `:mcp` 独立进程后台保活**：
  - `AdbKeepAliveService` ↔ `McpDaemonService` 建立跨进程 `BIND_AUTO_CREATE or BIND_IMPORTANT` 深绑，断连自动回调重拉与同步，并在 `syncState` / `onStartCommand` 补偿 `isSyncPending()`（不再仅靠打开 UI）。
  - 显式追踪 `McpDaemonService` 前台状态（失败 15s 重试最多 3 次）并覆写 `onTimeout` 安全停服；`wakeMainProcess()` 失败自动回退 `startService` 并记录异常日志。
  - 会话期 `bridgeToken` 持久化至私有 `filesDir/.mcp_bridge_token`（`0600`），仅在主动停服或轮换令牌时变更，消除主进程重启后 `:mcp` 与主进程失配返回 `401`。
- **零逻辑变更压制后台耗电**：
  - 伴侣待机模式与空闲长连接 `ProxyMux` 不再触发 `PARTIAL_WAKE_LOCK` / `HIGH_PERF` WifiLock（拆分 `activeDataBridgesCount` 仅对真实 ADB 数据/投屏桥接升锁）；Android 10+ 改为单 WifiLock 按需切换（串流 `FULL_LOW_LATENCY`，后台数据桥/关键态 `FULL_HIGH_PERF`），`WakeLock` 剩余 >5 分钟跳过释放重申请，`syncState` 按 `(endpoint, status, isCritical)` 去重。
  - `LanBeaconBroadcaster` 移除独立 `WakeLock` / `MulticastLock`，亮屏 3s / 息屏 20s 自适应发包并 30s 缓存网卡、端口探活与电量。
  - `McpRelayIngress` 与 `WebConsoleIngress` 改为 `ReentrantLock + Condition` 事件驱动（正常 60s 兜底、失败 `2s→5s→15s→60s` 指数退避，中继连通即时唤醒）；`WebRtcBridgeHost` SSE 重连增加 `500ms→30s` 指数退避。
- **官方域名迁移**：默认文档站、应用更新清单与 OCR 模型 CDN 地址统一切换为 `https://020892.xyz`。

---

## v2.6.10（2026-12-24）

- **终端控制台适配物理键盘与 Trime-Gboard-Pro v1.3 物理快捷键**：
  - 新增纯逻辑 `TerminalKeyEncoder` 统一编码 `Ctrl` / `Alt` / `Shift` 组合键（支持 `Ctrl+Alt` 同时生效及终端辅助栏软修饰键合并消费），剥离 `Ctrl`/`Alt` 后取基础 Unicode 并补齐字母、数字与常用标点键码回退。
  - 完整支持 `Shift+Tab`（`\x1b[Z`）、`Alt+Tab`（`\x1b\t`）、`Shift/Alt+Return`（`\x1b\r`）、`Ctrl+Return`（`\n`）、`Ctrl+Del` / `Alt+Del`、以及方向 / `Home` / `End` / `Insert` / `Delete` / `PageUp` / `PageDown` / `F1~F12`（含 `F4`）标准 xterm CSI/SS3 序列与 `DECCKM` 模式。
  - 修复跨进程 `RemoteInputConnectionImpl.performContextMenuAction` 异步恒返回 `true` 导致 `hook_ctrl_a`/`hook_ctrl_zy` 吞掉快捷键的问题：直接映射 `selectAll`（`\x01`）、`undo`（`\x1a`）、`redo`（`\x19`）、`cut`（`\x18`）、`copy`（选区复制，否则 `\x03`）与 `paste`（剪贴板粘贴）。

---

## v2.6.9（2026-12-24）

- **修复 SSH/本机终端 CLI 输入框输入中文时光标严重偏移及中英文混排漂移**：
  - 终端模拟器补齐 `CSI Ps Z`（CBT 反向制表符）与 `CSI Ps I`（CHT 正向制表符）8 列制表位跳转，解决现代 CLI 刷新状态栏后发出反向制表符被忽略、光标滞留在右列的问题。
  - 隔离 `CSI <` / `CSI =` 前缀与 `CSI ?` 私有位下的 `s` / `u` 指令，避免 Kitty keyboard protocol 查询或设置序列误触发 `DECRC` 恢复光标。
  - 覆盖或局部擦除 CJK 宽字符时连带清理孤立半格，防止残留不可见占位格。
  - 终端渲染画布改为宽窄字符分段绘制，宽字符与反色光标覆盖字符均居中绘入精确 `2 * charWidth` 槽位（零堆分配），消除回退字体步宽差异导致的中英文混排线性漂移。

---

## v2.6.8（2026-12-24）

- **ViewHook 伴侣模块升至 `v1.2.0` 与 `:mcp` 守护前台自愈（保持 v2.6.8）**：
  - 新增 `HubBootReceiver` 与 `linkToDeath` 自动重连，支持全可见窗口（Activity / Dialog / PopupWindow / 输入法 / 悬浮窗 / SystemUI）、多进程隔离及 R8 混淆 Compose 兼容遍历（`getAccessibilityNodeProvider()`）。
  - 空包名全局查询仅遍历 `resumed` 或含特殊窗口的在线进程，避免打到后台冻结进程；`McpAdbGateway` 在 `auto`/`hybrid` 模式下校验主包名与当前前台包名一致，不一致即自动回退 `UiAutomation`（指定包名查询路径保持毫秒级直达）。
  - 补齐 `MainActivity.onResume` 对 `:mcp` 守护进程的前台兜底自愈，解决后台 `startForegroundService` 受限或守护被回收后未自动拉起的问题。

- **新增客户端「版本更新」功能（自动 / 手动双模式）**：
  - 设置页新增「版本更新」入口与弹窗，直接从文档站静态清单 `downloads/version.json` 检查新版本并下载最新 APK。
  - 支持「自动」与「手动」切换：自动模式下启动时按 6 小时节流检查并在 Wi-Fi 下自动预下载、移动网络仅提醒；手动模式仅在点击检查时联网。
  - 下载过程强制 HTTPS、SHA-256 完整性校验与包名/版本号核验，并内置 DoH + SNI 直连回退以兼容 TUN Fake-IP 代理环境（如 sing-box / Clash 绕过应用）。
- **修复「文件」卡片右边栏「本机存储」无法直达切换的问题**：
  - 修复从系统根目录 `/` 点击数据源弹窗中的「本机存储（`/storage/emulated/0`）」时因复用历史路径仍停留在 `/` 的缺陷，并修正「返回手机主存储」空态按钮跳转目标。
  - 修复浏览 `/` 系统根目录时面包屑误显示为「主存储」的展示问题。
- **修复快速下滑后突然上滑的触控停顿与反向乱划问题**：
  - 单次手势全程锁定同一传输通道，移除跨信道 TCP `reset` 与 UDP `DOWN` 竞态；双向清理单/多指残留合流坐标。
  - 被控端 `TouchServer` 先校验手势活跃再更新序号，防止孤儿 `MOVE` 毒化下一手势 `DOWN`；透传控制器相对事件时间戳还原真实采样间隔并保留方向反转拐点。
- **修复设置页与 MCP 页滑到底/顶碰壁后停顿回弹异常**：
  - 为设置页与 MCP 页（竖屏及横屏双栏）统一禁用默认拉伸越界动画，与连接、终端、文件、应用页及弹窗行为一致。
- **MCP 架构升级与瘦身（保持 v2.6.8）**：
  - 拆分独立 `:mcp` 守护进程（`McpDaemonService`），独占 `:8765` 监听并提供 `/healthz` 存活探测；主进程冷启动/被杀唤醒后自动恢复中继代理并保持 `:mcp` 不断线。
  - 端侧 PP-OCRv3 模型改为远端 CDN 按需下载（`ocr-models.json` + SHA-256 校验，保留 `liblm_ocr.so` 原生引擎），安装包净瘦身约 `5.07 MB`（`14.8 MiB`）。
  - 移除内置 `termux` 沙箱桥接（内置工具精简至 17 个）及未使用的 `UI Skill` 录制回放子系统（仅保留 `SKILL.md` 约束技能与脚本）；新增事件长轮询（`device(events|wait_event)`）、脱敏回放时间线（`device(timeline|timeline_clear)`）、子动作级紧凑说明（`tool_search(describe)`）、包名白名单与受控跨设备批处理（`device(batch)`）。
  - `screen` 移除 `action="face"` 并从核心档 schema 移除 `source`。

---

## v2.6.7（2026-12-23）

- **新增独立 Xposed/LSPosed 伴侣模块 `LinkMirror ViewHook`（`lm-view-hook-1.0.0.apk`，~44KB）**：
  - 采用零外部依赖独立包 `com.linkmirror.viewhook`（不污染主包清单），支持免系统框架作用域、免重启即时生效。
  - 通过 `HookHubProvider`（`content://com.linkmirror.viewhook.hub`）+ `127.0.0.1:27606` + 目标进程 `ViewTreeBinder` 直接读取 `WindowManagerGlobal.mViews` / `ViewRootImpl`（含 Jetpack Compose `SemanticsNode` 反射支持）；`Activity.onPause` 自动返回 `app_not_resumed` 防陈旧树串台。
- **「布局分析」全面支持 Hook**：
  - 本机悬浮布局检查器与远程布局检查器工具栏新增 **`Hook`** 档位（`Hook / 无障碍 / OCR / 混合`），默认 `AUTO` 模式优先 Hook 并按需自动回退。
  - 状态栏实时显示采集源标签与耗时（如 `Xposed Hook · 节点 121 · 8ms`）。
- **桥接增强**：
  - `ViewHookBridge` 本机优先直调 `ContentProvider` Binder，远端支持 `content call` 与回环 TCP 双通道。

---

## v2.6.6（2026-12-23）

- **Hook 优先布局分析引擎（LMVH1）与自动回退**：
  - 新增 `ViewRootImpl / WindowManagerGlobal` Hook 优先采集协议 `LMVH1`，按 `Xposed/LSPosed Hook` → `Frida Hook` → `本机进程内视图树` → `UiAutomation` → `dumpsys+OCR` → `OCR` 自动回退；内置 15s 负探测缓存，无 Hook/Root 环境零额外延迟。
  - 内置 `assets/hooks/lm_view_hook.js` Frida 动态采集脚本，支持直读目标进程 `WindowManagerGlobal.mViews`，覆盖无障碍屏蔽或自绘窗口。
  - 本机与远端布局检查器默认模式切换为「智能」（Hook 优先自动兜底）。
- **MCP 布局识别提速、省 Token 与 `SKILL.md` 约束升级**：
  - `ui(dump)` 新增 `source` 参数（`auto|hook|xposed|frida|uia|a11y|ocr|hybrid`）与 `provider`、`capture_ms`、`fallback_chain`、`collapsed` 诊断字段，新增 `ui(hook_status)` 一键探测 Root / LSPosed / Frida / LMVH1 桥接状态（CLI 同步新增 `--source` 与 `hook-status`）。
  - `compact=true` 默认合并「匿名可点容器 + 单语义子节点」（保留子节点自身 bounds 确保点击精准），实测节点数与输出 token 减少约 40%~48%；配合 `since=<hash>` 增量比对可节省 90%+ 重复读屏 token。
  - 同步更新内置 `device-debug-sop` `SKILL.md`（v1.2）与服务端引导指令，强制优先 Hook 直读与增量比对。

---

## v2.6.5（2026-12-22）

- **中继远程推流流畅度修复**：
  - 修复 `ScreenServer` `CH_VIDEO` UDP 分片节拍在队列积压时叠加休眠导致的发送线程阻塞与掉帧（改为仅队列空闲时按目标帧间隔预算微平滑，积压期立即排空并保持 `LMST` 遥测同步）。
  - 优化 `FastLaneUdpEndpoint`：复用 `HMAC-SHA256` 实例并消除收包热路径零拷贝切片分配；为 `txCipher` / `txMac` / 序列号增加线程互斥，消除 `PING`/`PONG` 与视频/触控并发发送时的 AES-GCM 竞争。
- **中继本机端口转发（浏览器直访虚拟网 MCP / 内网服务）**：
  - 新增持久化本机端口转发规则（独立于 SOCKS5/HTTP 总开关，按需复用 `LMUX1` 隧道将 `10.248.0.x` 或子网端口常驻映射至 `127.0.0.1:<本地端口>`）。
  - 添加弹窗支持一键选取在线虚拟节点、端口 `8765` 自动建议本地 `18765` 并复制 `http://127.0.0.1:<端口>/mcp` 地址。
- **中继弹窗界面收敛**：
  - 将「代理与路由 (SOCKS5 / HTTP)」区域改为默认折叠的微晶内嵌卡片，折叠态单行展示监听状态、端口与转发数。

---

## v2.6.4（2026-12-22）

- **终端文本输入与草稿记忆**：
  - 终端下拉菜单新增 **「文本输入」** 弹窗（自动聚焦多行输入、支持中文 IME 与 Bracketed Paste、可选「发送后回车」）。
  - 支持未发送草稿持久化：输入中途关闭弹窗、断开/关闭终端或重启应用均保留内容，点击「发送」或「清除」后自动清空。
- **备份与恢复升级（免 Root）**：
  - 加密备份新增 **ADB 历史连接凭证（RSA 私钥与 X.509 证书）** 导出与校验恢复，恢复后立即热重载内存单例，无需重启应用即可免重新授权连接历史设备（仅直接读写目标设备系统 `/data/misc/adb/adb_keys` 时需要 Root）。
  - 修复跨设备恢复凭据丢失问题：导出时将本机 Android Keystore 绑定的 SSH 私钥/口令、中继令牌、MCP Bearer / 上游令牌与 WHIP 令牌解密后统一纳入用户口令 `AES-256-GCM` 加密外壳，导入时自动重加密入目标机 Keystore。
  - 备份覆盖新增每设备记忆投屏参数，恢复后自动刷新 ADB/SSH 列表。
  - 损坏的 ADB 凭证在写入任何偏好前拦截，避免半恢复状态。
- **投屏配置收口与中继画质优化**：
  - 移除 ADB 设备列表中的重复投屏参数，统一收口至「远程」画面设置，支持按设备记忆（删除设备即清理）与按链路自适应默认值（USB / 局域网 / P2P / 中继）。
  - 解除中继链路 P 帧 QP 硬夹钳，平滑 `CH_VIDEO` UDP 分片发包间隔（最高 40ms），提升回环 UDP 缓冲区至 512KB，并为公网 WebRTC P2P 启用三点拥塞码率上限。
  - Web 控制台移除遗留的 Tailscale 专网分类列表。
- **MCP 自动化与技能体系**：
  - 新增 `SKILL.md` 约束技能、配套脚本、`prompts` / `resources` 暴露与 5 条内置默认技能，支持手动新增、`.md/.zip` 文件导入及 GitHub 导入。
  - 强化 `device-debug-sop` v1.1，优先使用后台虚拟屏与快捷接口，减少非必要打开客户端界面。
  - 支持 OAuth 2.1 授权与虚拟屏自动闭环。
- **安装链路与包体瘦身**：
  - 修复中继 / P2P 覆盖安装等待确认超时与远端自更新看门狗问题。
  - 移除内置 `tsnet` 运行时，APK 瘦身约 5 MB。

---

## v2.6.3（2026-12-16）

- **终端与远程工作区**：统一终端设备会话标签，关闭单标签仅结束对应 Shell、不断开共享连接；重构远程控制栏、日志筛选与长按/方向键连发体验。
- **静谧微晶 2.1 界面打磨**：全站延伸磨砂玻璃材质，列表可滚动穿过导航透镜下方，修复 MCP 按钮 `RenderNode` 自引用崩溃。
- **识别引擎轻量化**：以裁剪版 NCNN + PP-OCRv3 Mobile 替代重型 OCR 库，包体进一步缩减约 2 MB；以 ZXing Core 与原生 `FaceDetector` 替代 MLKit 扫码/人脸库。
- **WebRTC 与媒体增强**：新增 TWCC / GCC / RTX / playout-delay、HEVC 轨道支持、二进制输入去重与 Unix IPC 通信。
- **SSH / PTY 加固**：增强远端 PTY 会话稳定性与异常退出恢复。

---

## v2.6.2（2026-12-14）

- **双向语音对讲**：完成低延迟双向实时语音对讲与音频链路护栏。
- **触控与推流并发**：稳定 ADB / 专网 / Relay 链路下的同时滑动触控与视频推流体验。
- **协议红线校验**：固化 5 层推流协议静态检查门禁。

---

## v2.6.1（2026-12-11）

- **画质锁定与 Web 隔离**：新增推流画质锁定开关与 Web REMB 反馈隔离，防止浏览器端弱网拉低原生主控画质。
- **免 OBS 推流**：内置 MediaMTX WHIP / WHEP 推拉流支持。
- **MCP 能力扩展**：新增外部 HTTP MCP 服务聚合与渐进式 `tool_search`，接入 Termux 沙盒桥接。

---

## v2.6.0（2026-12-04）

- **极速低延迟多维架构**：引入四通道 UDP FastLane（动态 XOR FEC `K=2..5`）、Opus/AAC 压缩音频、VSync 有界帧平滑与三点 4G/5G 拥塞自适应闭环。
- **中继服务端 v2.3.0**：专有虚拟网 `10.248.0.0/16`、同进程内置子网网关与出口节点、桌面端 `-client-proxy` 工作站入口。

---

## v2.5.0（2026-12-01）

- **横屏紧凑工作区与侧边导航轨**：手机横屏自动切换左侧微晶导航轨，连接/远程/终端/MCP/设置五页自适应双栏布局。
- **MCP 服务器上线**：支持四大接入渠道、权限作用域锁与安全审批。

---

## v2.3.x（2026-11 及更早）

- 静谧微晶 2.0/2.1 视觉体系迁移、四级弹窗规范与日夜双态主题单源化。
- 双栏零落盘文件桥（`128KB NIO Pipe`）、PTY 终端与命令宏、代码编辑器。
- 后台系统悬浮小窗、图案解锁（预设轨迹 + 九宫格准星）、USB Fastboot 刷机、全局布局分析与实时 Logcat 采集。
- Android 11+ 无线调试配对、常驻端口与开机自愈、SSH/SFTP 主机与密钥管理、AES-256-GCM 加密备份。
