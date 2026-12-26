# 工具能力、作用域与外部聚合

## 1. 工具暴露档位：核心版 vs 完整版

为控制 AI 对话的上下文体积，LinkMirror MCP 默认采用渐进式工具披露：

- **核心版（默认，11 个工具）**：
  默认向客户端暴露高频聚合工具：`device`、`ui`、`screen`、`fs`、`app`、`shell`、`log`、`diagnose`、`read_ref`、`agent_link`、`tool_search`。
  当 AI 需要剪贴板、通知、密钥输入、锁屏解锁、Fastboot 或异步长任务能力时，可通过 `tool_search` 动态激活隐藏分组：
  - `content`：`clipboard`、`notify`
  - `security`：`input_secret`、`device_unlock`、`fastboot`、`ebpf`
  - `async`：`task`
- **完整版（18 个工具）**：
  如果希望 AI 客户端连接时一次性看到全部 18 个内置工具，可在 MCP 页面 **「工具暴露策略」** 中切换为 **「完整版」**（客户端也可通过请求参数 `?profile=consolidated` 或请求头 `X-MCP-Profile: consolidated` 动态覆盖）。
  MCP 服务运行于独立 `:mcp` 守护进程（暴露 `/healthz` 存活探测），主进程崩溃或重启时监听端口不掉线。
- **eBPF 抓包与 UID 转发自动化**：
  `ebpf` 工具覆盖探测、启停、检索、cURL/DSB/HAR 1.2 导出、会话自诊（`diagnose`）、请求 `diff` / 免证书 `replay`，以及 `forward_status` / `forward_start` / `forward_stop`（支持局域网 `DNAT` 与专有虚拟网 `10.248.x.x` 桥接，可直接传 `package` 或 `target_uid`），详见 [eBPF 抓包与 UID 转发](../features/ebpf-capture.md)。
- **后台虚拟屏 Agent 闭环（不抢前台）**：
  通过 `device` 的 `virtual_start` / `virtual_status` / `virtual_stop` 动作可在设备后台创建独立虚拟显示屏运行目标应用，并将 `ui(dump/tap/type)`、`screen(shot)` 与 `input -d` 作用域绑定至该虚拟屏，不打断用户 Display 0 前台使用。
- **Skill 混合自愈模板**：
  `ui` 工具新增 `export_skill`（导出脱敏模板，清除 `secret` 参数默认值）、`import_skill` 与 `patch_skill`（按 `step_id` 热修锚点）。回放时支持 `verify_after` 状态断言；当无障碍节点漂移或被屏蔽时，自动回退 OCR 视觉定位（`ocr_heal`）并在断言失败时返回紧凑候选锚点提示。
- **`SKILL.md` 约束技能与配套脚本（内置 5 条默认技能）**：
  当接入大量第三方 MCP 工具后，可在 MCP **「技能 → 约束技能」** 中通过 `SKILL.md`（Frontmatter + Markdown SOP）收口允许工具范围、优先顺序、禁用项与敏感操作确认门禁，并可挂接 ADB/SSH 预处理脚本减少模型数据搬运：
  - `third-party-triage`（第三方 MCP 工具收口与路由，附 `filter_summary.py`）
  - `device-debug-sop` v1.1（多步联调与排查 SOP：优先后台虚拟屏打开目标应用与快捷接口，非必要不打开客户端前台，附 `diag_summary.sh`）
  - `build-artifact-verify`（构建产物校验与部署 SOP，附 `artifact_check.sh`）
  - `format-safety-gate`（格式检查与敏感操作确认门禁，附 `precheck_text.py`）
  - `local-script-offload`（跨工具与本地脚本预处理，附 `log_digest.py`）
  启用的技能会同步注入 `initialize.instructions`，并通过标准 `prompts/list` & `prompts/get`、`resources/list` & `resources/read`（`linkmirror://skill/<id>` 及 `/script/<name>`）与 `tool_search(action="skills|skill_read|skill_run|skill_import")` 或 `tool_search(action="search", skill="<id>")` 暴露给 AI 客户端。界面内支持 **手动添加**、**文件导入**（`.md` 或含 `scripts/` 的 `.zip` 技能包）与 **GitHub 导入**（支持 `raw`/`blob`/`tree`/`repo` 链接及 `owner/repo[/path]` 简写，可选临时 Token，不落盘）。
