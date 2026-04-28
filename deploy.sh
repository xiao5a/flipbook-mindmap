#!/bin/bash

# Flipbook 思维导图 - 部署脚本

echo "🚀 Flipbook 思维导图部署工具"
echo "=============================="
echo ""
echo "请选择部署方式："
echo "1) 本地测试 - Python HTTP服务器"
echo "2) 本地测试 - Node.js HTTP服务器"
echo "3) 部署到 GitHub Pages"
echo "4) 部署说明文档"
echo "q) 退出"
echo ""
read -p "请输入选项 (1-4, q): " choice

case $choice in
    1)
        echo ""
        echo "📡 启动 Python HTTP 服务器..."
        echo "访问地址: http://localhost:8000"
        echo ""
        echo "如果需要外网访问，请使用 ngrok 或类似工具："
        echo "  ngrok http 8000"
        echo ""
        python3 -m http.server 8000
        ;;
    2)
        echo ""
        echo "📡 启动 Node.js HTTP 服务器..."
        echo "访问地址: http://localhost:3000"
        echo ""
        if ! command -v npx &> /dev/null; then
            echo "❌ Node.js/npx 未安装，请先安装 Node.js"
            exit 1
        fi
        npx http-server -p 3000
        ;;
    3)
        echo ""
        echo "📤 部署到 GitHub Pages..."
        echo ""
        if ! command -v git &> /dev/null; then
            echo "❌ Git 未安装，请先安装 Git"
            exit 1
        fi

        # 检查是否已经是 git 仓库
        if [ ! -d ".git" ]; then
            echo "初始化 Git 仓库..."
            git init
            git add .
            git commit -m "Initial commit"
        else
            git add .
            git commit -m "Update mindmap"
        fi

        echo ""
        echo "下一步操作："
        echo "1. 在 GitHub 上创建一个新仓库"
        echo "2. 运行以下命令（替换你的用户名和仓库名）："
        echo "   git remote add origin https://github.com/your-username/flipbook.git"
        echo "   git branch -M main"
        echo "   git push -u origin main"
        echo ""
        echo "3. 在 GitHub 仓库设置中启用 Pages"
        echo "   Settings → Pages → Source: Deploy from a branch → main"
        echo ""
        echo "4. 访问: https://your-username.github.io/flipbook/"
        echo ""
        ;;
    4)
        echo ""
        echo "📖 查看部署说明文档..."
        echo ""
        cat DEPLOYMENT.md
        ;;
    q)
        echo ""
        echo "👋 再见！"
        exit 0
        ;;
    *)
        echo ""
        echo "❌ 无效选项"
        exit 1
        ;;
esac
