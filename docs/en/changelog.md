# Changelog

Release history for the LinkMirror Android client and companion relay server. Click **Changelog** on the homepage to open a quick popup summary, or browse the complete log on this page.

---

## v2.7.21 (2027-01-02)

- **Stability & Coroutine Fixes**:
  - Fixed Shizuku/Sui cold-rebind hang after self-upgrade (`PackageReplacedReceiver` async warmup, 5s bind dedup lock in `ShizukuPrivilegedEngine`, `4s` warmup wait in `McpAdbGateway`), cutting unattended self-upgrade recovery from `>120s` to `~5s`.
  - Rethrew `CancellationException` across `LocalAdbLoopback` (13 sites) and `LanAdbScanner` (2 sites), locking the error-hygiene `suspend` swallow ratchet at `0/0`.
  - Fixed `IllegalArgumentException` in `ColorOsWindowLayout` when floating frame thickness is `<1dp`.
- **Workbench Refactors & UI Modularization**:
  - Refactored the eBPF capture workbench into **Traffic / Diagnose / Tools** tabs with helper tests and removed `EcaptureConfigDialog.kt`.
  - Added `LayoutAutomationAnalyzer`, the **Automation & MCP preset** tab, and tests to Layout Inspector; removed `LocalWireframeView.kt`.
  - Split `RelayHubDialog` into 4 tabs (**Devices / Network / Agent / Settings**), and decomposed `MainActivity`, `AdbPairDialog`, `ScrcpyScreenView`, and dual-pane file/app bridges.
- **Build Stack, Modularization & Companion Assets**:
  - Added `gradle/libs.versions.toml`, upgraded to **Gradle `8.14.9`** and **R8 `9.1.57`** (cleared 305 Kotlin `2.4.0` metadata warnings), extracted pure-JVM `:core:common`, `:core:protocol`, and `:core:transport` modules, and enabled 4-job GitHub Actions CI.
  - Added `server/relay/go.mod`, untracked prebuilt relay binaries, and added cross-end protocol constant sync (`39` constants), stale `lm_server.jar` guard, `tools/deobfuscate.py`, and `tools/smoke_13t.py`.
  - Published companion **ViewHook `v1.2.2`**, refreshed all 6 dark-mode homepage showcase screenshots, and removed retired built-in `tsnet` / `10808` copy.

## v2.7.20 (2027-01-01)

- **Fixed Layout Inspector Crash**:
  - Updated `LocalWireframeView.glassTopBg()` to iterate `1 until numberOfLayers` when applying `LayerDrawable` insets, resolving `ArrayIndexOutOfBoundsException: length=2; index=2` introduced when Calm Microcrystal 4.0 reduced the glass drawable from 4 layers to 2.
- **Fixed Local Accessibility Mode `windows_unavailable` Error**:
  - Added `finally { proc.destroyForcibly() }` to `LinkMirrorPrivUserService.execDuplex()` stdin teardown so dead/closed duplex pipes never leak zombie `q.UiServer --stdio` processes holding Android's single `UiAutomation` slot.
  - Added `isAutomationConnected()` verification in `UiServer.connectAutomation()` with automatic disconnect and flagless retry when `id=-1` fails to bind, disconnecting cleanly instead of lingering on failure.
  - Updated `RemoteUiEngine` to close, clean stale servers, and retry once on `windows_unavailable`; replaced `toybox pkill -f` with `MicUplinkEngine.buildSafeServerKillCommand()` (`grep -al` safe cleanup) in both `RemoteUiEngine` and `AdbSessionManager`.

## v2.7.19 (2027-01-01)

- **Calm Microcrystal 4.0 Rimless Frosted Glass**:
  - Removed bright/random specular rim streaks, nested borders, and redundant dividers across the app; focused inputs and 6-digit pairing boxes now use borderless soft ice-blue washes.
  - Removed remaining borders from the Connection `Relay` service pill, `CrystalNoticeBanner` (including Relay test-connection result banners), floating feedback snacks, and About link rows; split portrait Settings into 3 floating cards, streamlined header status pills, and de-duplicated MCP badges, governance, and `SKILL.md` cards.
- **Dual-Pane File Type Vector Icons, Simplified Licenses & About Refresh**:
  - Added and refreshed 24×24 vector icons with semantic tints for folders, parent folder, APKs (cube), archives (zipper box), images, video, audio, code/config, and documents, plus updated dual-pane view and 3-node MCP icons.
  - Simplified `THIRD_PARTY_LICENSES.txt` to retain only license URLs and additional components, and updated About LinkMirror core capabilities (removed retired Tailscale mesh wording; added `Sui/Shizuku`, pure `Root`, Opus intercom, standalone `SMB/SFTP/FTP/FTPS/WebDAV`, archive editing, `.lmab`, eBPF, and native `SKILL.md` handlers).
- **Fixed Intercom / Virtual Mic / Audio Injection Disconnects & Audio Source Reset**:
  - Reused `FakeContext` (with `getAttributionSource()`) in `MicServer` to eliminate Android 12+ `uid=2000` `AudioFlinger EX_SECURITY` rejections and surfaced real initialization errors.
  - Updated `MicUplinkEngine` to share the `uid=0` daemon for intercom when rooted, fixed `trap '' HUP` quoting inside `su -c` and v2 framing/keepalive on PCM fallback, replaced `toybox 0.8.15` `pkill -9 -f` self-kill (`137`) and Android 11 `tr` spin with `grep -al` safe cleanup (including `RemoteAudioEngine` and `ScrcpyManager.destroy()`), and added fast-fail handling for deterministic `'E'` handshake errors.
  - Seeded `ScrcpyManager` audio capture mode from saved preferences on connect and rearranged the audio source selector into three equal-width pills.

## v2.7.18 (2027-01-01)

- **Grouped Persistent Port & Strengthened Pure Root Mode (Port-Free First)**:
  - Moved **Persistent Port** from Settings into the **ADB / Wireless Pairing** dialog and updated privileged-channel recommendation priority to `Sui > Shizuku > ADB > Root` (with a live recommendation badge in `McpGovernanceCard`).
  - Added `LocalRootBackend` and `ProcessDuplexSession` so pure `Root` mode supports streaming file I/O, app ops, Logcat, duplex `UiServer`, and `ViewHook` probes without silently crossing modes.
- **Enhanced `SKILL.md` & Scripts UI + Native Built-in Python Handlers**:
  - Reused `CrystalCodeEditor` / `CodeSyntaxEngine` to deliver rendered Markdown preview, YAML frontmatter & code-fence highlighting, read-only script preview (`readOnly`), pinch-to-zoom, adaptive wrapped line counts, optional word-wrap (synced with `editorWordWrap`), and fullscreen toggle; removed the empty bottom gap in `Run Skill Script`.
  - Added `McpSkillNativeHandlers` to execute the 3 built-in `.py` scripts (`precheck_text.py` / `log_digest.py` / `filter_summary.py`) natively in `:mcp` (`runtime="native"`, zero `python3` / Root / Termux required for clients such as RikkaHub); fixed hardcoded `SSH` temp dir to `${TMPDIR:-/tmp}`, added Termux interpreter probe, and explicit `runtime_unavailable` errors for external `.py`/`.js`.