- **`SKILL.md` 自然语言生命周期与沉淀闭环**：
  启用 **「自动沉淀技能草稿」** 后，回合结束会自动生成脱敏的五节自然语言 `SKILL.md` 草稿（`入口 / 步骤 / 易错点 / 完成判据 / 交还时机`），按 **`待确认 → 试用 → 常用 → 已停用`** 流转：需人工点击 **「确认试用」** 才会生效，试用成功 1 次自动晋升常用；仅当技能已读且在目标端执行时归责，连续失败 3 次自动停用（网络/超时/人工急停不误判）。
- **大输出分页引用（Resources）**：
  当日志抓取或长文件读取超过单次返回阈值时，结果会自动保存为 `linkmirror://ref/...` 引用句柄，AI 客户端可通过 `read_ref`（支持分段与正则过滤）或标准 `resources/list` / `resources/read` 协议按需读取。

---

## 2. 外部 MCP 聚合网关

在 MCP **「服务与认证」** 页签底部的 **「外部 MCP 聚合」** 卡片中，你可以登记其他第三方 HTTP MCP 服务地址：

- 支持选填外部服务 Bearer 令牌（经 Keystore `AES-256-GCM` 加密保存）并按需开启独立调用审批；
- 默认采用 **渐进检索（`tool_search`）** 暴露外部工具以节省 AI 上下文，支持多词、同义词、参数名检索与紧凑参数签名；
- AI 客户端只需连接 LinkMirror 一个入口，即可穿透四大接入渠道统一调用本机与外部聚合工具。

---

## 3. 安全作用域与人工审批

切换到 MCP 页第二个分段 **「权限与作用域」**：

- **设备锁与工作目录锁**：可将 AI 的操作范围严格限定到指定某一台已连接设备以及特定远程目录前缀，禁止越权访问其他设备或敏感路径。
- **二次确认与审批策略**：默认对敏感操作、文件写入、软件安装等动作在手机端弹出确认弹窗或通知栏审批按钮；在受控的本地实验环境中可按需调整审批级别。
- **实时审计日志**：切换到第三个分段 **「审计日志」**，可查看每次工具调用的名称、耗时、执行结果状态与摘要。

---

## 4. 外部代理安全契约、特权通道与任务悬浮岛

- **安全隔离与回合生命周期**：
  - 保留名黑名单严禁外部上游或第三方工具冒用内置工具名与保留分组；
  - 所有外部上游工具强制标记 `trusted=false`，遇 `destructiveHint` 或开启审批时一律收敛为 `DANGEROUS`；
  - 短期凭据支持经 `0600` 受限文件原子落盘（避免暴露于命令行或环境变量）；
  - 支持通过 `_meta["linkmirror/caller"]` 或 `X-LM-Session-Id`/`X-LM-Run-Id` 追踪回合，并提供幂等 **`POST /mcp/run-end`** 与 `notifications/linkmirror/run_end` 清理入口。
- **统一后台特权通道**：在 **「技能 → Agent 协作与特权通道」** 中提供 `关闭 / Shizuku / Sui / Root / ADB` 五档显式选择与实时探测（推荐值仅提示，不静默变更配置）。
- **任务态轻量悬浮岛**：外部 Agent 执行长任务或触发审批时，自动在顶层展示三档轻浮层（`ORB` 小球 / `CAPSULE` 胶囊 / `CARD` 展开卡片），支持查看步骤、直接允许/拒绝审批、发送插话（经 `_meta["linkmirror/user_note"]` 回传）与一键急停；空闲零窗口、支持键盘避让。
