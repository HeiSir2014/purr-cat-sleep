import React, { useState } from 'react'
import { Plus, Clock, Trash2, Bell, BellOff } from 'lucide-react'
import { useAlarm } from '../contexts/AlarmContext'

const audioTypes = [
  { id: 'rain', name: '雨声', icon: '🌧️', category: '白噪音' },
  { id: 'ocean', name: '海浪', icon: '🌊', category: '白噪音' },
  { id: 'fan', name: '风扇', icon: '💨', category: '白噪音' },
  { id: 'fireplace', name: '壁炉', icon: '🔥', category: '白噪音' },
  { id: 'train', name: '火车', icon: '🚂', category: '白噪音' },
  { id: 'forest', name: '森林', icon: '🌲', category: '白噪音' },
  { id: 'white_noise', name: '白噪音', icon: '⚪', category: '白噪音' },
  { id: 'pink_noise', name: '粉噪音', icon: '🌸', category: '白噪音' },
  { id: 'gentle_morning', name: '温柔晨光', icon: '🌅', category: '音乐' },
  { id: 'peaceful_wind', name: '宁静微风', icon: '🍃', category: '音乐' },
  { id: 'soft_piano', name: '轻柔钢琴', icon: '🎹', category: '音乐' },
  { id: 'nature_ambient', name: '自然氛围', icon: '🌿', category: '音乐' },
]

const repeatOptions = [
  { id: 'none', name: '不重复', icon: '🚫' },
  { id: 'daily', name: '每日', icon: '📅' },
  { id: 'weekdays', name: '工作日', icon: '💼' },
  { id: 'weekends', name: '周末', icon: '🏖️' },
]