- **Release Assets on GitHub Releases + Cloudflare Edge Cache**:
  - Migrated large downloads to public `yesweitao/linkmirror-docs` GitHub Releases with `assets-manifest.json` and `tools/docs_release_assets.sh`, paired with Cloudflare Worker edge caching (`s-maxage=86400`, `Range` passthrough, D1 download counts) and direct GitHub fallback URLs.

- **Full Shizuku / Sui Binder IPC Local Privileged Backend (Phases 1–3)**:
  - Integrated `dev.rikka.shizuku:api/provider:13.1.5` with an isolated AIDL `UserService` (`ShizukuProvider` bound only in the main process, never duplicated in `:mcp`; skips unnecessary `5555/5556` loopback promotion when `SHIZUKU`/`SUI` is active and never silently invokes `su`).
  - Routed local file ops, app management, Logcat (`execStream`), archive rewrite, code editor, image preview, MCP (`LOCAL`), and local layout inspector through `LocalPrivilegedExecutor`.
  - Added `execDuplex` bidirectional pipes for persistent `q.UiServer` (`4ms` warm reads), `openArgvStream` streaming `screencap` (bypassing the 1MB Binder cap), zero-temp `installPackageStream`, and direct `IPackageManager` / `IActivityManager` / `IPermissionManager` Binder calls for fast package listing, force-stop, and automatic `WRITE_SECURE_SETTINGS` grant.
- **Pure-Kotlin Archive Viewer, Image Preview & Extraction/Delete Speedups**:
  - Added zero-dependency ranged `ZIP`/`TAR`/`TAR.GZ` browsing (`SeekableByteSource` + LRU cache), atomic in-place editing via `CodeEditorModal`, and a shared zoomable `ImagePreviewDialog` for both the file manager and archives.
  - Added an **extract-to-subfolder** toggle, 128KB reused buffers, `LOCAL` native `ZipFile` fast path, lexical Zip Slip guards, and batched/concurrent multi-protocol deletion (`Files.walkFileTree`, chunked `rm -rf --`, 4-worker WebDAV).
- **Focused Gesture-Back & Local Pane Empty-State/System-Dir Fixes**:
  - System Back and in-pane right-swipe (`>=64.dp`) apply strictly to the focused pane when expanded, collapsing the card at root with a `1.dp` Calm Microcrystal focus ring.
  - Unified file-pane loading, disconnected, and empty states into mutually exclusive branches to eliminate overlapping text, and routed system directory listing, deep search, and restricted file reads through `LocalPrivilegedExecutor` (working across Shizuku/Sui/ADB/Root with streaming reads to avoid the 512KB Binder cap).
- **Local/Root `chmod`, Scoped Storage Browsing & Shizuku/Self-Install Fixes**:
  - Enabled the `chmod` context action for `LOCAL` (system root & internal storage), `ADB`, and `SFTP` (no longer shown for unsupported `REMOTE_FS`), added current-mode detection/prefill (including `suid`/`sgid`/`sticky`) and strict octal validation, `Os.chmod` fast path with privileged fallback, and real stderr reporting on `LOCAL`/`ADB`.
  - Updated `loadLocal` to route `Android/data`, `Android/obb`, and empty `listFiles()` results through `openArgvStream` streaming `ls` (bypassing the 512KB Binder cap), standardized single-quote shell escaping, and surfaced real load errors instead of generic empty-directory text.
  - Eliminated `Shizuku/Sui` cold-start races against port `5555` across `App`, `PackageReplacedReceiver`, boot self-heal, `LogcatSessionManager`, `.apks` install, `pair_wifi`, and MCP scope picker; fixed remote self-replace disconnect false failures and `59%` progress freeze.

## v2.7.11 (2026-12-31)

- **Fixed USB Wired Streaming Stutter (Prefer Local `TCP:27600` Over `exec:` PTY)**:
  - On some Android 14 `adbd` builds (when `CMD_CNXN` advertises no `features=`), `exec:` still allocates `/dev/pts/N`, where `n_tty_write` slices `22KB` video writes into `~1.87KB` `A_WRTE` chunks; combined with per-packet async USB `A_OKAY` round-trips, throughput collapsed to `~5 Mbps` with `612–1,836ms` sender stalls and `q_cleared=7–56` frame drops.
  - `ScrcpyManager` now connects USB streams directly to `ScreenServer` on `127.0.0.1:27600` (`openTcpStream(27600)`, keeping `exec:` as fallback) with lifecycle/generation guards. At `1088×2432@60fps / 16Mbps + audio`, connection takes `7ms`, peak flush drops from `1,836ms` to `7–10ms`, 10s throughput reaches `35.2MB`, and both `q_cleared` and `discardFps` drop to `0` (preserving the USB zero future-timestamp redline).
- **Fixed USB OTG Unplug 100% CPU Spin & USB FD Leaks**:
  - After unplugging, `usbdevfs` returns `POLLERR/POLLHUP` causing `requestWait(500ms)` to return `null` in 0ms; added consecutive fast-null (3× `<50ms`) and fast-timeout (5× `<20ms`) circuit breakers with automatic `close()` in `UsbBulkInReader`, plus matching 5× fast-error protection in fallback `bulkTransfer` and `AtomicBoolean` idempotency for `UsbAdbTransport.close()`.
  - Ensured `transport/connection/fastbootDriver.close()` runs in `AdbConnection`'s receiver `finally` block and `AdbSessionManager.handleDeviceDisconnected()`, and tracked pending USB transports across mid-handshake detach in `connectToUsbDevice()`.
- **Hardened Fastboot Driver & USB Authorization (Verified on Real Hardware)**:
  - Updated `FastbootDriver.downloadStream()` to write in `16KB` `usbfs`-safe chunks with a full-write offset loop (preventing silent short-write corruption and 0-byte infinite loops), tolerate `INFO/TEXT` frames before `DATA`, added `TEXT` 4-byte prefix handling globally, and fixed `close()` to call `releaseInterface()` before `connection.close()`.
  - Widened `UsbDeviceManager.requestPermission()` timeout to `30s` with a `hasPermission()` check before reporting timeout, accommodating two-step system USB prompts.
  - Switched `McpAdbGateway.fastboot()` to `driver.executeLine(command)` so `devices`, `reboot` power-cut tolerance, and critical-partition guards work consistently via MCP.
- **Faster `lm_server.jar` Push & Tighter USB Latency Cap**:
  - Added gzip-compressed server jar push with atomic POSIX unpack, SHA-256 verification, and direct-push fallback (shared by `RemoteTouchEngine` and `RemoteUiEngine`), and compacted pure diagnostic log strings (`lm_server.jar`: `230,128 B` raw / `~119.5 KB` gzip wire push, `-48.1%`).
  - Tightened `ScrcpyManager` USB lag fuse from `800ms` to `250ms` (`384KB * burstScale` floor).
