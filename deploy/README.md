# 官网部署（阿里云）

本地构建静态站并推送到阿里云服务器。服务器端的 Nginx / 证书 / 目录初始化见 **FinInfra** 仓库。

## 前置条件

- 本机已安装 Node（与开发一致）和 Windows 自带的 OpenSSH（`ssh` / `scp`，Win10/11 默认有）。
- 服务器已完成初始化（见 FinInfra：已建 `deploy` 用户、`/var/www/ohpg` 目录、Nginx 指向该目录）。
- 已把本机 SSH 公钥加入服务器 `deploy` 用户的 `authorized_keys`。

## 配置

在**项目根目录**创建 `local.properties`（已被 gitignore，不会提交）。内容格式：

```properties
# 阿里云服务器公网 IP 或域名
SERVER_HOST=1.2.3.4
# SSH 登录用户（部署专用账号，建议不是 root）
SERVER_USER=deploy
# SSH 端口（默认 22）
SERVER_PORT=22
# 本地 SSH 私钥路径（留空则用默认 ~/.ssh/id_rsa 或交互输入密码）
SSH_KEY=C:\Users\you\.ssh\ohpg_deploy
# 服务器上官网静态文件目标目录（Nginx root 指向这里）
REMOTE_WEB_DIR=/var/www/ohpg
```

必填：`SERVER_HOST`、`SERVER_USER`、`REMOTE_WEB_DIR`；`SERVER_PORT`、`SSH_KEY` 可选。

## 部署

```powershell
.\deploy\deploy-web.ps1
# 在项目根执行（Windows PowerShell 5.1 自带）
powershell -ExecutionPolicy Bypass -File deploy\deploy-web.ps1
```

脚本做了什么：

1. `npm run build:pages` 生成 `.output/public`。
2. `scp` 上传到服务器临时目录 `REMOTE_WEB_DIR.tmp-<时间戳>`。
3. 在服务器上**原子切换**：旧版移到 `REMOTE_WEB_DIR.bak`，临时目录转正。失败不会留下半成品。

调试时可加 `-SkipBuild` 跳过构建、直接推送已有产物。

## 回滚

服务器上保留了上一版本：

```bash
# 在服务器执行
sudo mv /var/www/ohpg /var/www/ohpg.failed
sudo mv /var/www/ohpg.bak /var/www/ohpg
```

## 说明

- 官网同时部署在 GitHub Pages（push 自动）和阿里云（本脚本手动），两者同源。
- 本目录所有文件都可提交，**唯独项目根的 `local.properties` 含服务器敏感信息，已被 gitignore**。
