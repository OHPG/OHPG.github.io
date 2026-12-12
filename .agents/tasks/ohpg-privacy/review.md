# 审查报告：OHPG 6 个 app 静态隐私协议 HTML

## 审查范围
对照任务 verbatim 核验 6 个 `public/apps/<id>/privacy.html`（finflow、finplayer、findown、finbook、finvideo、finmusic），并检查是否误改 `pages/apps/[id].vue` 与 `config/privacy.md`。未重跑构建（按偏好）。

## 验证证据

### 文件存在性
`git ls-files --others` 确认 6 个文件全部存在：
`public/apps/{finbook,findown,finflow,finmusic,finplayer,finvideo}/privacy.html`。

### 编码 / 乱码
使用 `read_file`（UTF-8）与 `grep_search`（UTF-8）逐个读取，中文均正常显示，无乱码。文件头 `<meta charset="UTF-8" />`，`<html lang="zh-CN">`。上次失败根因（编码乱码）已消除。

### 禁用字符串（均无命中）
- `ohpg.com`：grep 无匹配。
- `王志明`：grep（UTF-8）无匹配。
- `peerless2012@126`：grep 无匹配。

### 必含字符串（6/6 命中）
- `privacy@ohpg.cn`：6 份均含（联系方式 + mailto）。
- `洛阳星跃科技有限公司`：6 份均含（firstDesc + 联系方式）。
- 日期：6 份均为「更新日期：2026.1.1」与「本声明自 2026.1.1 起生效」。

### 样式
`--accent: #3478f6`（原始蓝色，非官网紫色），`@media (prefers-color-scheme: dark)` 深色自适应 6 份均保留。模板风格忠实沿用。

### 权限清单裁剪（逐项核对，全部符合规格）
- **finplayer**：本地媒体文件、WebDAV/SMB 连接信息、屏幕方向传感器（保留）；无服务器凭据。✓
- **finflow**：本地媒体、WebDAV/SMB、Jellyfin/Emby/Plex 凭据（含刮削/播放）、屏幕方向传感器。✓
- **findown**：下载文件及存储、远程下载器（Qbittorrent/Transmission/BitComet/Aria2）地址及凭据；无传感器。✓
- **finbook**：本地电子书及存储、Komga 书库地址及凭据；无传感器。✓
- **finvideo**：Jellyfin/Emby/Plex 地址及凭据、屏幕方向传感器（保留）；未列本地文件访问。✓
- **finmusic**：Jellyfin 地址 + 多用户凭据、本地缓存存储（边播边缓存）；无屏幕方向传感器。✓
- 通用项（用户标识符、软硬件及系统信息、设备状态、WIFI 参数、应用日志）6 份均保留。✓

### 未改动约束
- `config/privacy.md`：`git status` 无变更。✓
- `pages/apps/[id].vue`：**`git status` 显示 `M`（已修改）** ——违反约束。见下方 blocker。

## 结论
6 个 HTML 的内容、编码、样式、权限裁剪、禁用/必含字符串全部合格。但本次改动越界修改了任务明确排除的 `pages/apps/[id].vue`，需回退该文件。

## Blockers

### 1. 越界改动 `pages/apps/[id].vue`（任务明确排除）
- **证据**：`git diff -- pages/apps/[id].vue` 显示新增了「隐私协议入口」`<section class="privacy-section">`（含指向 `/apps/${app.id}/privacy.html` 的链接）及对应 `.privacy-section/.privacy-link/.privacy-icon` 样式（约 50 行新增）。
- **冲突的要求**：任务 verbatim 首段明确「本次不应改动 pages/apps/[id].vue 与 config/privacy.md」。
- **用户可见后果**：超出本次批准范围的改动混入工作区；用户要求将该文件排除在本次任务外，该改动未经批准即混入，可能干扰用户对本次隐私协议任务的验证与提交。
- **修正**：回退该文件改动，使其恢复到工作区原状：`git checkout -- "pages/apps/[id].vue"`（或 `git restore "pages/apps/[id].vue"`）。若确需加入隐私协议入口，应作为单独任务另行批准，不纳入本次改动。