- **Android 9–11 Wireless Pairing Compatibility**:
  - Verified on Android 11 (API 30) that `com.android.org.conscrypt.Conscrypt.exportKeyingMaterial` is blocked by ART `hiddenapi` blacklist for normal app reflection, so bundled `Conscrypt 2.7.0` (`11.02 MiB` APK) is retained to keep Android 9–11 client-side wireless pairing reliable.

## v2.7.10 (2026-12-30)

- **Major APK & Server Jar Size Reduction (`18.08 MB → 11.55 MB`, `-36.1%`)**:
  - Excluded unused BouncyCastle PQC/x509 property tables (`org/bouncycastle/**`, `-1.23 MB`) pulled in by `smbj`, while keeping `META-INF/services/**` and `org/conscrypt/conscrypt.properties`.
  - Enabled `packaging.dex.useLegacyPackaging = true` to deflate `classes.dex` (`-5.28 MB`) while keeping native `.so` libraries 16KB page-aligned and verified by `LMSEAL2`.
  - Upgraded `StrCodec` across build, app, and server jar to seed-derived 16B XOR + shuffled 64-char Base64 over UTF-8, reducing main `classes.dex` string data by `559,522 B` (`-30.5%`) and raw `assets/lm_server.jar` from `279,108 B` to `235,972 B` (`-43,136 B` / `-15.5%`).
- **Server Deduplication & Default-Off Debug Log Toggle**:
  - Added `ServerUtils` to deduplicate `bypassHiddenApiRestrictions`, `getSystemContext`, and `applyLocalImePolicy`, removed unused `--all-displays` handling from `UiServer`, and excluded `ServerUtils.java` / `UiServer.java` from the main APK source set.
  - Added a **Server Debug Logs** toggle (off by default, takes effect on reconnect) inside Settings → Diagnostics Snapshot; when off, `/data/local/tmp/lm_*.log` files are not created, `System.err` is silenced without affecting protocol streams, and log trimming/tailing are skipped.
- **Community & Mobile Homepage Polish**:
  - Added **Telegram Group** links in the Android About dialog and documentation site (ZH/EN home, feedback page, and global footer), and refined the mobile (`≤600px`) hero Download / Deploy Relay button layout and styling.

## v2.7.9 (2026-12-30)

- **Standalone Remote File Storage Protocols (SMB / SFTP / FTP / FTPS / WebDAV)**:
  - Added **Add** and a **Standalone Remote Storage** section in the dual-pane File Bridge source sheet covering **SMB (SMB2/SMB3)**, **SFTP** (reusing JSch and SSH profiles), **FTP**, **FTPS (explicit/implicit TLS)**, and **WebDAV (HTTP/HTTPS with Basic/Digest auth and self-signed cert toggle)**.
  - Added a pinned **Test Connection** bar with inline feedback; unified routing under `PaneSourceKind.REMOTE_FS` with browsing, upload/download, mkdir/rename/delete, text editing, and zero-disk cross-pane relay. WebDAV uses a pure-Kotlin HTTP/1.1 `Socket`/`SSLSocket` client for `PROPFIND`/`MKCOL`/`MOVE`/`COPY`; FTPS performs data-channel TLS handshake after `125`/`150` replies.
  - Encrypted credentials at rest with `SecretStore` (`AES-256-GCM`) and integrated `remote_storage_profiles_prefs` into `GlobalBackupManager` (decrypted to portable payloads inside encrypted `LMENC3` backups and freshly re-encrypted on import with live pool reload).
- **App Manager Full Backup/Restore, Keep-Data Uninstall & Batch Clear Data**:
  - Added optional **keep-data** uninstall (`-k`) for single and batch actions, plus double-confirmed **batch clear data** on both local and remote app panes.
  - Added Root **full app backup & restore** (`.lmab` format, single and batch, cross-device source/target selection), escaping isolated mount namespaces via `su -mm -c`, preserving data root inodes, setting `2771` on `cache`/`code_cache`, and restoring SELinux MLS contexts recursively with `chcon -hR`.
  - Aligned the Full Restore refresh button vertically with the `44.dp` directory field and fixed transparent disabled state rendering in `SoftCircleIconButton`.

## v2.7.8 (2026-12-30)

- **Mirror Expand Stability & Expanded Toolbar Glass Fix**:
  - Replaced mismatched `AnimatedVisibility` vertical shrink/expand animations with a single-frame atomic swap between header card and `ScrcpyExpandedToolbar`; enabled `GraphicsLayer` blur directly on the toolbar over the background strip without forcing a `SurfaceView → TextureView` swap on expand, keeping 120Hz `SurfaceView(BLAST)` active and eliminating the Android 16 `Skia (Vulkan)` stale `TextureLayer` top-left offset bug and solid-background flicker after closing clipboard.
  - Kept on-demand `TextureView` hot-swap for `MirrorResetZoomPill` (when zoomed in) and overlays/sheets/inspector, plus `syncChildBounds` and `invalidateOutline()`.
- **Terminal Stability, Card Alignment, Font Persistence & Block/Box Glyphs**:
  - Added `DEC Mode 2026` synchronized output, fixed `CSI 2J/3J` and `?1048`, added `SIGWINCH` redraw freeze, skipped height-only `SIGWINCH` on main screen, deduplicated `resizePty` across `SSH`/`ADB`/`LocalPTY`, and raised the SSH read buffer to `32KB`, preventing CLI full-session reloads on expand/restore and IME toggle.
  - Aligned the split terminal outer card with the bottom file drawer card (`metrics.pageHorizontalPadding`) while keeping a full-width rounded inner canvas (`4.dp` safe text margin) and matching fullscreen column width (`pageHorizontalPadding + 4.dp`).
  - Persisted terminal font size (`key_terminal_font_size_sp`, `7f..20f`) and restored it before first layout in `AndroidView.factory`, preventing resets when expanding the file drawer.
  - Rendered Unicode block/box-drawing glyphs (`0x2500..0x259F`) in exact 1-cell slots with rounded pixel boundaries for shade blocks (`░/▒/▓`), fixing quota progress bar overflow and `0.5px` overlap seams; changed the shortcut dialog to wrap height cleanly.

## v2.7.7 (2026-12-29)

- **Default `SurfaceView` with On-Demand `TextureView` Hot-Swap & Multi-Tab Black-Screen Fix**:
  - Restored zero-copy `SurfaceView` as the default render engine while transparently hot-swapping in place to a pre-warmed `TextureView` (`DualMainCanvasHost` + `swapRenderSurfaceInPlace`) whenever dialogs, sheets, menus, or the layout inspector open—keeping full in-process `GraphicsLayer` liquid glass blur.
  - Removed stale solid-background gating on the remote tab's bottom nav bar and side rail so navigation bars stay translucent across all tabs.
  - Fixed black screens returning from background on any tab (`STATUS`, `TERMINAL`, `MCP`, `SETTINGS`, `MIRROR`) by isolating the standby `TextureView`, preserving `SurfaceView` visibility during tab transitions, replaying cached `SPS/PPS/IDR` in `setSurface()`, and adding a `650ms` keyframe retry.
