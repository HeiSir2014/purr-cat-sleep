import React, { useState } from 'react'
import { Settings as SettingsIcon, Moon, Volume2, Info } from 'lucide-react'
import { useAudio } from '../contexts/AudioContext'

const Settings: React.FC = () => {
  const { volume, setVolume, isDetecting, startSleepDetection, stopSleepDetection } = useAudio()
  const [settings, setSettings] = useState({
    autoSleepDetection: false,
    autoScreenOff: true,
    defaultTimer: 30,
    theme: 'dark',
  })

  const handleSleepDetection = async () => {
    if (isDetecting) {
      await stopSleepDetection()
    } else {
      await startSleepDetection()
    }
  }

  const handleVolumeChange = async (newVolume: number) => {
    await setVolume(newVolume)
  }

  return (
    <div className="space-y-6">
      {/* 标题 */}
      <div className="flex items-center space-x-3">
        <SettingsIcon size={24} className="text-primary-400" />
        <h2 className="text-2xl font-bold text-white">设置</h2>
      </div>

      {/* 音频设置 */}
      <div className="glass-effect rounded-2xl p-4">
        <h3 className="text-lg font-semibold text-white mb-4 flex items-center space-x-2">
          <Volume2 size={20} className="text-primary-400" />
          <span>音频设置</span>
        </h3>
        
        <div className="space-y-4">
          <div>
            <label className="block text-night-300 text-sm mb-2">默认音量</label>
            <div className="flex items-center space-x-3">
              <input
                type="range"
                min="0"
                max="1"
                step="0.1"
                value={volume}
                onChange={(e) => handleVolumeChange(parseFloat(e.target.value))}
                className="flex-1 h-2 bg-night-700 rounded-lg appearance-none cursor-pointer slider"
              />
              <span className="text-night-400 text-sm w-12">
                {Math.round(volume * 100)}%
              </span>
            </div>
          </div>

          <div>
            <label className="block text-night-300 text-sm mb-2">默认定时器</label>
            <select
              value={settings.defaultTimer}
              onChange={(e) => setSettings({ ...settings, defaultTimer: parseInt(e.target.value) })}
              className="w-full bg-night-800 border border-night-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-primary-400"
            >
              <option value={5}>5分钟</option>
              <option value={15}>15分钟</option>
              <option value={30}>30分钟</option>
              <option value={60}>60分钟</option>
            </select>
          </div>
        </div>
      </div>

      {/* 睡眠检测设置 */}
      <div className="glass-effect rounded-2xl p-4">
        <h3 className="text-lg font-semibold text-white mb-4 flex items-center space-x-2">
          <Moon size={20} className="text-sleep-400" />
          <span>睡眠检测</span>
        </h3>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-white font-medium">智能睡眠检测</p>
              <p className="text-night-300 text-sm">通过麦克风检测呼吸和移动</p>
            </div>
            <button
              onClick={handleSleepDetection}
              className={`px-4 py-2 rounded-lg font-medium transition-all ${
                isDetecting
                  ? 'bg-sleep-500 text-white'
                  : 'bg-night-700 text-night-300 hover:bg-night-600'
              }`}
            >
              {isDetecting ? '检测中' : '启用'}
            </button>
          </div>

          <div className="flex items-center justify-between">
            <div>
              <p className="text-white font-medium">自动息屏</p>
              <p className="text-night-300 text-sm">检测到睡眠时自动关闭屏幕</p>
            </div>
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={settings.autoScreenOff}
                onChange={(e) => setSettings({ ...settings, autoScreenOff: e.target.checked })}
                className="sr-only peer"
              />
              <div className="w-11 h-6 bg-night-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-primary-500"></div>
            </label>
          </div>
        </div>
      </div>

      {/* 应用信息 */}
      <div className="glass-effect rounded-2xl p-4">
        <h3 className="text-lg font-semibold text-white mb-4 flex items-center space-x-2">
          <Info size={20} className="text-primary-400" />
          <span>应用信息</span>
        </h3>
        
        <div className="space-y-3 text-sm">
          <div className="flex justify-between">
            <span className="text-night-300">应用名称</span>
            <span className="text-white">呼噜猫</span>
          </div>
          <div className="flex justify-between">
            <span className="text-night-300">版本</span>
            <span className="text-white">1.0.0</span>
          </div>
          <div className="flex justify-between">
            <span className="text-night-300">开发者</span>
            <span className="text-white">purrcatsleep Team</span>
          </div>
        </div>
      </div>

      {/* 使用说明 */}
      <div className="glass-effect rounded-2xl p-4">
        <h3 className="text-lg font-semibold text-white mb-4">📖 使用说明</h3>
        <div className="space-y-3 text-sm text-night-300">
          <div>
            <p className="font-medium text-white mb-1">智能睡眠检测原理：</p>
            <p>• 通过麦克风监听环境声音</p>
            <p>• 分析呼吸频率和身体移动</p>
            <p>• 检测到睡眠状态时自动停止播放</p>
          </div>
          <div>
            <p className="font-medium text-white mb-1">隐私保护：</p>
            <p>• 所有音频分析在本地进行</p>
            <p>• 不会上传任何音频数据</p>
            <p>• 检测数据仅用于睡眠判断</p>
          </div>
          <div>
            <p className="font-medium text-white mb-1">最佳使用建议：</p>
            <p>• 将设备放置在床头附近</p>
            <p>• 保持环境相对安静</p>
            <p>• 避免频繁移动设备</p>
          </div>
        </div>
      </div>

      {/* 关于 */}
      <div className="text-center py-8">
        <p className="text-night-400 text-sm">
          呼噜猫 - 让每一次睡眠都更加美好
        </p>
        <p className="text-night-500 text-xs mt-2">
          © 2024 purrcatsleep Team. All rights reserved.
        </p>
      </div>
    </div>
  )
}

export default Settings 