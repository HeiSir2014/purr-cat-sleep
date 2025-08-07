import React from 'react'
import { motion } from 'framer-motion'
import { useAudio } from '../contexts/AudioContext'

interface AudioCardProps {
  id: string
  name: string
  icon: string
  description: string
}

const AudioCard: React.FC<AudioCardProps> = ({ id, name, icon, description }) => {
  const { currentAudio, isPlaying, playAudio, stopAudio } = useAudio()
  const isActive = currentAudio === id && isPlaying

  const handleClick = async () => {
    if (isActive) {
      await stopAudio()
    } else {
      await playAudio(id)
    }
  }

  return (
    <motion.div
      className={`glass-effect rounded-2xl p-4 cursor-pointer card-hover ${
        isActive ? 'ring-2 ring-primary-400 bg-primary-500/20' : ''
      }`}
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={handleClick}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
    >
      <div className="flex items-center space-x-3">
        <div className={`text-3xl ${isActive ? 'animate-pulse' : ''}`}>
          {icon}
        </div>
        <div className="flex-1">
          <h3 className={`font-semibold ${isActive ? 'text-primary-400' : 'text-white'}`}>
            {name}
          </h3>
          <p className="text-night-300 text-sm mt-1">{description}</p>
        </div>
        {isActive && (
          <motion.div
            className="w-3 h-3 bg-primary-400 rounded-full"
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1, repeat: Infinity }}
          />
        )}
      </div>
    </motion.div>
  )
}

export default AudioCard 