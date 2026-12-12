# 隐私协议静态页 + 入口链接评审

## 结论：APPROVED

## 评审范围
- 新增 6 份 `public/apps/<id>/privacy.html`（finflow、finplayer、findown、finbook、finvideo、finmusic）
- 修改 `pages/apps/[id].vue`（底部新增隐私协议入口）
- 对照模板 `FinPlayer.html` 与验证标准逐项核对

## 验证标准核对

### 1. 6 份 HTML 全部存在且内容贴合对应 app
全部存在，且 `<title>`、`#privacyName` 标题、`#firstDesc` 应用名称与用途、权限清单均与 `config/apps.json` 中对应 app 的功能描述一致：

| app | 用途描述 | 权限清单要点 | 功能匹配 |
|-----|----------|--------------|----------|
| finflow | 个人媒体库管理与播放 | 本地媒体文件、WebDAV/SMB + Jellyfin/Emby/Plex 凭据、屏幕方向传感器 | ✅ |
| finplayer | 本地及网络存储视频播放 | 本地媒体文件、WebDAV/SMB 连接信息、屏幕方向传感器 | ✅ |
| findown | BT/PT、HLS 下载及远程管理 | 下载文件、Qb/Transmission/BitComet/Aria2 凭据 | ✅ |
| finbook | 本地电子书 + Komga 书库阅读 | 本地电子书文件、Komga 凭据（无传感器/多媒体库） | ✅ |
| finvideo | 连接 Jellyfin/Emby/Plex 播放 | 仅媒体服务器凭据 + 屏幕方向传感器（正确地未列本地文件访问，因该 app 不做本地导入） | ✅ |
| finmusic | 连接 Jellyfin 播放音乐 | Jellyfin 多用户凭据、本地缓存文件（边播边缓存）；未列屏幕方向传感器（音乐无需） | ✅ |

权限裁剪得当，未发现与功能无关的冗余权限。

### 2. 运营主体与邮箱
- 6 份 `#firstDesc` 运营主体均为「洛阳星跃科技有限公司」。
- 6 份 `#contact-info` 邮箱均为 `privacy@ohpg.com`。
- 全局 grep `王志明|peerless2012@126\.com` 在 `public/apps/**/privacy.html` 下 **无任何匹配**，模板中的旧值已全部替换。

### 3. 样式保留 & 语法完整
- 6 份均完整保留模板的浅色默认样式与 `@media (prefers-color-scheme: dark)` 深色自适应块（body 黑底、文字白化、强调色切换），未改成官网紫色风。
- HTML 结构完整（DOCTYPE、head/style、body、各 section div 闭合正常）。

### 4. [id].vue 底部入口
- 新增 `<section class="privacy-section">`，内含 `<a :href="\`/apps/${app.id}/privacy.html\`">`，href 随当前 app id 动态变化。
- `app.id` 来源：`apps.find(a => a.id === paramId)`，paramId 取自路由 `route.params.id`，与 apps.json 中 id（finflow 等）一致，故生成的 href 与实际文件路径 `public/apps/<id>/privacy.html` 完全对应。
- 新增 scoped CSS（紫色系 `rgba(139,92,246,...)`、hover 态、图标尺寸）与该页既有紫色主题协调。
- Vue 语法完整，插入位置在最后一个内容 section 之后、容器 div 之前，结构正确。

## 备注
- 构建验证按约束跳过（前端静态/Vue 任务，禁止构建）；结论基于文件内容与语法判断。
- 改动按要求保留在工作区，未 commit。
