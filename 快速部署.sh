#!/bin/bash

# Flipbook 快速部署到 GitHub Pages
# 请在终端中运行此脚本

echo "🚀 Flipbook GitHub Pages 快速部署"
echo "================================"
echo ""

# 检查 git 是否已初始化
if [ ! -d ".git" ]; then
    echo "❌ Git 仓库未初始化"
    echo "请先运行: git init"
    exit 1
fi

# 检查是否已提交
if [ -z "$(git status -s)" ]; then
    echo "✅ 代码已提交"
else
    echo "⚠️  有未提交的更改"
    git add .
    git commit -m "Update for deployment"
    echo "✅ 代码已提交"
fi

# GitHub 用户名
GITHUB_USER="sunaiwu"
REPO_NAME="flipbook-mindmap"

echo ""
echo "📝 准备部署到 GitHub Pages"
echo "GitHub 用户名: $GITHUB_USER"
echo "仓库名称: $REPO_NAME"
echo ""

# 检查是否已配置远程仓库
if git remote get-url origin &> /dev/null; then
    echo "✅ 已配置远程仓库"
    echo "远程地址: $(git remote get-url origin)"
else
    echo "⚠️  尚未配置远程仓库"
    echo ""
    echo "📌 第一步：创建 GitHub 仓库"
    echo "-----------------------------"
    echo "请在浏览器中打开以下链接创建仓库："
    echo ""
    echo "  https://github.com/new"
    echo ""
    echo "仓库设置："
    echo "  - Repository name: $REPO_NAME"
    echo "  - Public 或 Private（建议 Public）"
    echo "  - 不要初始化 README、.gitignore 或 license"
    echo ""
    echo "创建完成后，按回车继续..."
    read
fi

# 配置远程仓库（如果还没有）
if ! git remote get-url origin &> /dev/null; then
    git remote add origin "https://github.com/$GITHUB_USER/$REPO_NAME.git"
    echo "✅ 已配置远程仓库"
fi

echo ""
echo "📌 第二步：推送代码到 GitHub"
echo "-----------------------------"
echo "正在推送代码..."
git push -u origin main

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ 代码推送成功！"
    echo ""
    echo "📌 第三步：启用 GitHub Pages"
    echo "-----------------------------"
    echo "请在浏览器中打开："
    echo "  https://github.com/$GITHUB_USER/$REPO_NAME/settings/pages"
    echo ""
    echo "设置："
    echo "  - Source: Deploy from a branch"
    echo "  - Branch: main"
    echo "  - Folder: / (root)"
    echo "  - 点击 Save"
    echo ""
    echo "等待 1-2 分钟后，访问："
    echo "  🌐 https://$GITHUB_USER.github.io/$REPO_NAME/"
    echo ""
    echo "🎉 部署完成！"
else
    echo ""
    echo "❌ 推送失败，请检查："
    echo "  1. GitHub 仓库是否已创建"
    echo "  2. 仓库名称是否正确"
    echo "  3. 是否有 GitHub 访问权限"
fi
