---
seo_title: Trime Gboard Pro 定制包下载与使用文档 - LinkMirror 文档站
description: 同文输入法（Trime）Gboard M3 全能定制包 v1.7.0：雾凇拼音 + 物理键盘回弹修饰键 + 纯离线本地语音（实时边说边译，零联网权限）+ 智能避让悬浮翻译条，适配微信、QQ 与 Chrome。
---

# Trime Gboard Pro 定制包（v1.7.0）

为 **一加 13T（`1216×2640` / `442dpi` ≈ `440dp` 宽，`SM8750`）** 与 **同文输入法（Trime v3.3.13+）** 打造的配套效率套件，包含：

- **1:1 Gboard M3 日/夜间外观**：自动跟随系统深浅色，无框细分隔线候选栏，全 26 键右上角符号提示，圆润线框矢量图标，紧凑 5 行编程/方向全功能板（`Ctrl` / `Alt` / `Shift` 自动回弹），对称 7 列全量表情与符号面板。
- **中文全拼**：完整雾凇拼音（`rime-ice`）词库 + 英文混输 + 部件拆字 + Emoji + Lua 扩展。
- **本地离线语音 + 实时边说边译（`TrimeVoiceIme v1.5.0`）**：基于 `sherpa-onnx v2.0.4` + `SenseVoice-Small INT8`，**严格零联网权限（不含 `INTERNET`）**。点击顶栏 **`译`** 开启 **实时边说边译**，经本地桥接调用翻译引擎直接通过原生 `InputConnection` 实时写入 **微信、QQ、Chrome 网页输入框**，零遮挡、无需无障碍权限；长按 **`译`** 打开悬浮翻译条；长按 🎤 直开 Google AI（Gemini）。
- **智能避让悬浮翻译条（`TrimeTranslate v1.7.0`）**：免费云端（Google GTX / Chrome-EX / MyMemory）+ 本地离线（Google ML Kit），自动避让输入框（微信/QQ 盲窗默认避让 + 顶部拖动手柄按应用记忆高度、双击复位），支持免复制抓取选中文字、双向自动交换方向、Chrome 选区粘贴保留 DOM 事件、英文智能补空格；长按 `文A` 直开 Google 翻译 App。

---

## 一、直接下载

| 版本 | 适用人群 | 大小 | SHA-256（前 12 位 / 全文） | 下载 |
|---|---|---|---|---|
| **用户安装版 v1.7.0** | 普通用户（开箱即用，不含源码/脚本） | `35.5 MiB`（`37,236,185` B） | `9fd3bdc59f29…` | <a class="md-button md-button--primary" href="../../downloads/Trime-Gboard-Pro-v1.7.0-OP13T-User.zip?rev=9fd3bdc">下载用户版</a> |
| **完整源码版 v1.7.0** | 开发者 / 二次定制（含 Kotlin 源码、脚本与预编译 APK） | `35.8 MiB`（`37,548,848` B） | `6921e9132e94…` | <a class="md-button" href="../../downloads/Trime-Gboard-Pro-v1.7.0-OP13T-Source.zip?rev=6921e91">下载源码版</a> |

=== "用户安装版校验值"

    - 文件名：`Trime-Gboard-Pro-v1.7.0-OP13T-User.zip`
    - SHA-256：`9fd3bdc59f29cbf6696bf7017ffe336b4fe7dba4815eff9beba7a430805431f8`
    - MD5：`639a1facfe015a9242bb60f82210a40f`
    - 内含组件：`TrimeVoiceIme-v1.5.0-arm64-v8a.apk`（零联网权限）、`TrimeTranslate-v1.7.0-arm64-v8a.apk`、`rime/`、`recommended_settings.md`、`README.md`

=== "完整源码版校验值"

    - 文件名：`Trime-Gboard-Pro-v1.7.0-OP13T-Source.zip`
    - SHA-256：`6921e9132e9405211c028ee457c8aa5eb1d1b6f6573ddc9e6306a3a59f3f0da4`
    - MD5：`5f48c76e1310e74512cbdcbe45fc497a`
    - 内含组件：以上全部内容 + `source/voice_ime/` + `source/translate_ime/` + `scripts/`（`gen_theme.py`、`install_voice.sh`、`install_translate.sh`）
    - 代码分支：LinkMirror 仓库 `feat/trime-gboard-pro` 分支 `extras/trime-gboard-pro/` 目录

!!! note "未内置大型第三方模型文件"
    为控制下载包体积，压缩包未内置 `sherpa-onnx` AAR（源码编译需自行拉取）与 `SenseVoice-Small INT8` 语音模型（约 `228 MB`，见下方第 3 步）。

---

## 二、快速安装与启用步骤

### 第 1 步：导入 Rime 配置与主题
1. 安装 **同文输入法（Trime）v3.3.13+**，在系统设置中启用并设为默认输入法。
2. 解压下载包，将 `rime/` 目录下的**全部文件与子目录**复制到：
   `/sdcard/Android/data/com.osfans.trime/files/rime/`
3. 打开 Trime → **键盘样式 → 主题**，选择 **`Gboard Pro (1:1 复刻)`**，开启 **跟随系统夜间模式**。
4. 进入 **虚拟键盘**，关闭 **`hook_shift_arrow`**（否则 `Ctrl` / `Alt` 按方向键后不自动回弹）；进入 **高级**，关闭 **「忽略系统手势边衬区」**（否则底部导航栏快捷按钮会重叠）。
5. 点击 Trime 主界面右上角 **部署（↻）**，等待约 10~20 秒完成编译。

