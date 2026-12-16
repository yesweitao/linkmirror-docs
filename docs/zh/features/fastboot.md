# USB Fastboot 刷机

通过 OTG 数据线连接两台手机，LinkMirror 可以充当随身手机端刷机工具，在没有电脑的情况下完成设备变量检查、Bootloader 解锁与分区镜像刷写。

---

## 操作步骤

### 1. 让被控端进入 Fastboot 模式

- **开机状态下**：连上 ADB 后在终端执行 `adb reboot bootloader`，或在设备快捷操作中重启至 Bootloader。
- **关机状态下**：按对应机型物理组合键（常见为「电源键 + 音量下键」）开机进入屏幕显示 `FASTBOOT` 的界面。

### 2. 物理连接与识别

1. 用全功能 OTG / 双头 Type-C 数据线连接主控端与进入 Fastboot 模式的被控端（主控端需开启系统 OTG）。
2. 主控端弹出 USB 访问权限申请时点击 **确定**。
3. 打开 LinkMirror **「连接」** 页，顶部 USB 识别卡片会自动探测总线（从 ADB 发起重启跳转 Fastboot 时也会自动进入等待重连态），识别到后卡片徽标会变为琥珀色 **FASTBOOT**，点击 **「连接 Fastboot」** 建立连接。

### 3. 一键快捷查验指令

连接后，Fastboot 卡片下方横向快捷栏支持一键执行常用查询与重启操作：

- **查验变量**：`getvar:all`（查看全部设备变量、机型代号 `product` 与当前活动槽位 `current-slot: a/b`）、`getvar:version`、`getvar:unlocked`、`oem device-info`。
- **电源控制**（红色高亮防误触）：`reboot`（正常重启）、`reboot-bootloader`（重启到 BL）、`reboot-recovery`（重启到 Recovery）。

### 4. 在 Fastboot 终端刷写分区

1. 切到 **「终端」** 页，点击左上角 **「终端控制」** 下拉菜单，选择 **「Fastboot 硬件直连」**。
2. 点击右上角 `⋮ → 命令宏`，在分类中选择 **「Fastboot刷机」** 或 **「刷机救砖」** 一键填入常用指令，或直接输入完整命令：
   - 查看当前活动槽位：`fastboot getvar current-slot`
   - 解锁 Bootloader（视厂商而定）：`fastboot flashing unlock` 或 `fastboot oem unlock`
   - 刷写内核或修补镜像：`fastboot flash boot /sdcard/.../patched_boot.img` 或 `fastboot flash init_boot_a ...`
   - 刷写完成后重启：`fastboot reboot`

!!! danger "刷机安全须知"
    1. 首次解锁 Bootloader（`flashing unlock` / `oem unlock`）会清空被控端内部存储中的**全部用户数据**，操作前务必做好重要资料备份。
    2. 刷写 `boot`、`init_boot`、`vbmeta` 等核心分区前，请先通过 `getvar:all` 核对设备代号、当前系统版本与 A/B 槽位，刷入不匹配的镜像会导致无法开机。
    3. 刷写过程中切勿晃动、拔掉数据线，并确保两台设备电量充足。
