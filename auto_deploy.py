#!/usr/bin/env python3
"""
Flipbook 自动部署到 GitHub Pages
"""

import os
import sys
import subprocess
import json
import requests
import time

# 配置
GITHUB_USER = "sunaiwu"
REPO_NAME = "flipbook-mindmap"
REPO_DESCRIPTION = "📘 Flipbook - 本地思维导图编辑器，支持展开/折叠、添加/删除节点、移动端访问"

def get_github_token():
    """获取 GitHub Token"""
    print("\n" + "="*60)
    print("📝 第一步：获取 GitHub Personal Access Token")
    print("="*60)
    print("\n1. 在浏览器中打开以下链接：")
    print("   https://github.com/settings/tokens/new")
    print("\n2. 创建新的 Token：")
    print("   - Note: Flipbook Deployment")
    print("   - Expiration: 90 days（或自定义）")
    print("   - 勾选权限：repo（勾选下面的所有子选项）")
    print("\n3. 点击 'Generate token'，复制生成的 token")
    print("\n⚠️  Token 只会显示一次，请立即复制保存！\n")

    token = input("请粘贴你的 GitHub Token（输入 q 退出）: ").strip()

    if token.lower() == 'q':
        print("已取消部署")
        sys.exit(0)

    if not token:
        print("❌ Token 不能为空")
        return None

    return token

def create_repository(token):
    """创建 GitHub 仓库"""
    print("\n" + "="*60)
    print("📦 第二步：创建 GitHub 仓库")
    print("="*60)

    url = f"https://api.github.com/user/repos"
    headers = {
        "Authorization": f"token {token}",
        "Accept": "application/vnd.github.v3+json"
    }
    data = {
        "name": REPO_NAME,
        "description": REPO_DESCRIPTION,
        "private": False,
        "has_issues": False,
        "has_projects": False,
        "has_wiki": False
    }

    print(f"\n正在创建仓库 {GITHUB_USER}/{REPO_NAME}...")

    try:
        response = requests.post(url, headers=headers, json=data)

        if response.status_code == 201:
            print("✅ 仓库创建成功！")
            return True
        elif response.status_code == 422:
            # 仓库已存在
            print("⚠️  仓库已存在，将使用现有仓库")
            return True
        else:
            print(f"❌ 仓库创建失败: {response.status_code}")
            print(f"   {response.json().get('message', '未知错误')}")
            return False
    except Exception as e:
        print(f"❌ 创建仓库时出错: {e}")
        return False

def push_to_github():
    """推送代码到 GitHub"""
    print("\n" + "="*60)
    print("📤 第三步：推送代码到 GitHub")
    print("="*60)

    remote_url = f"https://github.com/{GITHUB_USER}/{REPO_NAME}.git"

    # 检查远程仓库
    result = subprocess.run(
        ["git", "remote", "get-url", "origin"],
        capture_output=True,
        text=True
    )

    if result.returncode != 0:
        # 添加远程仓库
        print(f"添加远程仓库: {remote_url}")
        subprocess.run(["git", "remote", "add", "origin", remote_url], check=True)
    else:
        # 更新远程仓库 URL
        print(f"更新远程仓库: {remote_url}")
        subprocess.run(["git", "remote", "set-url", "origin", remote_url], check=True)

    # 推送代码
    print("\n正在推送代码...")
    result = subprocess.run(
        ["git", "push", "-u", "origin", "main"],
        capture_output=True,
        text=True
    )

    if result.returncode == 0:
        print("✅ 代码推送成功！")
        return True
    else:
        print(f"❌ 代码推送失败:")
        print(result.stderr)
        return False

def enable_github_pages(token):
    """启用 GitHub Pages"""
    print("\n" + "="*60)
    print("🌐 第四步：启用 GitHub Pages")
    print("="*60)

    url = f"https://api.github.com/repos/{GITHUB_USER}/{REPO_NAME}/pages"
    headers = {
        "Authorization": f"token {token}",
        "Accept": "application/vnd.github.v3+json"
    }
    data = {
        "source": {
            "branch": "main",
            "path": "/"
        }
    }

    print("\n正在启用 GitHub Pages...")

    try:
        response = requests.put(url, headers=headers, json=data)

        if response.status_code in [201, 204]:
            print("✅ GitHub Pages 已启用！")
            return True
        else:
            print(f"⚠️  GitHub Pages 启用返回状态: {response.status_code}")
            print(f"   {response.json().get('message', '未知错误')}")
            print("\n提示：你可以手动在 GitHub 网站上启用 Pages")
            print(f"   访问: https://github.com/{GITHUB_USER}/{REPO_NAME}/settings/pages")
            return True  # 即使 API 失败也继续，因为可以手动操作
    except Exception as e:
        print(f"⚠️  启用 GitHub Pages 时出错: {e}")
        print("\n提示：你可以手动在 GitHub 网站上启用 Pages")
        print(f"   访问: https://github.com/{GITHUB_USER}/{REPO_NAME}/settings/pages")
        return True  # 即使失败也继续

def wait_for_pages():
    """等待 GitHub Pages 部署完成"""
    print("\n" + "="*60)
    print("⏳ 等待 GitHub Pages 部署...")
    print("="*60)

    pages_url = f"https://{GITHUB_USER}.github.io/{REPO_NAME}/"

    print("\n🌐 你的思维导图将在以下地址可用：")
    print(f"   {pages_url}")
    print("\n⏱️  通常需要 1-3 分钟完成部署...")
    print("   如果无法访问，请稍后再试\n")

    # 提示用户手动检查
    print("💡 提示：")
    print("   1. 在浏览器中访问仓库：")
    print(f"      https://github.com/{GITHUB_USER}/{REPO_NAME}")
    print("   2. 点击 'Actions' 标签查看部署状态")
    print("   3. 部署成功后，点击右上角的 'Environments' → 'github pages'")
    print("   4. 查看访问链接\n")

    input("\n按回车键继续...")

def main():
    """主函数"""
    print("\n" + "="*60)
    print("🚀 Flipbook GitHub Pages 自动部署")
    print("="*60)

    # 切换到项目目录
    os.chdir(os.path.dirname(os.path.abspath(__file__)))

    # 检查是否在 git 仓库中
    if not os.path.exists(".git"):
        print("❌ 当前目录不是 Git 仓库")
        print("   请先运行: git init && git add . && git commit -m 'Initial commit'")
        sys.exit(1)

    # 检查当前分支
    result = subprocess.run(["git", "branch", "--show-current"], capture_output=True, text=True)
    current_branch = result.stdout.strip()

    if current_branch != "main":
        print(f"⚠️  当前分支是 '{current_branch}'，切换到 'main' 分支...")
        subprocess.run(["git", "branch", "-M", "main"], check=True)

    # 获取 GitHub Token
    token = get_github_token()
    if not token:
        sys.exit(1)

    # 创建仓库
    if not create_repository(token):
        sys.exit(1)

    # 推送代码
    if not push_to_github():
        sys.exit(1)

    # 启用 GitHub Pages
    if not enable_github_pages(token):
        sys.exit(1)

    # 等待部署
    wait_for_pages()

    print("\n" + "="*60)
    print("🎉 部署完成！")
    print("="*60)
    print(f"\n🌐 访问地址：https://{GITHUB_USER}.github.io/{REPO_NAME}/")
    print("\n💡 现在你可以在手机和任何设备上访问你的思维导图了！")
    print("\n📱 手机上打开上述链接即可使用\n")

if __name__ == "__main__":
    main()