- **Virtual Display Reliability Fixes (`ScreenServer` + `ScrcpyManager`)**:
  - Skipped no-op `cmd=12` encoder rebuilds (emitting `LMRB#<gen>`, repaint, and forced IDR), fixing permanent 0-frame stalls on static apps such as Settings.
  - Queued `cmd=11` / `cmd=13` commands arriving before `LMVD` readiness and drained them post-handshake; added `injectSyncFrameForce()` for static VD activation; logged `isSecondaryDisplaySupported()` and EGL retarget errors explicitly.
  - Cleared residual VD fields on source switch, prevented `com.linkmirror.app` self-nesting on VD switch-back, and bumped `fetchVirtualDisplayApps()` timeout to `12s` with retry.
- **Background Floating Window & Calm Microcrystal UI Polish**:
  - Enabled auto-floating from **all 5 tabs** (removed the mirror-only gate) while adding `!hasWindowFocus()` and `isDeviceLocked` guards so notification shades do not false-trigger; added cached keyframe replay and repaint inside `bindFloatingMirrorSurface()` for instant video from non-mirror tabs.
  - Fixed second-tap closing on the floating window `...` overflow menu (and other anchored popups) caused by `ACTION_OUTSIDE` clearing `activePopupTag` before `onClick`; switched the non-blur top capsule pill fallback to translucent frosted tint (`0.76→0.68` light / `0.72→0.80` dark).
  - Unified `PRIMARY`, `DANGER`, `ModernMiniSwitch`, and active `CrystalMiniActionButton` tokens to cohesive translucent microcrystal glass, plus `cardGlassFillBrush` strips for audio-file and unlock bars (leaving the bottom nav bar pill original).
  - Simplified the remote standby empty state to icon + Start Mirror button, removed the `"ADB Devices"` title/count bubble in favor of 4 symmetric pills, enforced single-line ellipsis on `CrystalTextField` placeholders with shorter Relay URL/Key hints, and converted Relay settings to explicit manual **Discard / Save** (`RelayConfigDraft`).

---

## v2.7.6 (2026-12-28)

- **Universal Multi-Mode Screen Unlock (Pre-Recorded Gestures, 4-Tier Speed, Calibration & PIN/Password)**:
  - Added **pre-recorded unlock gestures** (`UnlockGesture.kt` / `GestureRecordDialog`) via `getevent -t` streaming capture with multi-stroke gap handling and `SecretStore` (`AES-256-GCM`) encrypted persistence (never logs coordinates; cleared on device deletion).
  - Added **4-tier unlock speed** (`0.75x` / `1.0x` / `1.6x` default / `2.5x`) with angle-based corner-preserving simplification; relay links (`RELAY:`) replay via single-shell batched `input motionevent`.
  - Fixed **ColorOS / Android 14** `mAodShowing=true` detection and central swipe-up bouncer wakeup, plus **Android 17** top-level `isKeyguardShowing` parsing.
  - Unified `PatternLockGeometry` across overlay and injection with per-device calibration cache (`uia_dump` auto-calibration + reset), closed-loop verification, and 2-failure lockout guard; added encrypted **PIN/password unlock** (`CredentialUnlockDialog`, `KEYCODE_0..9` for numeric PINs) with unified gesture → pattern → credential priority across remote mirror and floating window.
- **Terminal Smart Links, File Path Jumping & Alt-Screen Selection Fix**:
  - Made `http://` / `https://` and `OSC 8` hyperlinks clickable (trimming adjacent CJK boundaries), opening the system browser after confirmation.
  - Made absolute and `~/`, `./`, `../` paths (including wrapped lines) clickable, routing to the local/remote dual-pane file bridge via `locatePath()` with auto-scroll highlighting (plus a selection-menu action).
  - Unified main/alt-screen scroll offset and history calculations with locked selection reads and clean reset on alt-screen toggle, fixing copy and link-click failures in TUIs such as CLI relogin prompts.

---

## v2.7.5 (2026-12-28)

- **Hardened `GraphicsLayer` Blur Fallbacks on Virtual Displays & Low Glass Tint**:
  - Gated translucent glass fills in `UnifiedBottomNavBar`, `UnifiedSideNavRail`, and `CrystalFloatingSnackbar` on `backdrop.hasRecordedFrame == true`, falling back to frosted/solid fills before the first recorded backdrop frame so sharp unblurred text cannot bleed through.
  - Enabled `drawCanvasBase = true` in `LiquidGlassBarBackdropLayer` and incremented `originTick` inside `CrystalGraphicsBackdropSlice` when `positionInWindow()` changes so position-only shifts redraw immediately.
  - Wrapped API 33+ AGSL `RuntimeShader` uniform/effect creation in `runCatching` with automatic fallback to pure `RenderEffect` blur, increased nav bar/rail base blur from `16dp` to `20dp` (`13dp` floor at `tint=0`), and guarded `hasRecordedFrame = true` to avoid redundant per-frame writes.

---

## v2.7.4 (2026-12-27)

- **Full `GraphicsLayer` Liquid Glass Adaptation for Virtual Display**:
  - **Compose Virtual Desktop & Recents** (`VirtualDisplayViewportOverlay`): Upgraded backdrop to `frostedCanvas`, floated the top capsule via `CrystalStickyBarHost` (live scroll-under blur as app tiles pass underneath), upgraded all tiles/cards/rows/chips to layered `iosGlassRim` glass, and aligned `VirtualDisplayFlowControlCard`.
  - **Floating Window Virtual Desktop & Recents** (`SystemFloatingWindowManager`): Added `vdispGlassView` (`NativeGlassBitmapView`) backed by live `InProcessBackdropBridge` host blur when LinkMirror is foreground and cached 1/4-res aurora fallback (`getFrostedAuroraBitmap`) over foreign apps/API 28–30, replacing opaque slabs with `createNativeLiquidGlassDrawable` tiles and search pill.
- **Sharpened Floating Toolbar & Dropdown Menu Liquid Glass Optics**:
  - Added `resolveFloatingBarGlassAlphas` (`0.32/0.40f` dark, `0.36/0.30f` light) and `resolveFloatingPopupGlassAlphas` (`0.36/0.44f` dark, `0.42/0.34f` light) with `softSheen = true` top-edge glint to eliminate milky wash across tall menus; darkened obsidian tint, tightened blur, and boosted AGSL refraction/dispersion (`BAR 10dp/20dp/-26dp`, `POPUP 11dp/24dp/-30dp`, `chroma 0.20`).
  - Added `InProcessBackdropBridge` host-blur fallback and `>=60%` video-overlap routing to floating dropdown menus so edge-straddling menus never flat-fill one side.

---

## v2.7.3 (2026-12-27)

