# 📘 Flipbook - 本地思维导图编辑器

一个基于 D3.js 的本地可交互思维导图工具，支持展开/折叠节点、添加/删除节点、导入/导出 JSON。

## ✨ 核心功能

- 📂 **展开/折叠节点** - 点击节点展开或折叠子节点
- ➕ **添加节点** - Shift + 点击节点添加子节点
- ❌ **删除节点** - Alt + 点击节点删除
- ✏️ **编辑节点** - 双击节点编辑名称
- 🔍 **缩放画布** - 鼠标滚轮缩放
- 🖱️ **拖拽画布** - 拖拽移动视图
- 💾 **导出 JSON** - 保存当前思维导图
- 📂 **导入 JSON** - 加载已有的思维导图

## 🚀 快速开始

### 方法1：直接打开（本地）

```bash
cd ~/flipbook
open index.html
```

### 方法2：使用本地服务器

```bash
cd ~/flipbook
python3 -m http.server 8080
# 然后访问 http://localhost:8080
```

### 方法3：使用部署脚本（推荐）

```bash
cd ~/flipbook
./deploy.sh
# 选择部署方式
```

## 🌐 在线部署

想要在手机或其他设备上访问？将项目部署到云端！

### 快速部署方案

1. **Vercel**（推荐）- 免费、快速、自动HTTPS
   ```bash
   npm install -g vercel
   cd ~/flipbook
   vercel
   ```

2. **Netlify** - 免费拖拽部署
   - 访问 [netlify.com](https://netlify.com)
   - 将 `~/flipbook` 文件夹拖拽上传
   - 获取访问地址

3. **GitHub Pages** - 免费、与GitHub集成
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git remote add origin https://github.com/your-username/flipbook.git
   git push -u origin main
   # 然后在 GitHub 设置中启用 Pages
   ```

### 详细部署说明

查看 `DEPLOYMENT.md` 获取完整的部署指南，包括：
- 各平台的详细步骤
- 自定义域名配置
- 性能优化建议
- 移动端适配说明

## 📖 使用说明

### 基本操作

| 操作 | 方法 |
|------|------|
| 展开/折叠 | 点击节点 |
| 添加子节点 | Shift + 点击节点 |
| 删除节点 | Alt + 点击节点 |
| 编辑节点名称 | 双击节点 |
| 缩放画布 | 鼠标滚轮 |
| 移动画布 | 拖拽画布 |

### 工具栏按钮

- 📂 **全部展开** - 展开所有节点
- 📁 **全部收起** - 收起所有节点
- 💾 **导出 JSON** - 下载当前思维导图为 JSON 文件
- 📂 **导入 JSON** - 从本地文件加载思维导图

## 📁 项目结构

```
flipbook/
├── index.html       # 主页面
├── style.css        # 样式文件
├── app.js          # 核心逻辑
├── data/
│   └── mindmap.json # 默认思维导图数据
└── README.md       # 本文件
```

## 🎯 技术栈

- **D3.js v7** - 数据可视化库
- **原生 JavaScript** - 无框架依赖
- **CSS3** - 现代化样式

## 📝 数据格式

思维导图使用标准 JSON 格式：

```json
{
  "name": "中心主题",
  "children": [
    {
      "name": "分支1",
      "children": [
        { "name": "子节点1.1" },
        { "name": "子节点1.2" }
      ]
    },
    {
      "name": "分支2",
      "children": [
        { "name": "子节点2.1" },
        { "name": "子节点2.2" }
      ]
    }
  ]
}
```

## 🎨 自定义

### 修改颜色

编辑 `style.css`：

```css
/* 节点颜色 */
.node circle {
    stroke: #667eea;  /* 边框颜色 */
}

/* 折叠状态颜色 */
.node.collapsed circle {
    fill: #764ba2;
}

/* 叶子节点颜色 */
.node.leaf circle {
    fill: #667eea;
}
```

### 修改布局

编辑 `app.js`：

```javascript
// 节点间距
nodes.forEach(d => { d.y = d.depth * 180; });  // 180 是水平间距

// 节点大小
nodeUpdate.select('circle')
    .attr('r', 8);  // 8 是节点半径
```

## 🔧 故障排除

### 节点显示不完整

- 尝试使用本地服务器而不是直接打开文件
- 检查浏览器控制台是否有错误

### JSON 导入失败

- 确保文件格式正确
- 检查 JSON 语法是否有错误

## 📅 创建时间

2026-04-27

## 🎉 下一步计划

- [ ] 添加搜索功能
- [ ] 支持导出为 PNG 图片
- [ ] 添加多种布局（径向、圆形等）
- [ ] 支持节点颜色和图标
- [ ] 添加撤销/重做功能
- [ ] 支持拖拽节点改变层级

---

**💡 提示**: 这是一个本地工具，所有数据都保存在你的浏览器和本地文件中，完全隐私安全！
