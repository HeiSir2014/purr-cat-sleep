# 呼噜猫 (purrcatsleep) 🌟

一个基于 Tauri + Rust 开发的商业级白噪音睡眠辅助应用，专为 Android 平台设计。

## ✨ 功能特色

### 🎵 白噪音播放
- **8种高质量白噪音**：雨声、海浪、风扇、壁炉、火车、森林、白噪音、粉噪音
- **循环播放**：支持无限循环播放，营造持续放松环境
- **音量控制**：精确的音量调节，适应不同环境需求
- **定时关闭**：支持 5/15/30/60 分钟定时停止

### 🤖 智能睡眠检测
- **本地分析**：所有音频分析在本地进行，保护隐私
- **呼吸检测**：通过麦克风监听呼吸频率变化
- **移动检测**：分析身体移动和翻身动作
- **自动停止**：检测到睡眠状态时自动停止播放并息屏

### ⏰ 闹钟功能
- **多闹钟支持**：可设置多个不同时间的闹钟
- **自定义铃声**：从内置白噪音中选择闹钟铃声
- **启用/禁用**：灵活控制闹钟状态
- **美观界面**：现代化的闹钟管理界面

### 🎨 界面设计
- **深色主题**：护眼的深色主题设计
- **渐变效果**：优雅的渐变色彩搭配
- **动画效果**：流畅的微交互动画
- **响应式设计**：适配不同屏幕尺寸

## 🛠️ 技术架构

### 前端技术栈
- **React 18**：现代化的前端框架
- **TypeScript**：类型安全的 JavaScript
- **Tailwind CSS**：原子化 CSS 框架
- **Framer Motion**：流畅的动画库
- **Lucide React**：精美的图标库

### 后端技术栈
- **Rust**：高性能系统编程语言
- **Tauri**：跨平台桌面应用框架
- **Rodio**：音频播放库
- **CPAL**：跨平台音频 I/O 库
- **Tokio**：异步运行时

### 音频处理
- **本地音频文件**：内置高质量白噪音文件
- **音频格式**：支持 WAV 格式音频
- **音频分析**：实时音频能量和频率分析
- **睡眠算法**：基于呼吸和移动的睡眠检测

## 📦 安装和运行

### 环境要求
- Node.js 18+
- Rust 1.70+
- Android SDK (用于 Android 构建)
- Tauri CLI

### 安装步骤

1. **克隆项目**
```bash
git clone https://github.com/purrcatsleep/app.git
cd purrcatsleep
```

2. **安装依赖**
```bash
npm install
```

3. **安装 Tauri CLI**
```bash
npm install -g @tauri-apps/cli
```

4. **开发模式运行**
```bash
npm run dev
```

5. **Android 开发模式**
```bash
npm run android
```

6. **构建 Android APK**
```bash
npm run android-build
```

## 🎯 使用指南

### 基本使用
1. 打开应用，选择喜欢的白噪音类型
2. 点击圆形播放按钮开始播放
3. 调整音量至舒适水平
4. 设置定时器（可选）
5. 启用智能睡眠检测（可选）

### 闹钟设置
1. 进入闹钟页面
2. 点击"添加闹钟"按钮
3. 设置时间和铃声
4. 选择是否立即启用
5. 保存闹钟设置

### 智能检测
1. 在设置页面启用智能睡眠检测
2. 将设备放置在床头附近
3. 保持环境相对安静
4. 系统会自动检测睡眠状态

## 🔧 项目结构

```
purrcatsleep/
├── src/                    # React 前端代码
│   ├── components/         # 可复用组件
│   ├── contexts/          # React Context
│   ├── pages/             # 页面组件
│   └── main.tsx           # 应用入口
├── src-tauri/             # Rust 后端代码
│   ├── src/               # Rust 源代码
│   │   ├── audio.rs       # 音频管理
│   │   ├── alarm.rs       # 闹钟管理
│   │   ├── sleep_detection.rs # 睡眠检测
│   │   └── models.rs      # 数据模型
│   └── Cargo.toml         # Rust 依赖配置
├── audio_assets/          # 音频资源文件
├── public/                # 静态资源
└── package.json           # Node.js 依赖配置
```

## 🎨 设计理念

### 用户体验
- **简洁直观**：界面简洁，操作直观
- **沉浸体验**：深色主题减少视觉干扰
- **流畅动画**：微动画提升交互体验
- **响应反馈**：及时的操作反馈

### 隐私保护
- **本地处理**：所有音频分析在本地进行
- **无数据上传**：不会上传任何用户数据
- **权限最小化**：仅请求必要的系统权限

### 性能优化
- **轻量级**：基于 Rust 的高性能后端
- **内存优化**：高效的音频处理算法
- **电池友好**：优化的后台运行机制

## 🚀 部署和发布

### Android 发布
1. 构建 APK 文件
```bash
npm run android-build
```

2. 签名 APK（可选）
```bash
# 使用 Android Studio 或命令行工具签名
```

3. 上传到 Google Play Store

### 桌面版本
1. 构建桌面应用
```bash
npm run tauri build
```

2. 打包为安装程序
```bash
# Windows: .msi 文件
# macOS: .dmg 文件
# Linux: .AppImage 文件
```

## 🤝 贡献指南

欢迎提交 Issue 和 Pull Request！

### 开发流程
1. Fork 项目
2. 创建功能分支
3. 提交代码更改
4. 创建 Pull Request

### 代码规范
- 使用 TypeScript 进行类型检查
- 遵循 Google 编码规范
- 使用 2 空格缩进
- 添加适当的注释

## 📄 许可证

MIT License - 详见 [LICENSE](LICENSE) 文件

## 🙏 致谢

感谢以下开源项目的支持：
- [Tauri](https://tauri.app/)
- [React](https://reactjs.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Framer Motion](https://www.framer.com/motion/)

---

**呼噜猫** - 让每一次睡眠都更加美好 🌙✨ 