- **Complete Pure `GraphicsLayer` Liquid Glass Coverage for Native Overlays**:
  - Added `InProcessBackdropBridge` (`InProcessBackdropSamplerHost`) and shared `NativeGlassBitmapView` to serve on-demand 1/2-res cropped bitmaps from `backdropState.layer` only while the host Activity is resumed (zero OS cross-window blur, zero UI `PixelCopy`), clearing and recycling bitmaps immediately on pause/unregister.
  - **Layout Inspector Orb & Minimized Floating Orb** (`FloatingOrbCoordinator`): Enabled `FLAG_HARDWARE_ACCELERATED`, upgraded to `createNativeLiquidGlassDrawable` (Fresnel + API 33+ AGSL specular rim), and added live host backdrop refraction.
  - **Local Layout Inspector Half-Screen Sheet & Exit Pill** (`LocalLayoutInspectorOverlay`): Captured a 1/2-res frozen backdrop snapshot on inspect and rendered it through `RenderEffect` + G2 AGSL refraction across collapsed/half/full detents; fixed bottom-corner specular arcs in `LiquidSpecularRimDrawable` using cached `Path.addRoundRect`.
  - **Background Floating Window Top Toolbar** (`FloatingGlassBackdropController`): Kept 1/2-res `TextureView.draw` + `RenderEffect` when overlapping live video and added live `InProcessBackdropBridge` blur for the non-overlapping normal-mode toolbar over LinkMirror foreground pages.
- **Overwrite-Updated Theme Skill & Docs Baseline**: Replaced legacy cross-window blur and `softShadow` references across the theme skill, architecture rules, and feature docs.

---

## v2.7.2 (2026-12-27)

- **Pure In-Process `GraphicsLayer` Liquid Glass Engine (Zero Cross-Window Blur, Zero UI `PixelCopy`)**:
  - Built `CrystalOverlayHost`, `CrystalStickyBarHost`, and 1/2-res `CrystalGraphicsBackdropSlice` (API 31+ `RenderEffect` + API 33+ G2 superellipse AGSL lens refraction), removing `isCrossWindowBlurEnabled`, `FLAG_BLUR_BEHIND`, `setBackgroundBlurRadius`, and UI `PixelCopy` for identical rendering across OEM ROMs and AOSP GSI.
  - Covered nav bars/rail, dialogs with nested cascade blur, bottom sheets, dropdown menus, code editor selection popup, and Connections/MCP sticky capsule bars.
- **Overlay Interaction & Back-Stack Fixes**:
  - Fixed menus failing to open or resetting state (including rotation and eCapture settings sheets), restored scrim click-outside dismissal via `changedToUpIgnoreConsumed()`, and keyed `BackHandler` to the top overlay entry above fullscreen modal screens.
- **Live Video Blur for Remote Mirror Overlays & Background Floating Window**:
  - Defaulted API 31+ mirroring to `TextureView` (one-time migration from legacy default, while honoring future explicit `SurfaceView` choices) so nav bars, `LayoutInspectorSheet`, `CollapsedInspectorBar`, `ScrcpyExpandedToolbar`, and the reset-zoom pill blur live video directly; refined expanded toolbar contrast and fullscreen viewport clipping.
  - Added `FloatingGlassBackdropController` for the background floating window: same-window overlays (capsule / close / tooltip) use 1/2-res `TextureView.draw` + `RenderEffect`, and separate `TYPE_APPLICATION_OVERLAY` popups sample ~15fps `TextureView.getBitmap(w/2, h/2)` + `RenderEffect` only where overlapping live video (solid Light/Dark base elsewhere).

---

## v2.7.1 (2026-12-27)

- **Fixed Severe Dropdown & Context Menu Offset on Cross-Window Blur Devices (Including Auto-Rotation)**:
  - Root cause: `CrystalGlassPopup`'s cross-window blur `Dialog` branch wrapped content in `fillMaxSize()`, causing `DialogLayout` to overwrite `window.setLayout` with full-screen dimensions and clamp menus to the top-left corner; `configureGlassPopupWindow` was also missing `FLAG_LAYOUT_IN_SCREEN`, zero `fitInsetsTypes`/`fitInsetsSides`, and `LAYOUT_IN_DISPLAY_CUTOUT_MODE_ALWAYS`.
  - Fix: Removed `fillMaxSize()`, zeroed `decorView` padding/elevation, applied absolute screen-coordinate and cutout window flags, invalidated cached bounds on `(orientation, screenWidthDp, screenHeightDp)` changes for live rotation re-anchoring, clamped all `DropdownMenu`/`LmDropdownMenu` positioning (device card menus, terminal menu, file long-press menu, and code editor selection popup) to `WindowInsets.safeDrawing`, and hardened system floating overlay popup window flags.
  - Verified across portrait, landscape 90°/270°, live rotation while open, and non-cross-window-blur fallback paths with zero crashes.

---

## v2.7.0 (2026-12-27)

- **Liquid Glass Visual System Overhaul**:
  - Unified theme tokens, alerts, floating sheets, dropdown menus, cards, switches, and sliders around calm microcrystal sky blue (Light `#0A78C8` / Dark `#4CC9F5`) with clean neutral button tiers; removed legacy drop shadows and `elevation`, and pruned ~200 dead tokens.
  - Added a global **Clear ↔ Tinted** intensity slider (Settings → Appearance → Liquid Glass), redesigned `CrystalGlassSlider`, and rebuilt the pill switch with a pearl thumb that lifts into a refracting lens with elastic overshoot and haptic feedback.
  - Upgraded the optical pipeline with G2 continuous superellipse `LENS_REFRACTION_AGSL`, low-chalk tone mapping, single-pass dual `0.5dp` hairline rims (`iosGlassRim`), and multi-layer offscreen snapshot compositing (opaque canvas fill → host window → active video layer → parent modals below) so dialogs, nested sheets, and popups retain authentic frosted refraction even when cross-window blur is disabled.
  - Extended hardware-accelerated Liquid Glass styling to system floating windows, minimized orb, wireless pairing assist overlay, layout inspector, and task island; tightened compact floating capsule button sizing to prevent clipping and guarded `RuntimeShader` against software-canvas crashes.
- **Workspace Polish & Reliability Fixes**:
  - Expanded fullscreen terminal now fills the viewport with a status-bar-blended top toolbar and bottom shortcut bar; fullscreen Files/Apps/Logs drawers clear the system status bar; code editor, selection toolbar, and file toolbars adopt Liquid Glass; sticky bars on Connections and MCP pages use high-density frosted overlays to prevent text bleed-through.
  - Fixed screen flicker when dragging the mirror quality toolbar or swiping past an active stream by gating `SurfaceView` stability strictly on page offset.
  - Tightened auto floating window activation to trigger only on true backgrounding (350ms debounced check verifying hidden window, non-multi-window/PiP, interactive, and unlocked screen), preventing accidental triggers from pulling down the notification shade.
