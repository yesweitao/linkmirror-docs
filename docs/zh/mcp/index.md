# MCP 服务器（AI 自动化接入）

LinkMirror 内置符合 **MCP（Model Context Protocol，Streamable HTTP + JSON-RPC 2.0）** 规范的设备能力网关。开启后，你可以把本机以及主控端已连接的远程 Android 设备、SSH 主机、Fastboot 硬件统一安全地开放给支持 MCP 的 AI 客户端（如 Cursor、Claude Code 等）。

---

## 本章导航

- [服务启停与四大接入渠道](setup-and-channels.md)：开启服务、获取 Bearer 令牌，以及通过 ADB 转发、局域网、Tailscale 专网或 Relay 虚拟网接入。
- [工具能力、作用域与外部聚合](tools-and-security.md)：了解核心版（11 工具）/ 完整版（18 工具）策略、`SKILL.md` 约束技能与脚本、大输出资源引用、外部 MCP 聚合、设备与目录锁定和人工审批。
- [客户端接入示例](clients.md)：Cursor / Claude Code JSON 配置与命令行连通性验证方法。