### 第 2 步：安装并配置「Trime 翻译」（`v1.7.0`）
1. 安装包内 `apk/TrimeTranslate-v1.7.0-arm64-v8a.apk`。
2. 打开桌面图标 **「Trime 翻译」**：
   - 保持翻译模式为 **`智能`**（Google 云端优先，断网/超时自动回落本地 ML Kit）。
   - 按需点击 **「一键下载常用包（中 / 英 / 日 / 韩）」**（每语种约 `30 MB`）。
   - 点击 **「一键自动上屏服务」**，在系统 **无障碍（辅助功能）** 中开启 **「Trime 翻译一键上屏」**（用于获取输入框位置实现自动避让、免复制抓取选区以及自动追加/替换译文）。

!!! tip "离线与权限说明"
    即使不开启无障碍服务，语音面板的 **`译·开`** 实时边说边译模式仍可通过原生 `InputConnection` 在微信、QQ、Chrome 中正常直写译文。

### 第 3 步：安装并配置「Trime 本地语音」（`v1.5.0`）
1. 安装包内 `apk/TrimeVoiceIme-v1.5.0-arm64-v8a.apk`（仅 `arm64-v8a`，**无联网权限**）。
2. 打开桌面图标 **「Trime 本地语音」**，授予 **麦克风权限**。
3. 下载离线语音模型并解压放入设备：
   - 下载地址：`https://github.com/k2-fsa/sherpa-onnx/releases/download/asr-models/sherpa-onnx-sense-voice-zh-en-ja-ko-yue-int8-2024-07-17.tar.bz2`
   - 放置路径：`/sdcard/Android/data/com.gboard.voiceime/files/models/sensevoice/`（需包含 `model.int8.onnx` 与 `tokens.txt`）
   - 校验 SHA-256：
     - `model.int8.onnx`：`c71f0ce00bec95b07744e116345e33d8cbbe08cef896382cf907bf4b51a2cd51`
     - `tokens.txt`：`f449eb28dc567533d7fa59be34e2abca8784f771850c78a47fb731a31429a1dc`
4. 在 **系统设置 → 输入法** 启用 **「Trime 本地语音」**，并在 Trime → **常规 → 首选语音输入** 中选中 **「Trime 本地语音」**。

---

## 三、日常使用速查

### 1. 顶部工具栏（从左到右）

| 图标 | 点按 | 长按 |
|---|---|---|
| 四宫格 `⊞` | 打开快捷工具面板（语音/翻译/单手/简繁/全半角/标点/配色/部署） | 直达 Trime 设置 |
| 剪贴板 `📋` | 打开剪贴板与收藏夹 | — |
| 光标/编程 `→\|←` | 进入紧凑 5 行 **编程与方向全功能板**（`Ctrl`/`Alt`/`Shift` 自动回弹） | 直达「编程」符号面板 |
| 翻译 `文A` | 弹出 Gboard 风格 **智能避让悬浮翻译条**（免复制选区、剪贴板自动翻译、原位替换/追加） | 直开完整 Google 翻译 App |
| 设置 `⚙` | 打开 Trime 设置 | 原地弹出配色切换框 |
| 键盘 `⌨` | 收起键盘 | 打开 7 列全量表情与符号面板 |
| 圆形麦克风 `🎤` | 秒切 **本地离线语音 + 实时边说边译面板** | 直开 **Google AI（Gemini）** |

### 2. 微信 / QQ / Chrome 实时翻译与语音联动

- **实时边说边译（推荐）**：点 `🎤` → 点左上角 **`译`**（亮起 **`译·开`**）→ 点右上角 **`→英`** 快切目标语种（`英 / 中 / 日 / 韩 / 法 / 德 / 西`）→ 直接说话，双行预览 `原文 / → 译文`，并直接通过原生 `InputConnection` 无缝追加进输入框，不遮挡、不依赖无障碍、自动补英文单词空格。
- **悬浮翻译条（`文A`）**：打字或切入 `🎤` 说话均实时出译；靠近键盘下沿的输入框会自动抬升避让并切换为四角圆角悬浮卡片。若聊天软件（如微信/QQ）版本不同导致高度偏差，**上下拖动顶部小横条** 即可按应用永久记忆高度，**双击小横条** 恢复自动避让。
- **翻译条内语音联用**：在悬浮翻译条内直接点 `✓` 或 `←` 关闭后，语音面板会自动退回 Trime 键盘，不会误开麦克风。
- **语音一键转悬浮条**：长按语音面板 **`译`** 胶囊，自动收尾尾音并携带文本进入悬浮翻译条。
- **免复制选区精确替换**：在输入框选中一段文字 → 点 `文A` → 自动抓取并自动交换语种 → 点 `✓` 精确替换原选中片段。

---

## 四、常见问题

1. **升级或强行停止「Trime 翻译」后悬浮条不再自动避让/粘贴？**
   Android 会在覆盖升级或强行停止后自动关闭无障碍服务。请重新在系统 **无障碍（辅助功能）** 中确认 **「Trime 翻译一键上屏」** 为开启状态。
2. **开启 `译·开` 后断网或未下载离线包怎么办？**
   会自动回落本地 **ML Kit 离线包**（需提前下载对应语种）；若对应语言包缺失，会自动回退上屏原文，不会丢字。
3. **按 `Ctrl`/`Alt` 后方向键不回弹？**
   请在 Trime **虚拟键盘** 设置中关闭 **`hook_shift_arrow`**。
4. **打开「忽略系统手势边衬区」后底部 `v` 和 `⌨` 按钮重叠？**
   这两个按钮由系统导航栏绘制，请保持该选项**关闭**；如需隐藏可在 ColorOS 系统导航方式设置中关闭键盘快捷按钮。
5. **需要为其他分辨率/DPI 的手机调整 7 列表情宽度？**
   下载 **完整源码版**，使用 `scripts/gen_theme.py` 按手机逻辑宽度重算 `single_width` 后重新生成主题。