- **Bottom-Nav RenderThread Optimization**:
  - Froze full-screen `crystalBackdropSource` offscreen recording during pager transitions while keeping the last blurred frame live; downsampled `LiquidGlassBarBackdropLayer` to **1/2 resolution** (4× fewer pixels for blur + AGSL refraction); dropped the backdrop consumer only when settled on a streaming Mirror page; replaced per-card static `RuntimeShader` rims in `iosGlassRim` with cached diagonal gradients.
  - Measured across 15 rapid tab switches: `RenderThread` CPU time reduced by **~23%–26%** and purgeable GPU memory cut by **~70%** with smooth Light/Dark visual parity.

---

## v2.6.12 (2026-12-26)

- **Added Independent eBPF SSL/TLS Plaintext Capture Workspace**:
  - Cert-free architecture combining on-demand eCapture `v2.12.2` management with a built-in `12 KB` zero-BTF pure-eBPF `liblm_keylog.so` micro-engine, Android 11–16 Scudo/TBI pointer untagging, direct APK-embedded uncompressed `.so` scanning, and full UID multi-process attachment.
  - **Pure-Kotlin Live Decryption & Wireshark DSB**: Built-in TLS 1.3 / 1.2 (AES-GCM / ChaCha20-Poly1305) decryption, HTTP/1.1 & HTTP/2 (full HPACK static/dynamic table + Huffman) reassembly, and automatic `.pcapng` Decryption Secrets Block (`"TLSK"`) export.
  - **Persistent ELF Offset Cache & Low-Latency Pipeline**: Caches resolved offsets by path/base/size/mtime (`<5ms` warm starts), awaits keylog probe readiness on start, emits media cards on header arrival, and boosts burst packet draining (`4096×4` / `40ms`).
- **Streaming Media Capture, Preview & Gallery Export**:
  - Disk-streamed media spool with automatic `HTTP 206 Range` interval assembly (no in-memory Base64 bloat); adds header-preserving direct download, HLS (M3U8 / standard AES-128 / master playlist / fMP4), multi-platform media/UMP parsing and A/V muxing (with Opus→AAC fallback), native thumbnail extraction, inline `VideoView` playback, and `MediaStore` Gallery export.
  - Added container magic-byte checks to distinguish playable videos from sparse/encrypted payloads before saving to Gallery, plus concise human-readable titles.
- **Debugging Tools, Wide-View UI & MCP Integration**:
  - Added JSON/Header syntax highlighting, full cURL copy and batch export, persistent session history replay, and favorites; streamlined the top bar to a single row with a top-right `⋮` glass dropdown menu and modal config dialog for maximum list space.
  - Added the MCP `ebpf` tool (`security` group) covering probe/start/stop/events/cURL/media download/Gallery save/DSB export/scan/history/favorites, plus the built-in `ebpf-capture` `SKILL.md` guide.
- **Same-version updates: Agent Governance, eBPF Decoding & Per-UID External Proxy Forwarding**:
  - **MCP Safety & Collaboration**: Enforced reserved-name guards, `trusted=false` isolation for external upstreams, atomic `0600` credential files, and idempotent run-end lifecycle hooks (`POST /mcp/run-end`); added unified `off/shizuku/sui/root/adb` privileged channel abstraction, `linkmirror://share/*` sanitized share codes with automatic restore points, a lightweight agent task floating island, natural-language `SKILL.md` draft lifecycle, and an optional Cloudflare Workers zero-knowledge `LMRL` blind relay (`server/relay/cloudflare/`).
  - **eBPF Protocol & Diagnostics**: Added `deflate` decompression, `br`/`zstd` frame inspection, gRPC 5B & schema-less Protobuf wire-format decoding, WebSocket frame reassembly, SSE parsing, HAR 1.2 export, request diff and cert-free replay, QUIC v1/v2 blind-spot detection with per-UID UDP 443 H2 fallback, and masked sensitive-field diagnostics.
  - **LAN & Virtual-Net Per-UID Proxy Forwarding**: Dedicated `LM_MITM_FWD` NAT chain with `selfUid` anti-loop guard supporting LAN `DNAT` and `10.248.x.x` virtual-net SOCKS5 bridge forwarding, plus UI modal and MCP `forward_status`/`forward_start`/`forward_stop` automation (`package` or `target_uid`).
  - **UI Fixes**: Fixed transparent bleed-through in nested/sibling stacked dialogs (e.g. companion script editor) and corrected governance card button tier hierarchy.
  - **End-to-End WebSocket Blind Relay**: Added zero-dependency RFC 6455 `RelayWebSocketSocket` client adapter and `ws://`/`wss://` path+query preservation in `RelaySocketFactory`; aligned Cloudflare Workers `relay-room.js` with LinkMirror's TAB-delimited `LIST_AGENTS` (`0x20`), `REGISTER_AGENT` fields, and `UPDATE_ENDPOINT` (`0x05`).

---

## v2.6.11 (2026-12-25)

- **Hardened `:mcp` Daemon Background Keep-Alive**:
  - Added cross-process `BIND_AUTO_CREATE or BIND_IMPORTANT` binding from `AdbKeepAliveService` to `McpDaemonService` with automatic disconnect recovery and multi-entry `isSyncPending()` compensation in `syncState` / `onStartCommand`.
  - Tracked `McpDaemonService` foreground state explicitly (up to 3 retries at 15s intervals), added `onTimeout` overrides for safe shutdown, and added `startService` fallback logging for `wakeMainProcess()`.
  - Persisted session `bridgeToken` in private `filesDir/.mcp_bridge_token` (`0600`), rotating only on explicit `stop()` or token rotation to avoid stale `401` mismatches across main-process restarts.
- **Zero-Behavior-Change Background Battery Optimization**:
  - Companion standby mode and idle `ProxyMux` connections no longer hold `PARTIAL_WAKE_LOCK` / `HIGH_PERF` WifiLock (`activeDataBridgesCount` elevates locks only for real ADB data/streaming bridges); switched Android 10+ to a single WifiLock (`FULL_LOW_LATENCY` for streaming, `FULL_HIGH_PERF` for background data/critical), skipped `WakeLock` release/re-acquire with >5 min remaining, and deduplicated `syncState` calls.
  - Removed redundant `WakeLock` / `MulticastLock` from `LanBeaconBroadcaster`, switching to 3s interactive / 20s screen-off adaptive intervals with 30s caching for NICs, port probes, and battery info.
  - Replaced polling loops in `McpRelayIngress` and `WebConsoleIngress` with event-driven `ReentrantLock + Condition` watchdogs (60s steady interval, `2s→5s→15s→60s` failure backoff, instant wake on relay connect) and added `500ms→30s` exponential backoff to WebRTC SSE reconnects.
- **Domain Migration**: Migrated default docs, update manifest, and OCR model CDN URLs to `https://020892.xyz`.

---

## v2.6.10 (2026-12-24)

