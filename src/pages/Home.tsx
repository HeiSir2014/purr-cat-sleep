import React from 'react'
import { motion } from 'framer-motion'
import { Timer, Moon, Play } from 'lucide-react'
import PlayerCircle from '../components/PlayerCircle'
import AudioCard from '../components/AudioCard'
import { useAudio } from '../contexts/AudioContext'

const audioTypes = [
  {
    id: 'rain',
    name: '雨声',
    icon: '🌧️',
    description: '轻柔的雨滴声，帮助放松心情',
  },
  {
    id: 'ocean',
    name: '海浪',
    icon: '🌊',
    description: '平静的海浪声，仿佛置身海边',
  },
  {
    id: 'fan',
    name: '风扇',
    icon: '💨',
    description: '持续的白噪音，掩盖环境噪音',
  },
  {
    id: 'fireplace',
    name: '壁炉',
    icon: '🔥',
    description: '温暖的火焰声，营造温馨氛围',
  },
  {
    id: 'train',
    name: '火车',
    icon: '🚂',
    description: '有节奏的火车声，催眠效果极佳',
  },
  {
    id: 'forest',
    name: '森林',
    icon: '🌲',
    description: '鸟鸣和树叶声，回归自然',
  },
  {
    id: 'white_noise',
    name: '白噪音',
    icon: '⚪',
    description: '纯净的白噪音，专注力提升',
  },
  {
    id: 'pink_noise',
    name: '粉噪音',
    icon: '🌸',
    description: '柔和的粉噪音，深度放松',
  },
]

const Home: React.FC = () => {
  const { isPlaying, currentAudio, timer, setTimer, cancelTimer, startSleepDetection, stopSleepDetection, isDetecting } = useAudio()
  const selectedAudio = audioTypes[0]

  const handleTimerSelect = async (minutes: number) => {
    if (timer === minutes) {
      await cancelTimer()
    } else {
      await setTimer(minutes)
    }
  }

  const handleSleepDetection = async () => {
    if (isDetecting) {
      await stopSleepDetection()
    } else {
      await startSleepDetection()
    }
  }

  return (
    <div className="space-y-8">
      {/* 播放界面 - 核心特色 */}
      {isPlaying && currentAudio ? (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <PlayerCircle
            audioType={selectedAudio.id}
            name={selectedAudio.name}
            icon={selectedAudio.icon}
            description={selectedAudio.description}
          />
        </motion.div>
      ) : (
        // 未播放状态 - 显示选择提示
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center py-12"
        >
          <div className="glass-effect rounded-3xl p-8">
            <div className="flex justify-center mb-6">
              <img 
                src="/assets/icons/logo.png" 
                alt="PurrCatSleep Logo" 
                className="w-32 h-32 object-cover rounded-full"
              />
            </div>
            <h2 className="text-2xl font-bold text-white mb-3">选择白噪音开始放松</h2>
            <p className="text-night-300 mb-6">点击下方音频类型开始播放，享受宁静时光</p>
            <div className="flex items-center justify-center space-x-2 text-primary-400">
              <Play size={20} />
              <span className="text-sm">选择音频开始播放</span>
            </div>
          </div>
        </motion.div>
      )}

      {/* 快速控制面板 - 仅在播放时显示 */}
      {isPlaying && currentAudio && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-effect rounded-2xl p-4"
        >
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
            <span className="w-2 h-2 bg-primary-400 rounded-full mr-2 animate-pulse"></span>
            播放控制
          </h3>
          
          {/* 定时器 */}
          <div className="mb-4">
            <div className="flex items-center space-x-2 mb-3">
              <Timer size={18} className="text-primary-400" />
              <span className="text-white font-medium">定时关闭</span>
            </div>
            <div className="flex flex-wrap gap-2">
              {[15, 30, 60, 90].map((minutes) => (
                <button
                  key={minutes}
                  onClick={() => handleTimerSelect(minutes)}
                  className={`px-3 py-2 rounded-full text-sm font-medium transition-all ${
                    timer === minutes
                      ? 'bg-primary-500 text-white'
                      : 'bg-night-700 text-night-300 hover:bg-night-600'
                  }`}
                >
                  {minutes}分钟
                </button>
              ))}
              {timer && (
                <button
                  onClick={cancelTimer}
                  className="px-3 py-2 rounded-full text-sm font-medium bg-red-500/20 text-red-400 hover:bg-red-500/30"
                >
                  取消
                </button>
              )}
            </div>
          </div>

          {/* 智能睡眠检测 */}
          <div>
            <div className="flex items-center space-x-2 mb-3">
              <Moon size={18} className="text-sleep-400" />
              <span className="text-white font-medium">智能睡眠检测</span>
            </div>
            <button
              onClick={handleSleepDetection}
              className={`w-full py-3 rounded-xl font-medium transition-all ${
                isDetecting
                  ? 'bg-sleep-500 text-white'
                  : 'bg-night-700 text-night-300 hover:bg-night-600'
              }`}
            >
              {isDetecting ? '检测中...' : '启用检测'}
            </button>
          </div>
        </motion.div>
      )}

      {/* 音频类型列表 */}
      <div>
        <h3 className="text-lg font-semibold text-white mb-4">选择白噪音</h3>
        <div className="grid grid-cols-2 gap-3">
          {audioTypes.map((audio, index) => (
            <motion.div
              key={audio.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <AudioCard
                id={audio.id}
                name={audio.name}
                icon={audio.icon}
                description={audio.description}
              />
            </motion.div>
          ))}
        </div>
      </div>

      {/* 使用提示 */}
      <div className="glass-effect rounded-2xl p-4">
        <h3 className="text-lg font-semibold text-white mb-3">💡 使用提示</h3>
        <ul className="space-y-2 text-night-300 text-sm">
          <li>• 选择喜欢的白噪音类型开始播放</li>
          <li>• 设置定时器，避免整夜播放</li>
          <li>• 启用智能检测，自动停止播放</li>
          <li>• 调整音量至舒适水平</li>
        </ul>
      </div>
    </div>
  )
}

export default Home 