# 📦 Flipbook 在线部署指南

本指南将帮助你将 Flipbook 思维导图项目部署到云端，使其可以在手机和任何设备上访问。

## 🚀 当前部署状态

**项目已成功部署：**
- 📍 部署地址：https://xiao5a.github.io/flipbook-mindmap/
- 📦 GitHub 仓库：https://github.com/xiao5a/flipbook-mindmap
- 🌐 平台：GitHub Pages
- 📱 功能：支持桌面端和移动端（包括触摸交互）
- ✨ 特色：长按节点显示操作菜单，完美适配移动设备

**你可以立即访问上述地址体验！**

---

## 🌟 推荐部署方案

### 方案1：Netlify（最简单）⭐⭐⭐⭐⭐

**适合用户：** 不熟悉命令行，希望快速部署的用户

**优点：**
- ✅ 完全免费
- ✅ 拖拽上传，无需命令行
- ✅ 自动 HTTPS
- ✅ 全球 CDN 加速
- ✅ 自动部署 Git 仓库

**步骤：**

1. **准备文件**
   ```bash
   cd ~/flipbook
   # 确保包含所有必要文件：
   # index.html, style.css, app.js, data/*.json, vercel.json
   ```

2. **访问 Netlify**
   - 打开浏览器，访问 [app.netlify.com](https://app.netlify.com)
   - 使用 GitHub、GitLab 或 Email 注册/登录

3. **拖拽部署**
   - 登录后，在首页找到 "Sites" 区域
   - 将 `~/flipbook` 文件夹直接拖拽到页面上的上传区域
   - 等待上传完成（通常几秒钟）

4. **获取访问地址**
   - 部署完成后，你会得到一个随机生成的 URL
   - 例如：`https://amazing-flipbook-123456.netlify.app`
   - 你可以在 "Site settings" 中修改为自定义域名

5. **测试**
   - 在手机浏览器中访问这个 URL
   - 确认所有功能正常（展开/收起、缩放、编辑等）

---

### 方案2：Vercel（最佳体验）⭐⭐⭐⭐⭐

**适合用户：** 熟悉命令行，需要自动部署和自定义域名

**优点：**
- ✅ 完全免费
- ✅ 极速部署
- ✅ 自动 HTTPS
- ✅ 全球边缘网络
- ✅ Git 集成和自动部署
- ✅ 预览环境
- ✅ 自定义域名支持

**步骤：**

1. **安装 Vercel CLI**
   ```bash
   npm install -g vercel
   ```

2. **登录 Vercel**
   ```bash
   vercel login
   # 按提示使用浏览器登录
   ```

3. **部署项目**
   ```bash
   cd ~/flipbook
   vercel
   ```

4. **回答配置问题**
   ```
   ? Set up and deploy "~/flipbook"? [Y/n] Y
   ? Which scope do you want to deploy to? (选择你的账号)
   ? Link to existing project? [y/N] N
   ? What's your project's name? (输入项目名称，如：flipbook-mindmap)
   ? In which directory is your code located? (使用默认：./)
   ? Want to override the settings? [y/N] N
   ```

5. **获取部署 URL**
   - 部署成功后，会显示生产环境 URL
   - 例如：`https://flipbook-mindmap.vercel.app`

6. **部署到生产环境**
   ```bash
   vercel --prod
   ```

**注意事项：**
- 如果遇到 `esbuild` 错误（macOS 常见），可以尝试：
  ```bash
  npm install --save-dev vercel
  npx vercel
  ```

---

### 方案3：GitHub Pages（开源友好）⭐⭐⭐⭐

**适合用户：** 已有 GitHub 账号，希望代码开源和版本控制

**优点：**
- ✅ 完全免费
- ✅ 与 GitHub 无缝集成
- ✅ 自动部署
- ✅ 版本控制
- ✅ 开源协作
- ✅ 无需安装额外工具

**步骤：**

1. **创建 GitHub 仓库**
   - 访问 [github.com/new](https://github.com/new)
   - 仓库名称：`flipbook-mindmap`（或自定义）
   - 选择 Public 或 Private
   - 不初始化 README
   - 点击 "Create repository"

2. **初始化 Git 仓库**
   ```bash
   cd ~/flipbook
   git init
   ```

3. **创建 .gitignore**
   ```bash
   echo "node_modules/" > .gitignore
   echo ".DS_Store" >> .gitignore
   echo "*.log" >> .gitignore
   ```

4. **提交代码**
   ```bash
   git add .
   git commit -m "Initial commit: Flipbook mindmap editor"
   ```

5. **推送到 GitHub**
   ```bash
   # 替换为你的 GitHub 用户名
   git remote add origin https://github.com/YOUR_USERNAME/flipbook-mindmap.git
   git branch -M main
   git push -u origin main
   ```

6. **启用 GitHub Pages（方法一：通过 UI）**
   - 访问你的仓库页面
   - 点击 "Settings" 标签
   - 在左侧菜单找到 "Pages"
   - 在 "Build and deployment" 下：
     - Source: 选择 "Deploy from a branch"
     - Branch: 选择 `main` 分支，文件夹选择 `/ (root)`
     - 点击 "Save"
   - 等待几分钟，GitHub 会构建和部署

7. **启用 GitHub Pages（方法二：通过 API，推荐用于自动化）**
   ```bash
   # 需要先创建 GitHub Personal Access Token
   # 访问 https://github.com/settings/tokens
   # 创建 Token，选择 repo 权限

   # 启用 Pages
   curl -X POST \
     -H "Authorization: token YOUR_TOKEN" \
     -H "Accept: application/vnd.github.v3+json" \
     https://api.github.com/repos/YOUR_USERNAME/flipbook-mindmap/pages \
     -d '{"source":{"branch":"main","path":"/"}}'
   ```

8. **获取访问地址**
   - URL 格式：`https://YOUR_USERNAME.github.io/flipbook-mindmap/`
   - 示例：`https://xiao5a.github.io/flipbook-mindmap/`

**实际部署记录：**
- 仓库：https://github.com/xiao5a/flipbook-mindmap
- 部署地址：https://xiao5a.github.io/flipbook-mindmap/
- 分支：main
- 源路径：/ (root)

---

## 📱 移动端优化

本项目已经包含移动端响应式设计，确保在手机上也有良好的体验。

### 移动端特性

✅ **响应式布局**
- 平板（≥768px）：优化的节点间距和字体大小
- 手机（<480px）：紧凑布局，触摸友好的按钮

✅ **触摸交互（长按菜单）**
- **长按节点（600ms）**：显示操作菜单
  - 编辑节点
  - 添加子节点
  - 删除节点
  - 关闭菜单
- **短按节点**：展开/折叠节点
- 长按时有震动反馈（如果设备支持）
- 移动时取消长按，避免误触

✅ **触摸优化**
- 更大的点击区域
- 支持触摸缩放和拖拽
- 防止误触的间距调整
- 触摸事件防止默认行为

✅ **性能优化**
- CSS 动画硬件加速
- 按需渲染节点
- 图片懒加载（如适用）

### 测试移动端

1. **使用 Chrome 开发者工具**
   ```bash
   cd ~/flipbook
   python3 -m http.server 8080
   ```
   - 打开 Chrome
   - 访问 `http://localhost:8080`
   - 按 `F12` 打开开发者工具
   - 点击设备图标（Ctrl+Shift+M）
   - 选择不同的设备型号测试

2. **真实设备测试**
   - 确保手机和电脑在同一 Wi-Fi 网络
   ```bash
   # 查看电脑的 IP 地址
   ipconfig getifaddr en0  # macOS
   ```
   - 在手机浏览器访问：`http://YOUR_IP:8080`

---

## 🎨 自定义域名

### Netlify 自定义域名

1. **添加域名**
   - 在 Netlify 项目设置中，选择 "Domain management"
   - 点击 "Add custom domain"
   - 输入你的域名（如：`mindmap.yourdomain.com`）

2. **配置 DNS**
   - 按照 Netlify 提示的 DNS 记录配置
   - 通常是添加 CNAME 记录指向 `your-site.netlify.app`

### Vercel 自定义域名

1. **添加域名**
   ```bash
   vercel domains add mindmap.yourdomain.com
   ```

2. **配置 DNS**
   - 在你的域名注册商处添加 DNS 记录
   - A 记录或 CNAME 记录指向 Vercel

### GitHub Pages 自定义域名

1. **添加 CNAME 文件**
   ```bash
   echo "mindmap.yourdomain.com" > ~/flipbook/CNAME
   git add CNAME
   git commit -m "Add custom domain"
   git push
   ```

2. **配置 DNS**
   - 在 GitHub 仓库的 Pages 设置中验证域名
   - 添加 DNS 记录（CNAME 指向 `YOUR_USERNAME.github.io`）

---

## 🔒 HTTPS 配置

所有推荐的部署平台都**自动提供 HTTPS**，无需额外配置：

- ✅ Netlify: 自动 HTTPS 证书
- ✅ Vercel: 自动 HTTPS 证书
- ✅ GitHub Pages: 自动 HTTPS 证书

---

## 📊 性能优化建议

### 1. 压缩资源

```bash
# 压缩 CSS
npx clean-css-cli -o style.min.css style.css

# 压缩 JS
npx terser app.js -o app.min.js
```

### 2. 启用 CDN

将静态资源上传到 CDN，如：
- Cloudflare CDN
- AWS CloudFront
- 阿里云 CDN

### 3. 缓存策略

在 `vercel.json` 或 `netlify.toml` 中配置缓存：

```json
{
  "headers": [
    {
      "source": "/(.*)",
      "headers": [
        {
          "key": "Cache-Control",
          "value": "public, max-age=31536000, immutable"
        }
      ]
    }
  ]
}
```

---

## 🔄 自动更新

### 使用 Git 钩子自动部署

创建 `.git/hooks/post-merge`：

```bash
#!/bin/bash
npm run build
vercel --prod
```

### 使用 GitHub Actions

创建 `.github/workflows/deploy.yml`：

```yaml
name: Deploy to Vercel
on:
  push:
    branches: [main]
jobs:
  deploy:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v2
      - name: Deploy to Vercel
        uses: amondnet/vercel-action@v20
        with:
          vercel-token: ${{ secrets.VERCEL_TOKEN }}
          vercel-org-id: ${{ secrets.ORG_ID }}
          vercel-project-id: ${{ secrets.PROJECT_ID }}
          vercel-args: '--prod'
```

---

## 🐛 常见问题

### Q1: 部署后页面空白？

**原因：** 可能是文件路径问题

**解决：**
- 检查 `vercel.json` 中的 `public` 目录设置
- 确保 `data/` 目录被正确上传
- 查看浏览器控制台的错误信息

### Q2: 无法加载 JSON 文件？

**原因：** CORS 或文件路径问题

**解决：**
```javascript
// 使用相对路径
fetch('./data/读书笔记思维导图.json')
  .then(response => response.json())
  .then(data => { ... })
```

### Q3: 移动端显示异常？

**解决：**
- 确保包含 `viewport` meta 标签
- 检查 `style.css` 中的媒体查询
- 测试不同尺寸的设备

### Q4: 自定义域名无法访问？

**解决：**
- 检查 DNS 记录是否正确配置
- 等待 DNS 传播（最多 48 小时）
- 确认域名已通过验证

---

## 📚 参考资源

- [Netlify 文档](https://docs.netlify.com/)
- [Vercel 文档](https://vercel.com/docs)
- [GitHub Pages 文档](https://docs.github.com/pages)
- [响应式设计最佳实践](https://web.dev/responsive-web-design-basics/)

---

## 🆘 获取帮助

如果遇到问题：

1. 查看浏览器控制台的错误信息
2. 检查部署平台的构建日志
3. 搜索相关错误信息
4. 在 GitHub 上提交 Issue

---

**祝你部署成功！🎉**

有任何问题，随时查阅本指南或联系支持团队。