- **Terminal Support for Physical Keyboards & Trime-Gboard-Pro v1.3 Shortcuts**:
  - Added pure-Kotlin `TerminalKeyEncoder` to encode `Ctrl` / `Alt` / `Shift` chords (including simultaneous `Ctrl+Alt` and soft-modifier merging with the terminal accessory bar), resolving base Unicode without `Ctrl`/`Alt` flags plus fallback mappings for letters, digits, and punctuation.
  - Added standard xterm CSI/SS3 encoding for `Shift+Tab` (`\x1b[Z`), `Alt+Tab` (`\x1b\t`), `Shift/Alt+Return` (`\x1b\r`), `Ctrl+Return` (`\n`), `Ctrl+Del` / `Alt+Del`, arrows, `Home` / `End`, `Insert` / `Delete` / `PageUp` / `PageDown`, and `F1`–`F12` (incl. `F4`), respecting `DECCKM`.
  - Fixed cross-process `RemoteInputConnectionImpl.performContextMenuAction` always returning `true` (which swallowed `Ctrl+A`/`Z`/`Y`/`X` under IME Ctrl hooks) by mapping `selectAll` (`\x01`), `undo` (`\x1a`), `redo` (`\x19`), `cut` (`\x18`), `copy` (copy selection or `\x03`), and `paste` (clipboard paste) directly.

---

## v2.6.9 (2026-12-24)

- **Fixed Severe Cursor Offset and Mixed CJK/ASCII Drift in SSH/Local Terminal CLI Inputs**:
  - Added `CSI Ps Z` (CBT, Cursor Backward Tabulation) and `CSI Ps I` (CHT, Cursor Forward Tabulation) with 8-column tab stops so modern CLI status-bar redraws return the cursor to the exact input column.
  - Guarded `CSI <` / `CSI =` prefixes and `CSI ?` private `s`/`u` sequences so Kitty keyboard protocol queries/updates no longer trigger `DECRC` cursor restore.
  - Cleared orphaned wide-character half cells on overwrite and partial line erase (`EL`).
  - Split narrow and wide draw runs in `RealTerminalView` and centered wide CJK glyphs (and inverse cursor overlay) inside exact `2 * charWidth` slots with zero heap allocations, eliminating linear drift from fallback CJK font advance differences.

---

## v2.6.8 (2026-12-24)

- **ViewHook Companion `v1.2.0` & `:mcp` Foreground Self-Healing (v2.6.8)**:
  - Added `HubBootReceiver` and `linkToDeath` auto-reconnect, full visible window capture (Activity, Dialog, PopupWindow, IME, overlays, SystemUI), multi-process isolation, and R8-proof Compose traversal (`getAccessibilityNodeProvider()`).
  - Empty-package global dumps now filter to `resumed` or special-window processes to avoid hitting frozen background apps; `McpAdbGateway` checks foreground package consistency in `auto`/`hybrid` modes and automatically falls back to `UiAutomation` on mismatch while keeping explicit-package queries untouched.
  - Added foreground self-healing in `MainActivity.onResume` to re-sync `:mcp` when background `startForegroundService` is restricted or the daemon process is reclaimed.

- **In-App Software Update (Auto / Manual Modes)**:
  - Added the **App Update** entry and dialog in Settings backed by the static docs manifest `downloads/version.json`.
  - Supports **Auto** (throttled 6h launch check with Wi-Fi prefetch and cellular prompt) and **Manual** (check/download only on demand) modes.
  - Enforces HTTPS, fail-closed SHA-256 verification, and package/versionCode checks before launching the installer, with built-in DoH + SNI fallback for TUN Fake-IP proxy environments.
- **Fixed Right-Pane "Local Storage" Direct Navigation in File Card**:
  - Fixed switching from system root `/` to **Local Storage** (`/storage/emulated/0`) staying stuck on `/` due to reusing the remembered path, and fixed the empty-state "Return to local storage" button.
  - Fixed the breadcrumb misleadingly displaying "Internal Storage" when viewing `/`.
- **Fixed Touch Stall and Reversal Jitter on Rapid Swipe-Back**:
  - Pinned each gesture to a single transport channel and removed cross-channel TCP `reset` vs. UDP `DOWN` races; cleared both single- and multi-touch coalescing slots on new gestures and resets.
  - Updated `TouchServer` to check active gesture state before advancing sequence gates (preventing orphan `MOVE` events from dropping delayed `DOWN`), preserve controller relative `eventTime` deltas for accurate fling velocity, and retain direction-reversal turning points.
- **Fixed Settings and MCP Edge-Overscroll Pause & Rebound Stutter**:
  - Disabled default stretch overscroll on Settings and MCP (portrait and landscape) to match Connection, Terminal, Files, Apps, and dialogs inside the frosted backdrop container.
- **MCP Architecture Upgrade & APK Slimming (v2.6.8)**:
  - Split the public `:8765` listener into an isolated `:mcp` daemon process (`McpDaemonService`) with `/healthz` health probing and automatic main-process wake + relay agent recovery.
  - Moved PP-OCRv3 Mobile FP16 model files to on-demand CDN download (`ocr-models.json` with SHA-256 verification, keeping `liblm_ocr.so` bundled), slimming the APK by ~`5.07 MB` (to `14.8 MiB`).
  - Removed the built-in `termux` bridge (17 built-in tools) and the unused `UI Skill` recording subsystem (keeping `SKILL.md` constraint skills & scripts); added `device(events|wait_event)`, redacted `device(timeline|timeline_clear)`, `tool_search(describe)`, package allowlist scoping, and bounded `device(batch)`.
  - Removed `screen(action="face")` and dropped `source` from the `CORE` `screen` schema.

---

## v2.6.7 (2026-12-23)

- **Standalone Xposed/LSPosed Companion Module (`lm-view-hook-1.0.0.apk`, ~44KB)**:
  - Added zero-dependency module `com.linkmirror.viewhook` (keeps the main LinkMirror APK free of `xposedmodule` metadata), requiring no `system_server` scope or reboot.
  - Exposes `HookHubProvider` (`content://com.linkmirror.viewhook.hub`) + loopback TCP `127.0.0.1:27606` backed by direct in-process `ViewTreeBinder` traversal of `WindowManagerGlobal.mViews` / `ViewRootImpl` (including Jetpack Compose `SemanticsNode` reflection). Hooks `Activity.onPause` to return `app_not_resumed` so unhooked foreground apps never receive stale trees.
- **Full Layout Inspector Hook Support**:
  - Added the **`Hook`** tab to both local and remote Layout Inspector toolbars (`Hook / A11y / OCR / Hybrid`), defaulting to `AUTO` (Hook-first fallback).
  - Status bar now shows the active source and latency (e.g., `Xposed Hook · 121 nodes · 8ms`).
- **Bridge Upgrade**:
  - `ViewHookBridge` now prefers direct `ContentProvider` Binder calls locally and supports `content call` + loopback TCP remotely.

---

## v2.6.6 (2026-12-23)

- **Hook-First Layout Inspection Engine (LMVH1) & Auto Fallback**:
  - Added the `LMVH1` `ViewRootImpl / WindowManagerGlobal` Hook protocol with automatic fallback: `Xposed/LSPosed Hook` -> `Frida Hook` -> `In-process View Tree` -> `UiAutomation` -> `dumpsys+OCR` -> `OCR`, plus a 15s negative-probe cache for zero overhead when hooks are unavailable.
  - Bundled `assets/hooks/lm_view_hook.js` for dynamic Frida inspection of `WindowManagerGlobal.mViews` in apps that block Accessibility.
  - Switched both local and remote layout inspector defaults to `AUTO` (Hook-first fallback).
