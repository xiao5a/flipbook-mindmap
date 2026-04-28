#!/bin/bash

# Flipbook 更新脚本 - 将本地更改推送到 GitHub Pages

echo ""
echo "🔄 Flipbook 更新工具"
echo "==================="
echo ""

# 切换到项目目录
cd "$(dirname "$0")"

# 检查是否有未提交的更改
if [ -z "$(git status --porcelain)" ]; then
    echo "✅ 没有需要提交的更改"
    echo ""
    echo "💡 如果你已经修改了文件，请先保存，然后重新运行此脚本"
    exit 0
fi

echo "📝 检测到以下更改："
git status --short
echo ""

# 询问提交信息
read -p "请输入更新描述（直接回车使用默认描述）: " message

if [ -z "$message" ]; then
    message="Update mindmap $(date '+%Y-%m-%d %H:%M')"
fi

echo ""
echo "📤 正在提交更改..."
git add .
git commit -m "$message"

if [ $? -ne 0 ]; then
    echo ""
    echo "❌ 提交失败"
    exit 1
fi

echo "✅ 提交成功"
echo ""

echo "📤 正在推送到 GitHub..."
git push

if [ $? -ne 0 ]; then
    echo ""
    echo "❌ 推送失败"
    echo ""
    echo "💡 请检查："
    echo "   1. 网络连接是否正常"
    echo "   2. GitHub 仓库是否正确配置"
    echo "   3. 是否有权限推送"
    exit 1
fi

echo ""
echo "✅ 推送成功！"
echo ""
echo "⏱️  GitHub Pages 将在 1-3 分钟内自动更新"
echo ""
echo "🌐 访问地址：https://sunaiwu.github.io/flipbook-mindmap/"
echo ""
echo "📱 现在可以在手机上看到最新的思维导图了！"
echo ""
