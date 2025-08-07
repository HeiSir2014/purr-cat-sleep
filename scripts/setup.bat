@echo off
chcp 65001 >nul

echo 🌟 欢迎使用呼噜猫应用设置脚本
echo ==================================

REM 检查 Node.js
node --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Node.js 未安装，请先安装 Node.js 18+
    pause
    exit /b 1
)

REM 检查 Rust
rustc --version >nul 2>&1
if errorlevel 1 (
    echo ❌ Rust 未安装，请先安装 Rust
    echo 访问 https://rustup.rs/ 安装 Rust
    pause
    exit /b 1
)

REM 检查 Tauri CLI
tauri --version >nul 2>&1
if errorlevel 1 (
    echo 📦 安装 Tauri CLI...
    npm install -g @tauri-apps/cli
)

REM 安装依赖
echo 📦 安装项目依赖...
npm install

REM 检查音频文件
echo 🎵 检查音频文件...
if not exist "audio_assets" (
    mkdir audio_assets
    echo 📁 创建音频资源目录
)

REM 创建示例音频文件（占位符）
echo 🎵 创建示例音频文件...
type nul > audio_assets\rain.wav
type nul > audio_assets\ocean.wav
type nul > audio_assets\fan.wav
type nul > audio_assets\fireplace.wav
type nul > audio_assets\train.wav
type nul > audio_assets\forest.wav
type nul > audio_assets\white_noise.wav
type nul > audio_assets\pink_noise.wav

echo ✅ 设置完成！
echo.
echo 🚀 运行以下命令开始开发：
echo   npm run dev          # 开发模式
echo   npm run android      # Android 开发模式
echo   npm run android-build # 构建 Android APK
echo.
echo 📖 更多信息请查看 README.md
pause 