- **MCP Token Savings, Hook Probing & `SKILL.md` Constraints**:
  - Added `source` (`auto|hook|xposed|frida|uia|a11y|ocr|hybrid`), `provider`, `capture_ms`, `fallback_chain`, and `collapsed` fields to `ui(dump)`, plus `ui(hook_status)` for one-shot Root/LSPosed/Frida/LMVH1 probing (and CLI `--source` / `hook-status`).
  - `compact=true` now collapses anonymous clickable wrappers with a single labeled child while keeping child bounds for accurate tapping, cutting node count and tokens by ~40–48% (and >90% with `since=<hash>` diff).
  - Updated built-in `device-debug-sop` `SKILL.md` (v1.2) and server instructions to enforce Hook-first inspection and incremental diffs.

---

## v2.6.5 (2026-12-22)

- **Relay Streaming Smoothness Fixes**:
  - Fixed `ScreenServer` `CH_VIDEO` UDP fragment pacing stacking sleep delays under backlog (now paces only when the send queue is empty within the target frame budget, drains backlogs immediately, and keeps `LMST` telemetry flowing).
  - Optimized `FastLaneUdpEndpoint` by reusing `HMAC-SHA256` instances with zero-copy verification on the RX hot path and synchronizing `txCipher`/`txMac`/sequence across TX, PING, and PONG threads to eliminate AES-GCM races.
- **Relay Persistent Local Port Forwarding**:
  - Added persistent local port forwarding rules (`127.0.0.1:<localPort>` -> virtual mesh / subnet target via `LMUX1`, independent of the SOCKS5/HTTP toggle), enabling mobile browsers to open peer MCP endpoints such as `http://10.248.0.x:8765/mcp` via localhost.
  - Added quick-pick online virtual peer chips, smart default port mapping (`8765` -> `18765`), and one-tap URL copy.
- **Relay Dialog Polish**:
  - Converted the **Proxy & Routing (SOCKS5 / HTTP)** section into a collapsible card (collapsed by default) with a compact status/count summary.

---

## v2.6.4 (2026-12-22)

- **Terminal Text Input & Draft Persistence**:
  - Added a **Text Input** dialog to the terminal dropdown menu (auto-focused multi-line input, CJK IME and Bracketed Paste friendly, optional "Press Enter after send").
  - Persists unsent drafts across dialog dismissal, terminal disconnect/tab close, and app restarts; clears automatically on Send or Clear.
- **Backup & Restore Upgrade (No Root Required)**:
  - Encrypted backups now include **ADB historical connection credentials (RSA private key & X.509 certificate)** with signature verification and immediate in-memory reload on restore — reconnect to previously authorized devices without re-authorizing or restarting (root is only needed when directly reading/writing a target device's system `/data/misc/adb/adb_keys`).
  - Fixed cross-device secret loss: secrets encrypted with the device-bound Android Keystore (SSH keys/passwords, relay token, MCP Bearer/upstream tokens, WHIP token) are now decrypted into the passphrase-protected `AES-256-GCM` backup envelope on export and re-encrypted into the destination device's Keystore on import.
  - Per-device remembered stream settings are now included in backups, and ADB/SSH profile lists reload automatically after restore.
  - Invalid ADB credentials are rejected before modifying any preferences, preventing partial restores.
- **Unified Stream Config & Relay Tuning**:
  - Removed duplicate stream parameters from the ADB device list; stream config now lives solely in the remote screen with per-device memory (deleted when the device is removed) and link-aware defaults (USB / LAN / P2P / Relay).
  - Removed the P-frame QP floor clamp on Relay links, smoothed `CH_VIDEO` UDP fragment pacing (up to 40ms spread), raised loopback UDP buffers to 512KB, and enabled 3-point congestion ceiling on WAN WebRTC P2P.
  - Removed the legacy Tailscale category list from the Web Console.
- **MCP Skills & Automation**:
  - Added `SKILL.md` constraint skills, scripts, `prompts`/`resources`, and 5 built-in defaults, with manual creation, `.md/.zip` import, and GitHub import.
  - Strengthened `device-debug-sop` v1.1 to prioritize background virtual displays and shortcut APIs instead of opening the client UI unnecessarily.
  - Added OAuth 2.1 authorization and virtual display agent loop improvements.
- **Install Reliability & Smaller APK**:
  - Fixed Relay/P2P overwrite install timeouts and remote self-replace watchdog handling.
  - Removed the embedded `tsnet` runtime, reducing APK size by ~5 MB.

---

## v2.6.3 (2026-12-16)

- Unified terminal session tabs (closing a tab terminates only that shell without dropping shared connections), refined remote controls, log filtering, and long-press/arrow repeat behavior.
- Calm Microcrystal 2.1 frosted glass polish across pages with list scrolling behind the bottom navigation lens; fixed MCP button `RenderNode` cycle crash.
- Replaced heavy OCR/barcode/face libraries with pruned NCNN + PP-OCRv3 Mobile, ZXing Core, and native `FaceDetector`.
- Added TWCC/GCC/RTX/playout-delay, HEVC track, binary input deduplication, and Unix IPC for WebRTC/Web Console.
- Hardened SSH/PTY terminal stability.

---

## v2.6.2 (2026-12-14)

- Completed bidirectional low-latency voice intercom.
- Stabilized simultaneous swipe gestures and streaming across ADB, mesh, and Relay links.
- Added 5-layer protocol redline verification checks.

---

## v2.6.1 (2026-12-11)

- Added stream quality lock and Web REMB feedback isolation.
- Added zero-OBS MediaMTX WHIP/WHEP streaming support.
- Added upstream HTTP MCP aggregation with progressive `tool_search` and Termux sandbox bridge.

---

## v2.6.0 (2026-12-04)

- Introduced 4-channel UDP FastLane (dynamic XOR FEC `K=2..5`), Opus/AAC compressed audio, bounded VSync pacing, and 3-point cellular congestion adaptation.
- Relay Server v2.3.0 with private virtual network `10.248.0.0/16`, built-in subnet router/exit node, and desktop `-client-proxy`.

---

## v2.5.0 (2026-12-01)

- Added compact landscape workspace with side navigation rail and responsive two-column layouts across all five tabs.
- Launched embedded MCP server with four access channels and scope locks.

---

## v2.3.x (2026-11 and earlier)

- Calm Microcrystal 2.0/2.1 design system, four-tier dialog standards, and single-source light/dark theming.
- Zero-disk dual-pane file bridge (`128KB NIO Pipe`), PTY terminal, command macros, and code editor.
- Background floating window, pattern unlock, USB Fastboot flashing, global layout inspector, and live Logcat capture.
- Wireless pairing, persistent ADB port with auto-heal, SSH/SFTP management, and `AES-256-GCM` encrypted backups.
