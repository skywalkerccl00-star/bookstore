# 互动书屋展厅（GitHub Pages + PWA 自动书架版）

打开 GitHub Pages 链接后，展厅会自动识别 `books/` 文件夹里的所有 `.js` 与 `.json` 书籍并摆上书架，支持添加到手机桌面像 App 一样打开。

## 目录结构

- `index.html`：主入口页面（升级自互动书屋展厅 V3.1.1，已接入自动书架识别与 PWA）
- `manifest.json`：手机“添加到主屏幕”的应用配置
- `sw.js`：离线与实时更新支持（网络优先，新上传的书籍会实时显示）
- `icon.svg`：桌面应用图标
- `books/`：书籍目录（支持 `.js` 和 `.json` 格式）
  - `Bitcoin_Whitepaper_Bilingual.js`
  - `john_bogle_investment_lessons_2012.js`
  - `article-buy-american.js`
  - `index.json`：备用书单（当 GitHub API 无法访问或限流时自动回退使用）

## 部署到 GitHub Pages 步骤

1. 解压本压缩包，将里面的全部文件和 `books/` 文件夹上传到你的 GitHub 仓库 `书店` 根目录。
2. 在仓库中进入 **Settings → Pages**。
3. 在 **Build and deployment** 中，Source 选择 **Deploy from a branch**，分支选择 **main**（目录选 `/ (root)`），点击 **Save**。
4. 等待约 1 分钟，打开生成的链接即可看到 3 本书已自动摆上书架。

## 添加到手机桌面（像 App 一样打开）

- **iPhone (Safari)**：打开链接 → 点底部“分享”按钮 → 选择 **添加到主屏幕** → 添加。
- **Android (Chrome / Edge)**：打开链接 → 点右上角菜单 → 选择 **安装应用 / 添加到主屏幕**。

## 日常新增书籍

以后只需把新的 `.js`（含 `ARTICLE_DATA`）或 `.json` 书籍文件上传到仓库的 `books/` 文件夹，刷新页面即可自动上架，**无需修改 `index.html`**。

> 提示：如果偶尔遇到 GitHub API 限流（每小时 60 次），可以同步把新文件名加到 `books/index.json` 的 `books` 数组里作为备用。
