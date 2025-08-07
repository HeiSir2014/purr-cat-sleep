import React from 'react'
import { motion } from 'framer-motion'
import { Play, Pause, Volume2, Timer, Moon } from 'lucide-react'
import { useAudio } from '../contexts/AudioContext'

interface PlayerCircleProps {
  audioType: string
  name: string
  icon: string
  description: string
}

const PlayerCircle: React.FC<PlayerCircleProps> = ({ audioType, name, icon, description }) => {
  const { 
    isPlaying, 
    currentAudio, 
    playAudio, 
    stopAudio, 
    volume, 
    setVolume,
    timer,
    setTimer,
    cancelTimer,
    startSleepDetection,
    stopSleepDetection,
    isDetecting
  } = useAudio()
  const isCurrentAudio = currentAudio === audioType

  const handlePlayPause = async () => {
    if (isCurrentAudio && isPlaying) {
      await stopAudio()
    } else {
      await playAudio(audioType)
    }
  }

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
    <div className="flex flex-col items-center space-y-8">
      {/* 圆形播放器 - 中心猫咪动画 */}
      <motion.div
        className={`relative w-64 h-64 rounded-full flex items-center justify-center cursor-pointer ${
          isCurrentAudio && isPlaying
            ? 'bg-gradient-to-br from-primary-500/30 to-sleep-500/30 border-2 border-primary-400/60'
            : 'bg-night-800/60 border-2 border-night-600/60'
        }`}
        whileHover={{ scale: 1.02 }}
        whileTap={{ scale: 0.98 }}
        onClick={handlePlayPause}
        animate={
          isCurrentAudio && isPlaying
            ? {
                boxShadow: [
                  '0 0 30px rgba(59, 130, 246, 0.4)',
                  '0 0 60px rgba(59, 130, 246, 0.8)',
                  '0 0 30px rgba(59, 130, 246, 0.4)',
                ],
              }
            : {}
        }
        transition={{ duration: 3, repeat: Infinity }}
      >
        {/* 外圈发光圆环 */}
        {isCurrentAudio && isPlaying && (
          <motion.div
            className="absolute inset-0 rounded-full bg-gradient-to-br from-primary-400/20 to-sleep-400/20"
            animate={{ 
              scale: [1, 1.1, 1],
              rotate: [0, 360]
            }}
            transition={{ 
              scale: { duration: 2, repeat: Infinity },
              rotate: { duration: 20, repeat: Infinity, ease: "linear" }
            }}
          />
        )}

        {/* 中圈光晕效果 */}
        {isCurrentAudio && isPlaying && (
          <motion.div
            className="absolute inset-8 rounded-full bg-gradient-to-br from-primary-400/15 to-sleep-400/15"
            animate={{ scale: [1, 1.05, 1] }}
            transition={{ duration: 2.5, repeat: Infinity }}
          />
        )}

        {/* 中心猫咪蜷缩睡觉动画 */}
        <div className="relative z-20 flex items-center justify-center">
          {isCurrentAudio && isPlaying ? (
            // 播放状态：猫咪睡觉动画
            <motion.div
              className="text-6xl"
              animate={{ 
                rotate: [0, 5, 0, -5, 0],
                scale: [1, 1.02, 1]
              }}
              transition={{ 
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              😴
            </motion.div>
          ) : (
            // 暂停状态：猫咪蜷缩动画
            <motion.div
              className="text-6xl"
              animate={{ 
                rotate: [0, 2, 0, -2, 0],
                scale: [1, 1.01, 1]
              }}
              transition={{ 
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              🐱
            </motion.div>
          )}
        </div>

        {/* 播放/暂停按钮覆盖层 */}
        <div className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
          <div className="bg-black/30 rounded-full p-4">
            {isCurrentAudio && isPlaying ? (
              <Pause size={32} className="text-white" />
            ) : (
              <Play size={32} className="text-white ml-1" />
            )}
          </div>
        </div>

        {/* 音频类型图标 */}
        <div className="absolute -top-3 -right-3 w-14 h-14 bg-night-700/80 backdrop-blur-sm rounded-full flex items-center justify-center text-2xl border border-night-600/50">
          {icon}
        </div>
      </motion.div>

      {/* 播放信息和控制面板 */}
      <div className="w-full space-y-6">
        {/* 当前播放信息 */}
        <div className="text-center">
          <h3 className="text-2xl font-bold text-white mb-2">{name}</h3>
          <p className="text-night-300 text-sm">{description}</p>
        </div>

        {/* 音量控制 */}
        <div className="glass-effect rounded-2xl p-4">
          <div className="flex items-center space-x-3 mb-3">
            <Volume2 size={18} className="text-primary-400" />
            <span className="text-white font-medium">音量</span>
            <span className="text-night-400 text-sm ml-auto">
              {Math.round(volume * 100)}%
            </span>
          </div>
          <input
            type="range"
            min="0"
            max="1"
            step="0.1"
            value={volume}
            onChange={(e) => setVolume(parseFloat(e.target.value))}
            className="w-full h-2 bg-night-700 rounded-lg appearance-none cursor-pointer slider"
          />
        </div>

        {/* 定时关闭设置 */}
        <div className="glass-effect rounded-2xl p-4">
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

        {/* 智能停止开关 */}
        <div className="glass-effect rounded-2xl p-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Moon size={18} className="text-sleep-400" />
              <span className="text-white font-medium">智能停止</span>
              <span className="text-night-400 text-xs">(录音监测)</span>
            </div>
            <button
              onClick={handleSleepDetection}
              className={`relative w-12 h-6 rounded-full transition-all ${
                isDetecting
                  ? 'bg-sleep-500'
                  : 'bg-night-700'
              }`}
            >
              <motion.div
                className="absolute top-1 w-4 h-4 bg-white rounded-full"
                animate={{ x: isDetecting ? 24 : 4 }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
              />
            </button>
          </div>
          <p className="text-night-400 text-xs mt-2">
            {isDetecting ? '检测中 - 检测到睡眠时自动停止播放' : '关闭 - 点击开启智能睡眠检测'}
          </p>
        </div>
      </div>

      {/* 播放状态指示器 */}
      {isCurrentAudio && isPlaying && (
        <motion.div
          className="flex space-x-2"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
        >
          {[0, 1, 2, 3].map((i) => (
            <motion.div
              key={i}
              className="w-3 h-3 bg-primary-400 rounded-full"
              animate={{
                scale: [1, 1.3, 1],
                opacity: [0.6, 1, 0.6],
              }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                delay: i * 0.15,
              }}
            />
          ))}
        </motion.div>
      )}
    </div>
  )
}

export default PlayerCircle 