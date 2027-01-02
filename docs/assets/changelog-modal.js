/* LinkMirror docs changelog modal popup (zero dependencies, zh/en aware). */
(function () {
  var DATA = {
    zh: {
      title: "版本更新记录",
      latest: "最新 v2.7.21",
      fullLabel: "查看完整更新日志 →",
      hint: "按 Esc 或点击遮罩关闭",
      closeLabel: "关闭",
      entries: [
        {
          version: "v2.7.21",
          date: "2027-01-02",
          latest: true,
          items: [
            "修复 Shizuku / Sui 自升级冷启重绑卡死（>120s 降至 ~5s）、suspend 协程取消漏放（棘轮锁定 0/0）与悬浮窗边框 <1dp 越界异常。",
            "eBPF 工作台拆分为「流量 / 诊断 / 工具」三栏；布局分析新增自动化分析与 MCP 命令预设；中继中心拆分为「设备 / 网络 / 被控 / 设置」四页签。",
            "升级 Gradle 8.14.9 + R8 9.1.57（清零 Kotlin 元数据告警），抽离 :core:common / :core:protocol / :core:transport 与 4 任务 CI，配套发布 ViewHook v1.2.2。",
          ],
        },
        {
          version: "v2.7.20",
          date: "2027-01-01",
          items: [
            "修复静谧微晶 4.0 下打开全局布局分析闪退：LocalWireframeView.glassTopBg() 动态适配 LayerDrawable 层数。",
            "修复本机无障碍模式报「当前窗口列表不可用」：回收 execDuplex 僵尸 q.UiServer 子进程，UiServer 建连探活与无 flag 回退，RemoteUiEngine 遇 windows_unavailable 自动清理重试。",
            "将 RemoteUiEngine 与 AdbSessionManager 中的 pkill -f 统一替换为 grep -al 安全清理，避免 toybox 0.8.15 自杀断链。",
          ],
        },
        {
          version: "v2.7.19",
          date: "2027-01-01",
          items: [
            "落地静谧微晶 4.0 无棱线雾面玻璃：去高亮棱线、输入框选中态去描边仅靠冰蓝柔底提亮；去除连接页 Relay 按钮与中继测试连接成功提示条描边；竖屏设置拆分 3 卡并收简 MCP 协作/技能卡。",
            "双栏文件管理换新 8 类分类矢量图（文件夹/APK 立方体/压缩包拉链盒/图片/视频/音频/代码/文本）与 MCP 三环图标，简化开源许可页并更新「关于 LinkMirror」核心功能。",
            "彻底修复远程对讲/虚拟麦/发音频断开：MicServer 复用 FakeContext 解决 uid=2000 EX_SECURITY；修复 trap HUP 与 PCM 回退 v2 分帧；以 grep -al 替代 toybox pkill -9 -f 自杀断链及 Android 11 tr 空转，并支持音频来源偏好恢复。",
          ],
        },
        {
          version: "v2.7.18",
          date: "2026-12-31",
          items: [
            "集成 Shizuku / Sui Binder IPC 本机特权执行层（三期全闭环）：独立 UserService 接管文件/应用/日志/MCP(LOCAL)/布局检查器，支持双向管道 UiServer、流式截屏与零残留流式安装，并直调系统 Binder 加速包列表、强停与权限补授。",
            "新增纯 Kotlin 压缩包查看器（ZIP/TAR/TAR.GZ 分段浏览与包内编辑回写）、通用缩放图片预览、解压创建子文件夹选项及高速删除。",
            "展开双栏文件管理器新增焦点感知手势返回，修复右栏空提示重叠、系统目录/Scoped Storage 无法浏览，并补齐本机/系统根目录「修改权限 (chmod)」与真实报错回显。",
            "收口 Shizuku/Sui 冷启竞态抢占 5555 端口（覆盖 App/自愈/Logcat/.apks/MCP 作用域）并修复远程覆盖安装 LinkMirror 自身重启断连误报失败与 59% 进度停滞。",
          ],
        },
        {
          version: "v2.7.11",
          date: "2026-12-31",
          items: [
            "修复 USB 有线投屏卡顿（优先走本地 TCP:27600 绕开 adbd PTY 分片），实测 1080p@16M+音频 峰值 flush 从 1,836ms 降至 7~10ms、吞吐最高 35.2MB/10s、q_cleared 与 discardFps 均归零。",
            "修复 USB OTG 拔线后 UsbBulkInReader 100% CPU 空转与 USB FD 泄漏，补齐接收线程退场/断连句柄回收及建链中途拔线中断检查。",
            "修复 Fastboot 驱动 16KB 分片完整写出、DATA 前容忍 INFO/TEXT、TEXT 前缀与 close() 顺序；USB 授权超时放宽至 30s，MCP fastboot 切换 executeLine 支持 devices 与断电容错。",
            "lm_server.jar 改为 gzip 压缩推送与原子解包校验（~120KB，-48.1%），USB 追帧水箱从 800ms 收紧至 250ms；保留 Conscrypt 2.7.0 保障 Android 9–11 无线配对可用。",
          ],
        },
        {
          version: "v2.7.10",
          date: "2026-12-30",
          items: [
            "APK 体积由 18.08MB 降至 11.55MB（-36.1%）：剔除无用 BouncyCastle 属性表并启用 classes.dex 压缩打包（原生库仍保持 16KB 页对齐）。",
            "StrCodec 三端同步升级为种子派生 16B XOR + 64 字符 Base64 over UTF-8，主 DEX 字符串区下降 559KB，lm_server.jar 原始体积下降 43KB。",
            "被控端抽离 ServerUtils 合并重复工具并移除冗余参数；设置页「诊断快照」新增「被控端调试日志」开关（默认关闭，不生成 lm_*.log）。",
          ],
        },
        {
          version: "v2.7.9",
          date: "2026-12-30",
          items: [
            "双栏文件桥新增独立远程存储协议：支持 SMB（SMB2/SMB3）、SFTP、FTP、FTPS（显/隐式 TLS）与 WebDAV（HTTP/HTTPS，Basic+Digest），支持测试连接、增删改查、文本编辑与跨端内存中继。",
            "远程存储密码经 SecretStore（AES-256-GCM）加密存储，并完整纳入全局备份（LMENC3 加密导出可移植载荷，导入时重新加密并热重载）。",
            "应用管理新增保留数据卸载（-k）、双端批量清除数据二次确认及 Root 应用全量备份/跨设备恢复（.lmab，单选/批量，修复挂载命名空间与 SELinux MLS/cache 权限）。",
          ],
        },
        {
          version: "v2.7.8",
          date: "2026-12-30",
          items: [
            "展开/还原改为单帧原子切换顶栏并保持 120Hz SurfaceView 直通（顶部药丸直接启用 GraphicsLayer 模糊），根除 Android 16 Skia Vulkan 下画面挂左上角及关剪贴板变实底；放大/弹窗按需热切 TextureView。",
            "补齐 DEC Mode 2026 同步输出、CSI 2J/3J 与 ?1048 修正及主屏仅高度变化跳过 SIGWINCH，彻底解决展开/收起和弹键盘导致 CLI 会话整页重载。",
            "分栏终端外卡对齐底部文件卡片（内框满宽带圆角、全屏同列宽）；持久化终端字号修复展开文件卡片后重置；1-cell 精确绘制块/框线修复额度进度条右偏与灰块竖纹；快捷键弹窗高度自适应。",
          ],
        },
        {
          version: "v2.7.7",
          date: "2026-12-29",
          items: [
            "默认回归零拷贝 SurfaceView，弹层/菜单/检查器打开期间原地热切预热 TextureView 保留 GraphicsLayer 液态玻璃模糊；移除远程页底栏实底污染；修复全页面切后台返前台黑屏。",
            "虚拟屏跳过空 cmd=12 热重建根治静态应用（如「系统设置」）零帧黑屏，补齐 cmd=11/13 暂存队列、静态应用强制 IDR 与防自身包套娃。",
            "后台小窗支持全页面切后台触发（防通知栏误触）并秒出画面，修复「...」菜单二次点击不收起，顶部药丸改轻透磨砂质感；统一主/危险按钮、开关、拾取按钮及音频/解锁条玻璃底色；精简空状态与连接页四按钮栏；中继设置改为显式手动保存并限制占位提示单行省略。",
          ],
        },
        {
          version: "v2.7.6",
          date: "2026-12-28",
          items: [
            "新增预录制解锁手势（getevent -t 流式采集、多笔画支持、SecretStore 加密存储）与四档解锁速度（0.75x / 1.0x / 1.6x 默认 / 2.5x，保留拐点共线抽稀）；中继链路走单条 input motionevent 批处理回放，适配 ColorOS A14 AOD/上滑唤醒与 Android 17 isKeyguardShowing 检测。",
            "九宫格图案解锁新增设备级自动校准缓存、闭环校验与连续失败 2 次熔断保护；新增加密 PIN/密码一键解锁（数字 PIN 走 KEYCODE_0..9），统一「手势 → 图案 → 密码」优先级。",
            "终端支持点击 http/https、OSC 8 链接跳转浏览器（自动裁除紧邻中文）与点击绝对/~/./../ 路径确认后定位到双栏文件桥高亮；修复备用屏（如 CLI 注销重登录 TUI）无法选区复制与跳转的问题。",
          ],
        },
        {
          version: "v2.7.5",
          date: "2026-12-28",
          items: [
            "底栏、侧轨与悬浮提示条仅在 backdrop.hasRecordedFrame 就绪后启用通透填充，未就绪时回退高密雾面/实色底，并开启 drawCanvasBase 杜绝虚拟屏切换露出锐利正文。",
            "CrystalGraphicsBackdropSlice 新增 originTick 位移重绘触发；buildLiquidGlassBackdropEffect 对 AGSL RuntimeShader 加 runCatching 回退纯 RenderEffect 模糊。",
            "底栏与侧轨基准模糊提升至 20dp（tint=0 时保底 13dp），crystalBackdropSource 消除每帧重复写 hasRecordedFrame。",
          ],
        },
        {
          version: "v2.7.4",
          date: "2026-12-27",
          items: [
            "虚拟屏全面适配纯进程内 GraphicsLayer 液态玻璃：远程主界面虚拟桌面/多任务升级 frostedCanvas + CrystalStickyBarHost 浮顶玻璃栏与双层棱线玻璃瓷砖；浮窗虚拟屏新增 InProcessBackdropBridge 实时宿主模糊与 1/4 极光雾底兜底。",
            "显著强化后台小窗工具栏与下拉菜单液态玻璃特征：新增独立清透透明度与 softSheen 轻薄顶缘光泽消除乳白/灰雾，收紧模糊并强化 AGSL 边缘折射与色散。",
            "独立下拉菜单新增 InProcessBackdropBridge 宿主实时模糊回退与视频覆盖 >=60% 判定，修复贴边菜单半侧铺平问题。",
          ],
        },
        {
          version: "v2.7.3",
          date: "2026-12-27",
          items: [
            "补齐原生浮层纯进程内 GraphicsLayer 液态玻璃适配：新增 InProcessBackdropBridge 与 NativeGlassBitmapView，覆盖布局分析悬浮球、半屏信息栏（「退出分析」胶囊）、最小化悬浮球与后台小窗非重叠顶部工具栏。",
            "修复 LiquidSpecularRimDrawable 在底部直角半屏面板误绘圆角高光弧线问题（改用 Path.addRoundRect）。",
            "覆盖式更新微晶主题技能与功能文档基线，彻底清理旧版跨窗模糊与阴影残留描述。",
          ],
        },
        {
          version: "v2.7.2",
          date: "2026-12-27",
          items: [
            "全面迁移至纯进程内 GraphicsLayer + RenderEffect 液态玻璃引擎（零系统跨窗模糊、零 UI PixelCopy），覆盖底栏/侧轨、弹窗与嵌套弹窗、底部弹层、下拉菜单、选区浮条与连接/MCP 吸顶胶囊栏。",
            "修复画面旋转、抓包参数等二级菜单点不开、遮罩点击关闭失效与 Back 返回栈层级问题。",
            "API 31+ 默认使用 TextureView 使远程画面直入采样层，布局检查器、折叠拾取条、全屏展开工具条与 1.0x 复位胶囊全部实时模糊远程视频；后台系统浮窗新增 FloatingGlassBackdropController 实现重叠视频区同窗/弹层实时玻璃模糊。",
          ],
        },
        {
          version: "v2.7.1",
          date: "2026-12-27",
          items: [
            "修复开启跨窗模糊设备上全部下拉菜单、文件长按菜单与代码编辑器选区浮条严重偏移至左上角的问题（覆盖竖屏、横屏 90°/270° 与旋转期间实时重锚定）。",
            "补齐气泡窗口绝对屏幕坐标与刘海安全区参数，DropdownMenu 统一按 WindowInsets.safeDrawing 避让状态栏/导航栏/刘海，同步加固系统浮窗菜单窗口属性。",
          ],
        },
        {
          version: "v2.7.0",
          date: "2026-12-27",
          items: [
            "Liquid Glass（液态玻璃）全面重构：统一静谧微晶天蓝与纯净中性按钮层级、移除老式阴影，新增全局「通透 ↔ 染色」滑块、珍珠折射开关与双层 0.5dp 锐利棱线。",
            "多层离屏快照合成（主窗口 + 活跃视频层 + 下层父弹窗）+ G2 连续圆角 AGSL 折射与低粉感均光，覆盖全部弹窗、浮层菜单、代码编辑器、系统浮窗、配对助手与布局检查器。",
            "修复终端全屏/文件抽屉状态栏重叠、吸顶栏文字穿底、推流工具栏拖滑闪烁与软件画布 RuntimeShader 崩溃；后台小窗改为真切后台防抖触发。",
            "优化快速切换底栏 RenderThread 开销（切页冻结整屏录制、底栏 1/2 分辨率折射、稳态释放采样、缓存静态高光渐变），实测 RenderThread CPU 下降约 23%–26%、GPU 可回收内存下降约 70%。",
          ],
        },
        {
          version: "v2.6.12",
          date: "2026-12-26",
          items: [
            "新增独立 eBPF SSL/TLS 明文抓包工作区（eCapture v2.12.2 按需托管 + 12KB 纯 eBPF Keylog 微引擎、TLS 1.3/1.2 实时解密、H1/H2 重组、Wireshark DSB .pcapng 与流式媒体抓取/预览/相册导出）。",
            "增强 eBPF 解码与排障：gRPC/Protobuf/WebSocket/SSE/deflate 解码、HAR 1.2 导出、请求 Diff/免证书重放、QUIC 盲区识别与按 UID 临时屏蔽 UDP 443 回落 H2、敏感字段脱敏自诊。",
            "新增局域网与专有虚拟网（10.248.x.x）指定 UID 外部代理转发（支持 MCP forward_status/start/stop 自动化操控）。",
            "加强 MCP 安全契约与 Agent 协作：保留名隔离、trusted=false、0600 凭据文件、POST /mcp/run-end、Shizuku/Sui 五档特权通道、脱敏分享码与自动还原点、任务态悬浮岛、SKILL.md 自然语言生命周期闭环。",
            "打通 Android 客户端 ws:// / wss:// RFC 6455 WebSocket 传输并与 Cloudflare Workers 零知识 LMRL 盲中继完全对齐。",
            "修复嵌套/兄弟叠层弹窗透明透字（如「配套脚本」编辑弹窗）及 Agent 协作卡片按钮层级反转。",
          ],
        },
        {
          version: "v2.6.11",
          date: "2026-12-25",
          items: [
            "强化 :mcp 独立进程深绑与断连自愈，压制伴侣待机/广播/巡检后台耗电；默认域名迁移至 020892.xyz。",
          ],
        },
        {
          version: "v2.6.8",
          date: "2026-12-23",
          items: [
            "设置页新增「版本更新」功能，支持自动/手动双模式从文档站拉取新版 APK，内置 SHA-256 校验、包名/版本号核验及 Fake-IP 代理 DoH+SNI 回退。",
            "修复终端「文件」卡片右边栏从系统根目录 `/` 切换至「本机存储（/storage/emulated/0）」无法直达的问题，并修正 `/` 面包屑显示。",
          ],
        },
        {
          version: "v2.6.7",
          date: "2026-12-23",
          items: [
            "新增独立 LSPosed/Xposed 伴侣模块 LinkMirror ViewHook（~44KB，免重启、免系统框架作用域），直读 ViewRootImpl/WindowManagerGlobal（含 Compose 语义树）并支持 onPause 防串台。",
            "本机与远程「布局分析」工具栏新增 Hook 档位（Hook / 无障碍 / OCR / 混合），状态栏实时显示来源与耗时。",
            "ViewHookBridge 本机优先直调 ContentProvider Binder，远端支持 content call + 回环 TCP 双通道。",
          ],
        },
        {
          version: "v2.6.6",
          date: "2026-12-23",
          items: [
            "布局分析新增 LMVH1 Hook 优先采集协议（Xposed/LSPosed → Frida → 进程内视图树 → UiAutomation → dumpsys/OCR 自动回退），无 Root 零额外延迟。",
            "MCP ui(dump) 支持 source 与 ui(hook_status) 探测，默认合并匿名可点容器并保留子节点精准坐标，实测省 Token 约 40%~48%（增量 since 省 90%+）。",
            "内置 device-debug-sop SKILL.md 升至 v1.2，同步更新服务端引导指令约束。",
          ],
        },
        {
          version: "v2.6.5",
          date: "2026-12-22",
          items: [
            "修复中继 CH_VIDEO UDP 分片节拍积压休眠阻塞与快车道 AES-GCM 多线程竞争，复用 HMAC-SHA256 降低每包分配开销。",
            "中继客户端新增持久化本机端口转发（如 10.248.0.4:8765 映射至 127.0.0.1:18765），方便浏览器直接访问远端 MCP 等服务。",
            "中继弹窗「代理与路由 (SOCKS5 / HTTP)」改为默认折叠卡片，单行展示状态与转发数。",
          ],
        },
        {
          version: "v2.6.4",
          date: "2026-12-22",
          items: [
            "加密备份新增 ADB 历史连接凭证（RSA 私钥与 X.509 证书）导出与热重载恢复，免 Root 直连历史授权设备。",
            "修复跨设备恢复凭据丢失：SSH 私钥/口令、中继令牌、MCP 与 WHIP 令牌在备份外壳内可跨机迁移，导入后重加密进目标机 Keystore。",
            "备份覆盖每设备记忆投屏参数，导入前校验凭证防半恢复状态。",
            "投屏参数统一收口至「远程」画面，按设备记忆（删设备即清除）并提供按链路自适应默认值。",
            "中继推流优化：取消 P 帧 QP 硬夹钳、平滑 UDP 分片发包、512KB 回环缓冲、WAN P2P 三点拥塞限速；Web 控制台移除遗留 Tailscale 列表。",
            "MCP 新增 SKILL.md 约束技能、配套脚本、5 条内置默认技能与文件/GitHub 导入；强化虚拟屏优先调试约束。",
            "修复中继/P2P 覆盖安装超时与自更新看门狗，移除内置 tsnet 瘦身约 5 MB。",
          ],
        },
        {
          version: "v2.6.3",
          date: "2026-12-16",
          items: [
            "统一终端设备标签，关闭单标签仅结束对应 Shell；优化远程控制栏、日志筛选与方向键连发。",
            "静谧微晶 2.1 磨砂玻璃扩展至全站，修复 MCP 按钮 RenderNode 崩溃。",
            "OCR/扫码/人脸检测轻量化替换（NCNN + PP-OCRv3、ZXing Core、原生 FaceDetector）。",
            "WebRTC 新增 TWCC/GCC/RTX/HEVC 轨道与 Unix IPC；加固 SSH/PTY 会话稳定性。",
          ],
        },
        {
          version: "v2.6.2",
          date: "2026-12-14",
          items: [
            "完成双向实时语音对讲与音频链路保护。",
            "稳定 ADB / 专网 / 中继链路下的触控与推流并发。",
            "建立 5 层推流协议红线检查。",
          ],
        },
        {
          version: "v2.6.1",
          date: "2026-12-11",
          items: [
            "新增画质锁定与 Web REMB 反馈隔离。",
            "支持免 OBS 的 MediaMTX WHIP / WHEP 推拉流。",
            "新增外部 HTTP MCP 服务聚合、tool_search 与 Termux 桥接。",
          ],
        },
        {
          version: "v2.6.0",
          date: "2026-12-04",
          items: [
            "引入四通道 UDP FastLane（动态 XOR FEC）、Opus/AAC 压缩音频、VSync 有界平滑与蜂窝拥塞闭环。",
            "中继服务端 v2.3.0：专有虚拟网 10.248.0.0/16、内置子网网关与桌面端 -client-proxy。",
          ],
        },
        {
          version: "v2.5.0",
          date: "2026-12-01",
          items: [
            "手机横屏紧凑工作区与左侧微晶导航轨，五页自适应双栏布局。",
            "内置 MCP 服务器上线（四大接入渠道、权限作用域锁与审批）。",
          ],
        },
      ],
    },
    en: {
      title: "Release Changelog",
      latest: "Latest v2.7.21",
      fullLabel: "View full changelog →",
      hint: "Press Esc or click backdrop to close",
      closeLabel: "Close",
      entries: [
        {
          version: "v2.7.21",
          date: "2027-01-02",
          latest: true,
          items: [
            "Fixed Shizuku/Sui cold-rebind hang on self-upgrade (>120s down to ~5s), suspend CancellationException swallows (ratchet 0/0), and <1dp floating frame coercion crash.",
            "Refactored eBPF workbench into Traffic / Diagnose / Tools tabs, added Layout Automation Analyzer & MCP preset tab, and split Relay Hub into 4 tabs.",
            "Upgraded Gradle 8.14.9 + R8 9.1.57 (0 Kotlin-metadata warnings), extracted :core:common / :core:protocol / :core:transport with 4-job CI, and shipped ViewHook v1.2.2.",
          ],
        },
        {
          version: "v2.7.20",
          date: "2027-01-01",
          items: [
            "Fixed Layout Inspector crash on Calm Microcrystal 4.0 by setting LayerDrawable insets dynamically in LocalWireframeView.glassTopBg().",
            "Fixed local accessibility mode windows_unavailable error: forced child q.UiServer cleanup on duplex teardown, added UiServer isAutomationConnected() check with flagless fallback, and auto-retried after cleanup.",
            "Replaced toybox pkill -f with grep -al safe cleanup in RemoteUiEngine and AdbSessionManager.",
          ],
        },
        {
          version: "v2.7.19",
          date: "2027-01-01",
          items: [
            "Calm Microcrystal 4.0 rimless frosted glass: removed bright/random rim streaks, borderless ice-blue focused inputs, borderless Relay service pill and test-connection notice banners; split portrait Settings into 3 cards and streamlined MCP cards.",
            "Added distinct dual-pane file vector icons (folder, APK cube, archive zipper box, image, video, audio, code, document) and 3-node MCP icons; simplified Open Source Licenses and updated About LinkMirror core capabilities.",
            "Fixed intercom/virtual mic/audio file disconnects: FakeContext attribution fix in MicServer, trap HUP quoting and PCM v2 framing, grep -al replacing toybox pkill -9 -f self-kill (137) and Android 11 tr spin, plus saved audio capture source persistence.",
          ],
        },
        {
          version: "v2.7.18",
          date: "2026-12-31",
          items: [
            "Full Shizuku / Sui Binder IPC local privileged backend (Phases 1–3): isolated UserService powering files, apps, Logcat, MCP(LOCAL), and layout inspector with execDuplex UiServer, streaming screencap/install, and direct system Binder calls.",
            "Added pure-Kotlin ZIP/TAR/TAR.GZ archive viewer with atomic in-place editing, shared zoomable image preview, extract-to-subfolder toggle, and faster multi-protocol deletion.",
            "Added focused gesture-back navigation for expanded dual-pane file bridge, fixed overlapping empty-state text, enabled local/root chmod with current-mode prefill & honest errors, and added Scoped Storage/empty-listing privileged fallback.",
            "Eliminated Shizuku/Sui cold-start races against port 5555 (App/heal/Logcat/.apks/MCP scope) and fixed remote self-replace disconnect false failures and 59% progress freeze.",
          ],
        },
        {
          version: "v2.7.11",
          date: "2026-12-31",
          items: [
            "Fixed USB wired streaming stutter by preferring local TCP:27600 over exec: PTY; at 1080p@16M+audio, peak flush fell from 1,836ms to 7-10ms, 10s throughput hit 35.2MB, and q_cleared/discardFps dropped to 0.",
            "Fixed USB OTG unplug 100% CPU spin in UsbBulkInReader and USB FD leaks by adding fast-null/error circuit breakers, closing handles on receiver exit/disconnect, and guarding mid-handshake detach.",
            "Hardened Fastboot driver (16KB full-write loop, INFO/TEXT before DATA, TEXT prefix, close() ordering), widened USB permission timeout to 30s, and routed MCP fastboot through executeLine.",
            "Added gzip lm_server.jar push with atomic unpack (~120KB, -48.1%), tightened USB lag fuse from 800ms to 250ms, and retained Conscrypt 2.7.0 for reliable Android 9–11 wireless pairing.",
          ],
        },
        {
          version: "v2.7.10",
          date: "2026-12-30",
          items: [
            "Shrank APK from 18.08MB to 11.55MB (-36.1%) by excluding unused BouncyCastle property tables and enabling compressed classes.dex packaging (16KB .so alignment preserved).",
            "Upgraded StrCodec across build/app/server to seed-derived 16B XOR + 64-char Base64 over UTF-8, cutting main DEX strings by 559KB and raw lm_server.jar by 43KB.",
            "Deduplicated server helpers into ServerUtils and added a default-off \"Server Debug Logs\" toggle inside Settings → Diagnostics Snapshot.",
          ],
        },
        {
          version: "v2.7.9",
          date: "2026-12-30",
          items: [
            "Added standalone remote file storage protocols in File Bridge: SMB (SMB2/SMB3), SFTP, FTP, FTPS (explicit/implicit TLS), and WebDAV (HTTP/HTTPS, Basic+Digest), with test connection, CRUD, text editing, and zero-disk relay.",
            "Encrypted remote storage passwords via SecretStore (AES-256-GCM) and integrated them into Global Backup (portable inside encrypted LMENC3 backups, freshly re-encrypted on import).",
            "Added keep-data uninstall (-k), double-confirmed batch clear data for local/remote panes, and Root full app backup/cross-device restore (.lmab, single & batch, fixing mount namespaces and SELinux MLS/cache permissions).",
          ],
        },
        {
          version: "v2.7.8",
          date: "2026-12-30",
          items: [
            "Switched mirror header/toolbar atomically while keeping 120Hz SurfaceView active (direct GraphicsLayer blur on expanded pill), fixing Android 16 Skia Vulkan top-left offset and solid-bar flash after closing clipboard; overlays/zoom keep on-demand TextureView hot-swap.",
            "Added DEC Mode 2026 sync output, CSI 2J/3J and ?1048 fixes, and main-screen height-only SIGWINCH skipping to eliminate CLI full-session reloads on expand/restore and IME toggle.",
            "Aligned split terminal outer card with file drawer card (full-width rounded inner canvas, matching fullscreen column width); persisted terminal font size across drawer toggles; fixed block/box glyph progress bar overflow and 0.5px shade seams; tightened shortcut dialog height.",
          ],
        },
        {
          version: "v2.7.7",
          date: "2026-12-29",
          items: [
            "Defaulted to zero-copy SurfaceView with in-place hot-swap to pre-warmed TextureView while overlays open to keep GraphicsLayer liquid glass blur; fixed remote nav bar transparency and multi-tab background return black screens.",
            "Skipped no-op cmd=12 rebuilds causing permanent 0-frame stalls on static virtual display apps like Settings, queued pre-LMVD cmd=11/13 ops, forced IDR on static VD launch, and blocked self-nesting.",
            "Enabled auto-floating from all tabs with notification shade guards and instant keyframe replay, fixed second-tap close on the overflow menu, softened pill fallback glass, unified glass buttons/switches/strips, simplified empty state & 4-button ADB bar, added single-line Relay URL placeholder ellipsis, and switched Relay settings to manual Discard/Save.",
          ],
        },
        {
          version: "v2.7.6",
          date: "2026-12-28",
          items: [
            "Added pre-recorded unlock gestures (getevent -t streaming capture, multi-stroke support, SecretStore AES-256-GCM storage) with 4-tier speed (0.75x / 1.0x / 1.6x default / 2.5x) and corner-preserving simplification; relay links replay via batched input motionevent with ColorOS A14 AOD/swipe-bouncer and Android 17 isKeyguardShowing fixes.",
            "Added per-device pattern calibration caching, closed-loop verification, and 2-failure lockout guard; added encrypted PIN/password unlock (KEYCODE_0..9 for numeric PINs) with unified gesture → pattern → credential priority.",
            "Made http/https and OSC 8 URLs (trimming adjacent CJK) and absolute/~/./../ wrapped file paths clickable with confirmation dialogs to browser or dual-pane file bridge highlight; fixed alt-screen text selection/copy and link clicks (e.g. CLI relogin TUIs).",
          ],
        },
        {
          version: "v2.7.5",
          date: "2026-12-28",
          items: [
            "Gated translucent fills in nav bars/rail/snackbar on backdrop.hasRecordedFrame and enabled drawCanvasBase = true so sharp text cannot bleed through during virtual display transitions.",
            "Added originTick redraw tracking in CrystalGraphicsBackdropSlice and wrapped AGSL RuntimeShader creation in runCatching with pure RenderEffect blur fallback.",
            "Bumped nav bar/rail base blur from 16dp to 20dp (13dp floor at tint=0) and removed redundant per-frame hasRecordedFrame writes.",
          ],
        },
        {
          version: "v2.7.4",
          date: "2026-12-27",
          items: [
            "Adapted both Compose and floating-window Virtual Display overlays to pure in-process GraphicsLayer Liquid Glass (frostedCanvas + scroll-under CrystalStickyBarHost glass bar, vdispGlassView live host blur + 1/4-res aurora fallback).",
            "Sharpened floating toolbar and dropdown menu optics with dedicated clear alphas, softSheen top-edge glint, tighter blur, and stronger AGSL edge refraction/dispersion.",
            "Added InProcessBackdropBridge host-blur fallback and >=60% video-overlap routing for floating dropdown menus.",
          ],
        },
        {
          version: "v2.7.3",
          date: "2026-12-27",
          items: [
            "Completed pure in-process GraphicsLayer Liquid Glass coverage via InProcessBackdropBridge and NativeGlassBitmapView across the Layout Inspector orb, half-screen sheet (plus exit pill), minimized floating orb, and background floating window normal-mode top toolbar.",
            "Fixed curved bottom-corner specular arcs on bottom-square half-screen sheets in LiquidSpecularRimDrawable via Path.addRoundRect.",
            "Overwrite-updated the theme skill and feature baseline documentation, removing legacy cross-window blur and shadow wording.",
          ],
        },
        {
          version: "v2.7.2",
          date: "2026-12-27",
          items: [
            "Migrated all Liquid Glass effects to a pure in-process GraphicsLayer + RenderEffect engine (zero OS cross-window blur, zero UI PixelCopy) across nav bars, dialogs/nested sheets, dropdowns, editor selection popup, and Connections/MCP sticky bars.",
            "Fixed nested popup/menu dismissal, rotation and eCapture menu interaction issues, and Back-stack priority above fullscreen modal screens.",
            "Defaulted API 31+ mirroring to TextureView so LayoutInspectorSheet, CollapsedInspectorBar, ScrcpyExpandedToolbar, and the reset-zoom pill blur live video directly; added FloatingGlassBackdropController for background floating window glass blur over live video.",
          ],
        },
        {
          version: "v2.7.1",
          date: "2026-12-27",
          items: [
            "Fixed severe top-left offset for all dropdown menus, file manager long-press menus, and editor selection popups on cross-window blur devices (portrait, landscape 90°/270°, and live rotation).",
            "Applied screen-coordinate and cutout window flags, clamped DropdownMenu positioning to WindowInsets.safeDrawing, and hardened system floating overlay popup window flags.",
          ],
        },
        {
          version: "v2.7.0",
          date: "2026-12-27",
          items: [
            "Full Liquid Glass overhaul: calm microcrystal sky blue & clean neutral button tiers, legacy shadows removed, global Clear ↔ Tinted slider, pearl lens switch, and dual 0.5dp hairline rims.",
            "Multi-layer offscreen snapshot compositing (host window + active video + parent modals) with G2 superellipse AGSL refraction across dialogs, popups, code editor, floating windows, pairing assist, and layout inspector.",
            "Fixed fullscreen terminal/drawer status-bar overlap, sticky-bar text bleed, mirror toolbar flicker, and software-canvas RuntimeShader crash; auto floating window now triggers only on true backgrounding.",
            "Bottom-nav RenderThread optimization (transition recording freeze, 1/2-res bar refraction, settled-only stream release, cached diagonal rim gradients): ~23%–26% lower RenderThread CPU and ~70% less purgeable GPU memory.",
          ],
        },
        {
          version: "v2.6.12",
          date: "2026-12-26",
          items: [
            "Added independent eBPF SSL/TLS capture workspace (on-demand eCapture v2.12.2 + 12KB pure-eBPF keylog micro-engine, live TLS 1.3/1.2, H1/H2, Wireshark DSB .pcapng, streaming media capture/preview/Gallery save).",
            "Added gRPC/Protobuf/WebSocket/SSE/deflate decoding, HAR 1.2 export, request diff/replay, QUIC detection with per-UID UDP 443 H2 fallback, and masked sensitive-field diagnostics.",
            "Added LAN DNAT and 10.248.x.x virtual-net per-UID external proxy forwarding with MCP forward_status/start/stop automation.",
            "Hardened MCP safety & collaboration (reserved-name guards, trusted=false, 0600 credential files, POST /mcp/run-end, Shizuku/Sui privileged channel abstraction, sanitized share codes & restore points, task floating island, natural-language SKILL.md lifecycle).",
            "Added Android ws:// / wss:// RFC 6455 WebSocket transport aligned with the optional Cloudflare Workers zero-knowledge LMRL blind relay.",
            "Fixed nested/sibling dialog transparent bleed-through and governance card button tier hierarchy.",
          ],
        },
        {
          version: "v2.6.11",
          date: "2026-12-25",
          items: [
            "Hardened :mcp daemon binding/recovery, cut idle background battery drain, and migrated default domain to 020892.xyz.",
          ],
        },
        {
          version: "v2.6.8",
          date: "2026-12-23",
          items: [
            "Added in-app App Update in Settings (Auto/Manual modes) fetching from docs version.json with HTTPS, SHA-256 check, and Fake-IP DoH+SNI fallback.",
            "Fixed right-pane Local Storage shortcut staying stuck at / in the Files card, and corrected the / breadcrumb label.",
          ],
        },
        {
          version: "v2.6.7",
          date: "2026-12-23",
          items: [
            "Added standalone LSPosed/Xposed companion module LinkMirror ViewHook (~44KB, no reboot or system scope) reading ViewRootImpl/WindowManagerGlobal directly with Compose support and onPause staleness guard.",
            "Added the Hook mode tab to both local and remote Layout Inspectors with live source and latency readouts.",
            "Upgraded ViewHookBridge to prefer direct ContentProvider Binder locally with remote content call + TCP fallback.",
          ],
        },
        {
          version: "v2.6.6",
          date: "2026-12-23",
          items: [
            "Added LMVH1 Hook-first layout inspection (Xposed/LSPosed -> Frida -> in-process view tree -> UiAutomation -> dumpsys/OCR fallback) with zero overhead on non-root devices.",
            "MCP ui(dump) adds source and ui(hook_status), collapses anonymous clickable wrappers while preserving child tap bounds (~40–48% token savings, >90% with since diff).",
            "Upgraded built-in device-debug-sop SKILL.md to v1.2 and server instructions to enforce Hook-first inspection.",
          ],
        },
        {
          version: "v2.6.5",
          date: "2026-12-22",
          items: [
            "Fixed Relay CH_VIDEO UDP pacing backlog stalls, eliminated FastLane AES-GCM TX race, and reused HMAC-SHA256 on the hot path.",
            "Added persistent Relay local port forwarding (e.g., 10.248.0.4:8765 -> 127.0.0.1:18765) so browsers can access peer MCP endpoints directly.",
            "Converted Relay Proxy & Routing (SOCKS5 / HTTP) into a default-collapsed card with a compact summary.",
          ],
        },
        {
          version: "v2.6.4",
          date: "2026-12-22",
          items: [
            "Encrypted backups now include ADB connection credentials (RSA key & X.509 cert) with hot reload on restore — no root required.",
            "Fixed cross-device secret loss: Keystore-bound SSH/relay/MCP/WHIP secrets now travel inside the passphrase-encrypted backup and re-encrypt on import.",
            "Backups now include per-device remembered stream settings and validate credentials before mutating preferences.",
            "Unified stream config in the remote screen with per-device memory (cleared on deletion) and link-aware defaults.",
            "Improved Relay streaming (unclamped P-frame QP, smoothed UDP pacing, 512KB loopback buffer, WAN P2P congestion ceiling); removed legacy Tailscale list from Web Console.",
            "Added MCP SKILL.md constraint skills, scripts, 5 built-in defaults, file/GitHub import, and virtual-display-first SOP v1.1.",
            "Fixed Relay/P2P overwrite install timeouts and dropped embedded tsnet (~5 MB smaller APK).",
          ],
        },
        {
          version: "v2.6.3",
          date: "2026-12-16",
          items: [
            "Unified terminal session tabs and improved remote controls, log filtering, and long-press/arrow repeat.",
            "Calm Microcrystal 2.1 frosted glass polish and MCP button RenderNode crash fix.",
            "Lightweight OCR/barcode/face stack (NCNN PP-OCRv3, ZXing Core, native FaceDetector).",
            "WebRTC TWCC/GCC/RTX/HEVC track, Unix IPC, and hardened SSH/PTY sessions.",
          ],
        },
        {
          version: "v2.6.2",
          date: "2026-12-14",
          items: [
            "Completed bidirectional low-latency voice intercom.",
            "Stabilized simultaneous touch gestures and streaming across all links.",
            "Added 5-layer protocol redline verification checks.",
          ],
        },
        {
          version: "v2.6.1",
          date: "2026-12-11",
          items: [
            "Stream quality lock and Web REMB feedback isolation.",
            "Zero-OBS MediaMTX WHIP/WHEP streaming.",
            "Upstream HTTP MCP aggregation, tool_search, and Termux sandbox bridge.",
          ],
        },
        {
          version: "v2.6.0",
          date: "2026-12-04",
          items: [
            "4-channel UDP FastLane (dynamic XOR FEC), Opus/AAC audio, bounded VSync pacing, and cellular congestion loop.",
            "Relay Server v2.3.0 with virtual subnet 10.248.0.0/16 and desktop -client-proxy.",
          ],
        },
        {
          version: "v2.5.0",
          date: "2026-12-01",
          items: [
            "Compact landscape workspace with side navigation rail and responsive layouts.",
            "Embedded MCP server launch with four access channels and scope locks.",
          ],
        },
      ],
    },
  };

  var backdrop = null;
  var lastTrigger = null;

  function isEn() {
    var lang = (document.documentElement.lang || "").toLowerCase();
    return lang.indexOf("en") === 0 || location.pathname.indexOf("/en/") !== -1;
  }

  function fullPageHref(trigger) {
    if (trigger && trigger.getAttribute("href")) return trigger.getAttribute("href");
    return isEn() ? "/en/changelog/" : "/changelog/";
  }

  function buildModal(trigger) {
    var copy = isEn() ? DATA.en : DATA.zh;
    var overlay = document.createElement("div");
    overlay.className = "lm-changelog-backdrop";
    overlay.setAttribute("role", "dialog");
    overlay.setAttribute("aria-modal", "true");
    overlay.setAttribute("aria-labelledby", "lm-changelog-title");

    var modal = document.createElement("div");
    modal.className = "lm-changelog-modal";

    var header = document.createElement("div");
    header.className = "lm-changelog-header";

    var titleWrap = document.createElement("div");
    titleWrap.className = "lm-changelog-title-wrap";
    var title = document.createElement("h2");
    title.id = "lm-changelog-title";
    title.className = "lm-changelog-title";
    title.textContent = copy.title;
    var badge = document.createElement("span");
    badge.className = "lm-changelog-latest-badge";
    badge.textContent = copy.latest;
    titleWrap.appendChild(title);
    titleWrap.appendChild(badge);

    var closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.className = "lm-changelog-close";
    closeBtn.setAttribute("aria-label", copy.closeLabel);
    closeBtn.textContent = "×";
    closeBtn.addEventListener("click", closeModal);

    header.appendChild(titleWrap);
    header.appendChild(closeBtn);

    var body = document.createElement("div");
    body.className = "lm-changelog-body";
    copy.entries.forEach(function (entry) {
      var card = document.createElement("section");
      card.className = "lm-changelog-entry" + (entry.latest ? " is-latest" : "");

      var head = document.createElement("div");
      head.className = "lm-changelog-entry-head";
      var ver = document.createElement("span");
      ver.className = "lm-changelog-ver";
      ver.textContent = entry.version;
      var date = document.createElement("span");
      date.className = "lm-changelog-date";
      date.textContent = entry.date;
      head.appendChild(ver);
      head.appendChild(date);

      var ul = document.createElement("ul");
      ul.className = "lm-changelog-list";
      entry.items.forEach(function (text) {
        var li = document.createElement("li");
        li.textContent = text;
        ul.appendChild(li);
      });

      card.appendChild(head);
      card.appendChild(ul);
      body.appendChild(card);
    });

    var footer = document.createElement("div");
    footer.className = "lm-changelog-footer";
    var link = document.createElement("a");
    link.className = "lm-changelog-full-link";
    link.href = fullPageHref(trigger);
    link.textContent = copy.fullLabel;
    var hint = document.createElement("span");
    hint.className = "lm-changelog-hint";
    hint.textContent = copy.hint;
    footer.appendChild(link);
    footer.appendChild(hint);

    modal.appendChild(header);
    modal.appendChild(body);
    modal.appendChild(footer);
    overlay.appendChild(modal);

    overlay.addEventListener("click", function (ev) {
      if (ev.target === overlay) closeModal();
    });
    return overlay;
  }

  function onKeyDown(ev) {
    if (ev.key === "Escape") closeModal();
  }

  function openModal(trigger) {
    if (backdrop) closeModal();
    lastTrigger = trigger || document.activeElement;
    backdrop = buildModal(trigger);
    document.body.appendChild(backdrop);
    document.body.classList.add("lm-changelog-open");
    document.addEventListener("keydown", onKeyDown);
    requestAnimationFrame(function () {
      if (backdrop) backdrop.classList.add("is-open");
    });
    var closeBtn = backdrop.querySelector(".lm-changelog-close");
    if (closeBtn) closeBtn.focus();
  }

  function closeModal() {
    if (!backdrop) return;
    var node = backdrop;
    backdrop = null;
    node.classList.remove("is-open");
    document.body.classList.remove("lm-changelog-open");
    document.removeEventListener("keydown", onKeyDown);
    setTimeout(function () {
      if (node.parentNode) node.parentNode.removeChild(node);
    }, 200);
    if (lastTrigger && typeof lastTrigger.focus === "function") {
      lastTrigger.focus();
    }
    lastTrigger = null;
  }

  function bindTriggers() {
    document.querySelectorAll("[data-lm-changelog]").forEach(function (el) {
      if (el.getAttribute("data-lm-changelog-bound") === "1") return;
      el.setAttribute("data-lm-changelog-bound", "1");
      el.addEventListener("click", function (ev) {
        ev.preventDefault();
        openModal(el);
      });
    });
  }

  function init() {
    bindTriggers();
    if (location.hash === "#changelog") {
      openModal(document.querySelector("[data-lm-changelog]"));
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
