#!/bin/bash

# Flipbook 互联网部署启动脚本

echo ""
echo "🚀 准备部署 Flipbook 到 GitHub Pages"
echo "===================================="
echo ""
echo "📌 这个脚本将帮助你："
echo "   1. 创建 GitHub 仓库"
echo "   2. 推送代码"
echo "   3. 启用 GitHub Pages"
echo "   4. 获取互联网访问地址"
echo ""
echo "📝 你需要准备："
echo "   - 一个 GitHub 账号（如果没有，请先注册 https://github.com/signup）"
echo "   - 一个 GitHub Personal Access Token"
echo ""
echo "🔑 获取 Token 步骤："
echo "   1. 打开浏览器，访问: https://github.com/settings/tokens/new"
echo "   2. Note 输入: Flipbook Deployment"
echo "   3. Expiration 选择: 90 days 或 No expiration"
echo "   4. 勾选权限: ✅ repo"
echo "   5. 点击 Generate token"
echo "   6. 复制生成的 token（以 ghp_ 开头，只显示一次！）"
echo ""
read -p "准备好了吗？按回车继续，或输入 q 退出: " ready

if [ "$ready" = "q" ] || [ "$ready" = "Q" ]; then
    echo ""
    echo "👋 已取消部署"
    exit 0
fi

echo ""
echo "🚀 开始部署..."
echo ""

# 运行 Python 自动部署脚本
python3 auto_deploy.py

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ 部署流程完成！"
    echo ""
    echo "🌐 访问地址：https://sunaiwu.github.io/flipbook-mindmap/"
    echo ""
    echo "⏱️  等待 1-3 分钟后，你就可以在手机和任何设备上访问你的思维导图了！"
    echo ""
else
    echo ""
    echo "❌ 部署过程中遇到问题"
    echo ""
    echo "💡 提示："
    echo "   1. 检查 GitHub Token 是否正确"
    echo "   2. 确保网络连接正常"
    echo "   3. 查看上面的错误信息"
    echo ""
    echo "📖 查看详细部署指南：cat 互联网部署指南.md"
    echo ""
fi
