# 呼噜猫应用架构

## 系统架构图

```mermaid
graph TB
    subgraph "前端层 (React + TypeScript)"
        UI[用户界面]
        Components[React 组件]
        Context[React Context]
        Router[React Router]
    end
    
    subgraph "后端层 (Rust + Tauri)"
        TauriAPI[Tauri API]
        AudioManager[音频管理器]
        AlarmManager[闹钟管理器]
        SleepDetector[睡眠检测器]
    end
    
    subgraph "系统层"
        AudioSystem[音频系统]
        FileSystem[文件系统]
        Microphone[麦克风]
        Timer[定时器]
    end
    
    subgraph "数据层"
        AudioFiles[音频文件]
        Settings[应用设置]
        AlarmData[闹钟数据]
        SleepData[睡眠数据]
    end
    
    UI --> Components
    Components --> Context
    Context --> Router
    Router --> TauriAPI
    
    TauriAPI --> AudioManager
    TauriAPI --> AlarmManager
    TauriAPI --> SleepDetector
    
    AudioManager --> AudioSystem
    AudioManager --> AudioFiles
    AlarmManager --> Timer
    AlarmManager --> AlarmData
    SleepDetector --> Microphone
    SleepDetector --> SleepData
    
    AudioSystem --> FileSystem
    Timer --> FileSystem
    Microphone --> FileSystem
```

## 数据流图

```mermaid
flowchart LR
    subgraph "用户操作"
        A[选择白噪音] --> B[点击播放]
        C[设置定时器] --> D[启动定时]
        E[启用检测] --> F[开始监听]
    end
    
    subgraph "音频处理"
        B --> G[加载音频文件]
        G --> H[创建音频流]
        H --> I[播放音频]
        D --> J[设置定时任务]
        J --> K[倒计时结束]
        K --> L[停止播放]
    end
    
    subgraph "睡眠检测"
        F --> M[麦克风监听]
        M --> N[音频分析]
        N --> O[呼吸检测]
        N --> P[移动检测]
        O --> Q[睡眠判断]
        P --> Q
        Q --> R[自动停止]
    end
    
    subgraph "闹钟系统"
        S[设置闹钟] --> T[保存闹钟数据]
        T --> U[定时检查]
        U --> V[闹钟触发]
        V --> W[播放闹钟音频]
    end
```

## 组件关系图

```mermaid
graph TD
    subgraph "页面组件"
        Home[主页]
        Alarm[闹钟页面]
        Settings[设置页面]
    end
    
    subgraph "核心组件"
        PlayerCircle[圆形播放器]
        AudioCard[音频卡片]
        Navigation[底部导航]
    end
    
    subgraph "上下文管理"
        AudioContext[音频上下文]
        AlarmContext[闹钟上下文]
    end
    
    subgraph "工具组件"
        Timer[定时器组件]
        VolumeControl[音量控制]
        SleepDetection[睡眠检测]
    end
    
    Home --> PlayerCircle
    Home --> AudioCard
    Home --> Timer
    Home --> SleepDetection
    
    Alarm --> AlarmContext
    Settings --> AudioContext
    Settings --> SleepDetection
    
    PlayerCircle --> AudioContext
    AudioCard --> AudioContext
    Navigation --> Home
    Navigation --> Alarm
    Navigation --> Settings
    
    Timer --> AudioContext
    VolumeControl --> AudioContext
    SleepDetection --> AudioContext
```

## 睡眠检测算法流程

```mermaid
flowchart TD
    A[开始监听] --> B[采集音频数据]
    B --> C[计算音频能量]
    C --> D[分析呼吸频率]
    C --> E[检测身体移动]
    
    D --> F{呼吸频率 < 15/min?}
    E --> G{移动频率 < 0.1?}
    
    F -->|是| H[标记为稳定呼吸]
    F -->|否| I[标记为活跃状态]
    
    G -->|是| J[标记为静止]
    G -->|否| K[标记为移动中]
    
    H --> L[检查连续稳定期]
    J --> L
    L --> M{连续5分钟稳定?}
    
    M -->|是| N[判定为已入睡]
    M -->|否| B
    
    N --> O[停止音频播放]
    O --> P[关闭屏幕]
    P --> Q[结束检测]
    
    I --> B
    K --> B
```

## 技术栈架构

```mermaid
graph TB
    subgraph "前端技术栈"
        React[React 18]
        TypeScript[TypeScript]
        TailwindCSS[Tailwind CSS]
        FramerMotion[Framer Motion]
        LucideReact[Lucide React]
    end
    
    subgraph "后端技术栈"
        Rust[Rust]
        Tauri[Tauri]
        Rodio[Rodio]
        CPAL[CPAL]
        Tokio[Tokio]
    end
    
    subgraph "构建工具"
        Vite[Vite]
        Webpack[Webpack]
        Cargo[Cargo]
    end
    
    subgraph "平台支持"
        Android[Android]
        Windows[Windows]
        macOS[macOS]
        Linux[Linux]
    end
    
    React --> TypeScript
    TypeScript --> TailwindCSS
    TailwindCSS --> FramerMotion
    FramerMotion --> LucideReact
    
    Rust --> Tauri
    Tauri --> Rodio
    Rodio --> CPAL
    CPAL --> Tokio
    
    Vite --> React
    Cargo --> Rust
    Tauri --> Android
    Tauri --> Windows
    Tauri --> macOS
    Tauri --> Linux
```

## 文件结构图

```mermaid
graph TD
    A[purrcatsleep/] --> B[src/]
    A --> C[src-tauri/]
    A --> D[audio_assets/]
    A --> E[public/]
    A --> F[docs/]
    
    B --> G[components/]
    B --> H[contexts/]
    B --> I[pages/]
    B --> J[main.tsx]
    B --> K[App.tsx]
    
    G --> L[PlayerCircle.tsx]
    G --> M[AudioCard.tsx]
    G --> N[Navigation.tsx]
    
    H --> O[AudioContext.tsx]
    H --> P[AlarmContext.tsx]
    
    I --> Q[Home.tsx]
    I --> R[Alarm.tsx]
    I --> S[Settings.tsx]
    
    C --> T[src/]
    C --> U[Cargo.toml]
    C --> V[tauri.conf.json]
    
    T --> W[main.rs]
    T --> X[audio.rs]
    T --> Y[alarm.rs]
    T --> Z[sleep_detection.rs]
    T --> AA[models.rs]
    
    D --> BB[rain.wav]
    D --> CC[ocean.wav]
    D --> DD[fan.wav]
    D --> EE[fireplace.wav]
    D --> FF[train.wav]
    D --> GG[forest.wav]
    D --> HH[white_noise.wav]
    D --> II[pink_noise.wav]
``` 