const Alarm: React.FC = () => {
  const { alarms, addAlarm, removeAlarm, toggleAlarm } = useAlarm()
  const [showAddForm, setShowAddForm] = useState(false)
  const [newAlarm, setNewAlarm] = useState({
    time: '08:00',
    audioType: 'rain',
    repeat: 'none',
    enabled: true,
  })

  const handleAddAlarm = async () => {
    try {
      await addAlarm(newAlarm.time, newAlarm.audioType, newAlarm.enabled, newAlarm.repeat)
      setNewAlarm({ time: '08:00', audioType: 'rain', repeat: 'none', enabled: true })
      setShowAddForm(false)
    } catch (error) {
      console.error('Failed to add alarm:', error)
    }
  }

  const handleRemoveAlarm = async (id: string) => {
    await removeAlarm(id)
  }

  const handleToggleAlarm = async (id: string, enabled: boolean) => {
    await toggleAlarm(id, enabled)
  }

  const getRepeatText = (repeat: string) => {
    const option = repeatOptions.find(r => r.id === repeat)
    return option ? option.name : '不重复'
  }

  const getRepeatIcon = (repeat: string) => {
    const option = repeatOptions.find(r => r.id === repeat)
    return option ? option.icon : '🚫'
  }

  return (
    <div className="space-y-6">
      {/* 标题和添加按钮 */}
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-white">闹钟</h2>
        <button
          onClick={() => setShowAddForm(true)}
          className="button-primary flex items-center space-x-2"
        >
          <Plus size={20} />
          <span>添加闹钟</span>
        </button>
      </div>

      {/* 闹钟列表 */}
      <div className="space-y-3">
        {alarms.map((alarm) => (
          <div
            key={alarm.id}
            className="glass-effect rounded-2xl p-4"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="text-3xl">
                  {audioTypes.find(a => a.id === alarm.audio_type)?.icon || '⏰'}
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-1">
                    <Clock size={16} className="text-primary-400" />
                    <span className="text-xl font-bold text-white">{alarm.time}</span>
                  </div>
                  <div className="flex items-center space-x-4 text-sm">
                    <span className="text-night-300">
                      {audioTypes.find(a => a.id === alarm.audio_type)?.name || '默认铃声'}
                    </span>
                    <div className="flex items-center space-x-1">
                      <span className="text-night-400">{getRepeatIcon(alarm.repeat || 'none')}</span>
                      <span className="text-night-400">{getRepeatText(alarm.repeat || 'none')}</span>
                    </div>
                  </div>
                </div>
                
                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => handleToggleAlarm(alarm.id, !alarm.enabled)}
                    className={`p-2 rounded-full transition-all ${
                      alarm.enabled
                        ? 'bg-primary-500/20 text-primary-400'
                        : 'bg-night-700 text-night-400'
                    }`}
                  >
                    {alarm.enabled ? <Bell size={20} /> : <BellOff size={20} />}
                  </button>
                  <button
                    onClick={() => handleRemoveAlarm(alarm.id)}
                    className="p-2 rounded-full bg-red-500/20 text-red-400 hover:bg-red-500/30 transition-all"
                  >
                    <Trash2 size={20} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}

        {alarms.length === 0 && (
          <div
            className="text-center py-12"
          >
            <Clock size={48} className="text-night-600 mx-auto mb-4" />
            <p className="text-night-400">还没有设置闹钟</p>
            <p className="text-night-500 text-sm">点击上方按钮添加第一个闹钟</p>
          </div>
        )}
      </div>

      {/* 添加闹钟表单 */}
      {showAddForm && (
        <div
          className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50"
          onClick={() => setShowAddForm(false)}
        >
          <div
            className="glass-effect rounded-2xl p-6 w-full max-w-md mx-4 max-h-[90vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-xl font-bold text-white mb-4">添加闹钟</h3>
            
            {/* 时间选择 */}
            <div className="mb-4">
              <label className="block text-night-300 text-sm mb-2">时间</label>
              <input
                type="time"
                value={newAlarm.time}
                onChange={(e) => setNewAlarm({ ...newAlarm, time: e.target.value })}
                className="w-full bg-night-800 border border-night-600 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-primary-400"
              />
            </div>

            {/* 重复设置 */}
            <div className="mb-4">
              <label className="block text-night-300 text-sm mb-2">重复</label>
              <div className="grid grid-cols-2 gap-2">
                {repeatOptions.map((option) => (
                  <button
                    key={option.id}
                    onClick={() => setNewAlarm({ ...newAlarm, repeat: option.id })}
                    className={`p-3 rounded-lg text-center transition-all ${
                      newAlarm.repeat === option.id
                        ? 'bg-primary-500 text-white'
                        : 'bg-night-700 text-night-300 hover:bg-night-600'
                    }`}
                  >
                    <div className="text-lg mb-1">{option.icon}</div>
                    <div className="text-xs">{option.name}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* 铃声选择 */}
            <div className="mb-6">
              <label className="block text-night-300 text-sm mb-2">铃声</label>
              
              {/* 分类标签 */}
              <div className="flex space-x-2 mb-3">
                {['白噪音', '音乐'].map((category) => (
                  <button
                    key={category}
                    className={`px-3 py-1 rounded-full text-xs font-medium transition-all ${
                      audioTypes.find(a => a.id === newAlarm.audioType)?.category === category
                        ? 'bg-primary-500 text-white'
                        : 'bg-night-700 text-night-300 hover:bg-night-600'
                    }`}
                  >
                    {category}
                  </button>
                ))}
              </div>

              {/* 音频选项 */}
              <div className="grid grid-cols-3 gap-2 max-h-48 overflow-y-auto">
                {audioTypes.map((audio) => (
                  <button
                    key={audio.id}
                    onClick={() => setNewAlarm({ ...newAlarm, audioType: audio.id })}
                    className={`p-3 rounded-lg text-center transition-all ${
                      newAlarm.audioType === audio.id
                        ? 'bg-primary-500 text-white'
                        : 'bg-night-700 text-night-300 hover:bg-night-600'
                    }`}
                  >
                    <div className="text-2xl mb-1">{audio.icon}</div>
                    <div className="text-xs">{audio.name}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* 启用状态 */}
            <div className="mb-6">
              <label className="flex items-center space-x-2">
                <input
                  type="checkbox"
                  checked={newAlarm.enabled}
                  onChange={(e) => setNewAlarm({ ...newAlarm, enabled: e.target.checked })}
                  className="w-4 h-4 text-primary-500 bg-night-800 border-night-600 rounded focus:ring-primary-400"
                />
                <span className="text-night-300">立即启用</span>
              </label>
            </div>

            {/* 操作按钮 */}
            <div className="flex space-x-3">
              <button
                onClick={() => setShowAddForm(false)}
                className="flex-1 button-secondary"
              >
                取消
              </button>
              <button
                onClick={handleAddAlarm}
                className="flex-1 button-primary"
              >
                添加
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

export default Alarm 