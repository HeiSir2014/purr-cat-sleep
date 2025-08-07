#!/bin/bash

# 呼噜猫应用设置脚本
echo "🌟 欢迎使用呼噜猫应用设置脚本"
echo "=================================="

# 检查 Node.js
if ! command -v node &> /dev/null; then
    echo "❌ Node.js 未安装，请先安装 Node.js 18+"
    exit 1
fi

# 检查 Rust
if ! command -v rustc &> /dev/null; then
    echo "❌ Rust 未安装，请先安装 Rust"
    echo "访问 https://rustup.rs/ 安装 Rust"
    exit 1
fi

# 检查 Tauri CLI
if ! command -v tauri &> /dev/null; then
    echo "📦 安装 Tauri CLI..."
    npm install -g @tauri-apps/cli
fi

# 安装依赖
echo "📦 安装项目依赖..."
npm install

# 检查音频文件
echo "🎵 检查音频文件..."
if [ ! -d "audio_assets" ]; then
    mkdir audio_assets
    echo "📁 创建音频资源目录"
fi

# 创建示例音频文件（占位符）
echo "🎵 创建示例音频文件..."
touch audio_assets/rain.wav
touch audio_assets/ocean.wav
touch audio_assets/fan.wav
touch audio_assets/fireplace.wav
touch audio_assets/train.wav
touch audio_assets/forest.wav
touch audio_assets/white_noise.wav
touch audio_assets/pink_noise.wav

echo "✅ 设置完成！"
echo ""
echo "🚀 运行以下命令开始开发："
echo "  npm run dev          # 开发模式"
echo "  npm run android      # Android 开发模式"
echo "  npm run android-build # 构建 Android APK"
echo ""
echo "�� 更多信息请查看 README.md" 